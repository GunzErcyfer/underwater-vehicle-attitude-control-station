# -*- coding: utf-8 -*-
"""小海龙运动控制上位机。

一键启动：双击同目录的 launch.cmd，缺少依赖时会安装到项目目录。
运行程序：python control_station.py
指定模型：python control_station.py --stl "D:\\models\\vehicle.stl"
使用方法：按住 W/S 前后，A/D 转向，R 或空格上浮，F 或 Shift 下潜。
          各轴可同时操控，松开停止对应动作。Esc 停机，Home 回起点。
          调节速度条后等待读数与回执。3D 视图可拖动旋转、滚轮缩放。
场景坐标：+X 指向船头，+Y 指向左舷，+Z 向上。正俯仰抬头，正偏航右偏，正横滚右舷下沉。
"""

import argparse
from bisect import bisect_right
from collections import deque
from contextlib import suppress
import csv
from dataclasses import dataclass
from datetime import datetime
from importlib import invalidate_caches
from importlib.util import find_spec
import math
import os
from pathlib import Path
import re
import subprocess
import sys
from sysconfig import get_platform
from tempfile import NamedTemporaryFile, TemporaryDirectory
from time import perf_counter


APP_DIR = Path(__file__).resolve().parent


def prepare_dependencies(install):
    cache_root = APP_DIR / '.runtime'
    runtime = cache_root / f'deps-{sys.implementation.cache_tag}-{get_platform()}'
    modules = ('PySide6', 'pyvista', 'pyvistaqt', 'numpy', 'vtkmodules')

    # 优先加载项目已验证的依赖，避免 VS Code 选择同一解释器时看不到它们。
    if runtime.is_dir():
        sys.path.insert(0, str(runtime))
    if all(find_spec(module) is not None for module in modules):
        return
    if not install:
        raise SystemExit('缺少上位机依赖。请双击 launch.cmd 完成安装。')

    cache_root.mkdir(exist_ok=True)
    print('正在安装上位机依赖，首次启动需要联网。', flush=True)
    with TemporaryDirectory(prefix='install-', dir=cache_root) as temporary:
        target = Path(temporary) / 'deps'
        command = [sys.executable, '-m', 'pip', 'install', '--disable-pip-version-check',
                   '--only-binary=:all:', '--target', str(target), '-r', str(APP_DIR / 'requirements.txt')]
        try:
            subprocess.run(command, check=True)
            # 先装进临时目录，成功后一次移动，重试时不会误用安装到一半的文件。
            if not runtime.exists():
                try:
                    target.rename(runtime)
                except FileExistsError:
                    pass
            if str(runtime) not in sys.path:
                sys.path.insert(0, str(runtime))
            invalidate_caches()
            if not all(find_spec(module) is not None for module in modules):
                raise SystemExit(f'项目依赖目录不完整，请移走该目录后重试：{runtime}')
        except subprocess.CalledProcessError as error:
            raise SystemExit('安装上位机依赖失败。请检查 Python 的 pip 和网络，再重试。') from error


install_dependencies = __name__ == '__main__' and '--install-deps' in sys.argv[1:]
if install_dependencies:
    sys.argv.remove('--install-deps')
prepare_dependencies(install_dependencies)

import numpy as np
from PySide6.QtCore import QEvent, QLocale, QObject, QPointF, QRectF, QSignalBlocker, Qt, QTimer, Signal
from PySide6.QtGui import QColor, QFont, QKeySequence, QPainter, QPen, QPolygonF, QShortcut, QTextCursor
from PySide6.QtWidgets import (
    QApplication, QComboBox, QDoubleSpinBox, QFileDialog, QFrame, QGridLayout, QHBoxLayout, QLabel,
    QMainWindow, QMessageBox, QPlainTextEdit, QPushButton, QSizePolicy, QSlider, QSpinBox, QStackedWidget,
    QVBoxLayout, QWidget,
)

os.environ['QT_API'] = 'pyside6'
import pyvista as pv
from pyvistaqt import QtInteractor
from vtkmodules.vtkCommonCore import vtkPoints
from vtkmodules.vtkCommonDataModel import vtkCellArray, vtkPolyData
from vtkmodules.vtkIOImport import vtkGLTFImporter
from vtkmodules.vtkRenderingCore import vtkActor, vtkAssembly, vtkPolyDataMapper, vtkRenderWindow


# ─── 配置常量 ────────────────────────────────────────────────────────
STL_PATH = APP_DIR / 'assets' / 'vehicle.stl'
AUV_PATH = APP_DIR / 'assets' / 'auv.glb'
AUV_LENGTH = .900  # m，仿真位置以艇长为单位，定深面板以米为单位。
SEABED_PATH = APP_DIR / 'assets' / 'seabed.glb'
MODEL_FORWARD = (0, 0, 1)
MODEL_UP = (0, 1, 0)
WINDOW_TITLE = '航行器运动控制上位机'
VEHICLE_NAMES = ('小海龙（六桨）', '回转体 AUV')

# 每行给出标定桨心、朝向、半径、所属舷与视觉旋向。前后桨轴各自倾斜约 46°。
ROTORS = (
    ((-.286, -.165, .045), (.695, 0, .719), .035, 1, 1),
    ((-.286,  .165, .045), (.695, 0, .719), .035, 0, -1),
    (( .010, -.146, .050), (1., 0, 0),     .035, 1, 1),
    (( .010,  .146, .050), (1., 0, 0),     .035, 0, -1),
    (( .286, -.165, .045), (.695, 0, -.719), .035, 1, 1),
    (( .286,  .165, .045), (.695, 0, -.719), .035, 0, -1),
)

# 标签、键位、舷侧转速比例、艇体局部位移方向、俯仰、横滚及偏航角速度。
COMMANDS = {
    'FWD':    ('前进', 'W', (1., 1.),     (1, 0, 0),  -6.,  0.,   0.),
    'BWD':    ('后退', 'S', (-.7, -.7),  (-1, 0, 0),   6.,  0.,   0.),
    'TURN_L': ('左转', 'A', (-.7, .7),   (0, 0, 0),    0.,  0., -35.),
    'TURN_R': ('右转', 'D', (.7, -.7),   (0, 0, 0),    0.,  0.,  35.),
    'UP':     ('上浮', 'R', (0., 0.),    (0, 0, 1),    0.,  0.,   0.),
    'DOWN':   ('下潜', 'F', (0., 0.),    (0, 0, -1),   0.,  0.,   0.),
    'STOP':   ('停止', 'Esc', (0., 0.), (0, 0, 0),      0.,  0.,   0.),
}
ACTION_GROUPS = (('FWD', 'BWD'), ('TURN_L', 'TURN_R'), ('UP', 'DOWN'))
ACTION_AXIS = {action: axis for axis, group in enumerate(ACTION_GROUPS) for action in group}
EXTRA_KEYS = {'UP': (Qt.Key.Key_Space, '空格'), 'DOWN': (Qt.Key.Key_Shift, 'Shift')}
MOTION_KEYS = {ord(settings[1]): code for code, settings in COMMANDS.items() if code != 'STOP'}
MOTION_KEYS.update({key: action for action, (key, _) in EXTRA_KEYS.items()})
ROTOR_SIDES = np.array([rotor[3] for rotor in ROTORS])
HEAVE_RATIOS = .55 * np.sign([rotor[1][2] for rotor in ROTORS])
RPM_LIMIT = 1500.
FLIGHT_MIN = np.array((-8.70, -5.40, -.23))
FLIGHT_MAX = np.array((8.70, 5.40, 2.41))
HOME_POSITION = np.array((0., 0., .225))
TRAVEL_SPEED = {'FWD': .53, 'BWD': .40, 'UP': .25, 'DOWN': .25}
AXIS_LIMITS = ('X 轴边界', 'Y 轴边界', '高度边界')
WALL_FACES = ('-X', '+X', '-Y', '+Y', '-Z', '+Z')
SEABED_LIMIT = '海底净空限制'
THRUST_COLOR = '#ffc46b'
MAX_CURRENT_SPEED = .50
HOVER_YAW_RATE = 150.
HOVER_POSITION_TOLERANCE = .002


def current_velocity(speed, heading):
    angle = math.radians(heading)
    return np.array((speed * math.cos(angle), speed * math.sin(angle), 0.))


def hover_thrust(current_speed):
    return current_speed / TRAVEL_SPEED['FWD']


# ─── STL 解析 ────────────────────────────────────────────────────────
def read_stl(path):
    """由 Python 打开中文路径。文件大小符合二进制结构时优先按二进制读。"""
    content = path.read_bytes()
    if len(content) >= 84:
        count = int.from_bytes(content[80:84], 'little')
        if count and len(content) == 84 + 50 * count:
            layout = np.dtype([('法线', '<f4', 3), ('顶点', '<f4', (3, 3)), ('属性', '<u2')])
            return np.frombuffer(content, layout, count=count, offset=84)['顶点']

    number = rb'([+-]?(?:[0-9]+\.?[0-9]*|\.[0-9]+)(?:[eE][+-]?[0-9]+)?)'
    stl_vertex = rb'(?im)^[ \t]*vertex[ \t]+' + rb'[ \t]+'.join([number] * 3) + rb'[ \t\r]*$'
    vertices = re.findall(stl_vertex, content)
    if not vertices or len(vertices) % 3:
        raise ValueError('STL 格式无效或文件不完整。')
    return np.asarray(vertices, dtype=np.float32).reshape(-1, 3, 3)


# ─── 归一化 ──────────────────────────────────────────────────────────
def unit(vector):
    length = np.linalg.norm(vector)
    if not np.isfinite(length) or length < 1e-10:
        raise ValueError('模型方向必须是有限且非零的向量。')
    return np.asarray(vector, dtype=float) / length


def normalized_hull(path):
    triangles = read_stl(path)
    vertices = triangles.reshape(-1, 3)
    if not np.isfinite(vertices).all():
        raise ValueError('STL 顶点含有无效坐标。')
    forward = unit(MODEL_FORWARD)
    left = unit(np.cross(unit(MODEL_UP), forward))
    up = np.cross(forward, left)
    vertices = vertices @ np.column_stack((forward, left, up))
    lo, hi = vertices.min(axis=0), vertices.max(axis=0)
    length = hi[0] - lo[0]
    if length < 1e-10:
        raise ValueError('模型在船头方向上的长度为零。')
    vertices = ((vertices - (lo + hi) / 2) / length).astype(np.float32)
    faces = np.full((len(triangles), 4), 3, dtype=np.int64)
    faces[:, 1:] = np.arange(len(vertices)).reshape(-1, 3)
    mesh = pv.PolyData(vertices, faces=faces.ravel()).clean(tolerance=1e-6)
    # 重叠壳体共用顶点时，在锐边拆分法线，避免暗纹和折痕。
    mesh = mesh.compute_normals(point_normals=True, cell_normals=False,
                                consistent_normals=True, auto_orient_normals=True,
                                split_vertices=True, feature_angle=35.0)
    return mesh, len(triangles)


# ─── 姿态与旋转矩阵 ──────────────────────────────────────────────────
def rotation(axis, degrees):
    x, y, z = axis
    angle = math.radians(degrees)
    cross = np.array(((0., -z, y), (z, 0., -x), (-y, x, 0.)))
    return np.eye(3) + math.sin(angle) * cross + (1. - math.cos(angle)) * (cross @ cross)


def align_rotor(axis):
    forward = np.array((1., 0., 0.))
    axis = unit(axis)
    normal = np.cross(forward, axis)
    magnitude = np.linalg.norm(normal)
    cosine = axis[0]
    if magnitude < 1e-10:
        return np.eye(3) if cosine > 0 else rotation((0, 0, 1), 180.)
    return rotation(normal / magnitude, math.degrees(math.atan2(magnitude, cosine)))


def transform(orientation, position):
    matrix = np.eye(4)
    matrix[:3, :3] = orientation
    matrix[:3, 3] = position
    return matrix


def attitude_matrix(pitch, yaw, roll):
    return (rotation((0, 0, 1), -yaw) @ rotation((0, 1, 0), -pitch)
            @ rotation((1, 0, 0), roll))


class AuvModel:
    """从 GLB 的具名节点取出网格及其原点，保留 Blender 材质和转轴。"""

    def __init__(self, path):
        if not path.is_file():
            raise OSError(f'找不到回转体模型 {path}')
        offscreen = vtkRenderWindow()
        offscreen.OffScreenRenderingOn()
        importer = vtkGLTFImporter()
        importer.SetRenderWindow(offscreen)
        importer.SetFileName(str(path))
        if not importer.Update():
            raise ValueError('无法读取回转体 GLB。')
        actors = importer.GetImportedActors()
        tree = importer.GetSceneHierarchy()
        self.parts = []
        self.triangle_count = 0
        self.propeller_center = None
        bounds = []
        to_scene = transform(rotation((1, 0, 0), 90.) / AUV_LENGTH, (0., 0., 0.))
        groups = {'Body': 0, 'Propeller': 1, 'Rudder': 2, 'Elevator': 3}
        for node in tree.GetChildNodes(0, True):
            if not tree.HasAttribute(node, 'flat_actor_id'):
                continue
            index = tree.GetAttributeOrDefault(node, 'flat_actor_id', -1)
            name = tree.GetAttributeOrDefault(node, 'parent_node_name', '')
            group = groups.get(name.split('_', 1)[0])
            if group is None or not 0 <= index < actors.GetNumberOfItems():
                raise ValueError(f'GLB 含有无法识别的艇体节点 {name}')
            actor = actors.GetItemAsObject(index)
            rest = to_scene @ pv.array_from_vtkmatrix(actor.GetMatrix())
            actor.SetUserMatrix(pv.vtkmatrix_from_array(rest))
            self.parts.append((actor, rest, group))
            bounds.append(np.asarray(actor.GetBounds()).reshape(3, 2))
            self.triangle_count += actor.GetMapper().GetInput().GetNumberOfCells()
            if name == 'Propeller_Hub':
                self.propeller_center = rest[:3, 3].copy()
        if {group for _, _, group in self.parts} != set(groups.values()) or self.propeller_center is None:
            raise ValueError('GLB 缺少艇身、主桨或舵面。')
        bounds = np.array(bounds)
        self.bounds = np.column_stack((bounds[:, :, 0].min(axis=0), bounds[:, :, 1].max(axis=0)))

    def add_to(self, renderer):
        for actor, _, _ in self.parts:
            renderer.AddActor(actor)

    def apply_pose(self, pose, angles):
        propeller, rudder, elevator = angles
        turns = (np.eye(3), rotation((1, 0, 0), propeller),
                 rotation((0, 0, 1), rudder), rotation((0, 1, 0), elevator))
        for actor, rest, group in self.parts:
            local = transform(turns[group] @ rest[:3, :3], rest[:3, 3])
            actor.SetUserMatrix(pv.vtkmatrix_from_array(pose @ local))


# ─── 转子生成 ────────────────────────────────────────────────────────
def make_rotor(radius):
    # 四叶片沿 +X 轴建模。弦向偏移和轴向扭转让静止时仍能辨认桨叶前后。
    points, faces = [], []
    for blade in range(4):
        start = len(points)
        for span, chord, sweep in ((.17, .23, -.07), (.40, .33, -.09),
                                   (.67, .30, -.03), (.86, .19, .05), (.98, .025, .11)):
            for edge, skin in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
                local = np.array((edge * chord * (.28 - .19 * span) + skin * .026,
                                  span, sweep + edge * chord / 2)) * radius
                points.append(rotation((1, 0, 0), blade * 90.) @ local)
        faces.append([4, start, start + 1, start + 2, start + 3])
        for section in range(4):
            base = start + section * 4
            for edge in range(4):
                i, j = base + edge, base + (edge + 1) % 4
                faces.append([4, i, i + 4, j + 4, j])
        faces.append([4, start + 19, start + 18, start + 17, start + 16])
    blades = pv.PolyData(np.array(points), faces=np.asarray(faces).ravel())
    hub = pv.Cylinder(direction=(1, 0, 0), radius=radius * .185,
                      height=radius * .31, resolution=24)
    return blades.merge(hub).clean().compute_normals(
        point_normals=True, cell_normals=False, auto_orient_normals=True,
        split_vertices=True, feature_angle=45.)


# ─── 运动状态机 ──────────────────────────────────────────────────────
class Motion:
    def __init__(self):
        self.code, self.speed = 'STOP', 60
        self.actions = ()
        self.rpm = np.zeros(len(ROTORS))
        self.position = HOME_POSITION.copy()
        self.velocity = np.zeros(3)
        self.propulsion_velocity = np.zeros(3)
        self.current_speed = 0.
        self.current_heading = 0
        self.current = np.zeros(3)
        self.hover_position = None
        self.hover_settled = False
        self.boundary = ''
        self.active_boundary = ''
        self.walls = ()
        self.pitch = self.yaw = self.roll = self.yaw_rate = 0.
        self.external_attitude = np.zeros(3)
        self.angles = np.array([16., 41., 36., 60., 22., 52.])

    @property
    def attitude(self):
        pitch, yaw, roll = np.array((self.pitch, self.yaw, self.roll)) + self.external_attitude
        return pitch, (yaw + 180.) % 360. - 180., roll

    @property
    def effective_speed(self):
        return float(np.linalg.norm(self.velocity))

    def reset_navigation(self):
        self.set_command('STOP')
        self.position[:] = HOME_POSITION
        self.velocity.fill(0.)
        self.pitch = self.yaw = self.roll = 0.
        self.boundary = ''
        self.active_boundary = ''
        self.walls = ()

    def set_current(self, speed, heading):
        current = current_velocity(speed, heading)
        if not np.allclose(current, self.current, atol=1e-12, rtol=0.):
            self.hover_settled = False
        self.current_speed = speed
        self.current_heading = heading
        self.current[:] = current

    def set_command(self, code):
        if code != self.code:
            self.hover_position = None
            self.hover_settled = False
        if code == 'HOVER':
            # 从正在执行的动作接管，首帧沿用速度、姿态和桨速。
            self.code = code
            self.actions = ()
            self.boundary = self.active_boundary
            return
        if self.code != code and not self.current_speed:
            self.boundary = ''
            self.active_boundary = ''
            self.walls = ()
        self.code = code
        self.actions = () if code == 'STOP' else tuple(code.split('+'))
        surge, turn, heave = (any(action in group for action in self.actions) for group in ACTION_GROUPS)
        # 只停止已经松开的轴，例如松开 A 后依然保持 W 带来的前进速度。
        if not surge:
            self.propulsion_velocity[:2] = 0.
            if not self.current_speed:
                self.velocity[:2] = 0.
        if not turn:
            self.yaw_rate = 0.
        if not heave:
            self.propulsion_velocity[2] = 0.
            self.velocity[2] = 0.
        if code == 'STOP':
            self.rpm.fill(0.)

    def advance_hover(self, dt):
        blend = -math.expm1(-dt / .30)
        steer_blend = -math.expm1(-dt / .13)
        correction = np.zeros(3)
        if self.hover_position is not None:
            error = self.hover_position - self.position
            if np.linalg.norm(error) > HOVER_POSITION_TOLERANCE:
                correction = .8 * error
        heave = float(np.clip(correction[2], -TRAVEL_SPEED['DOWN'], TRAVEL_SPEED['UP']))
        correction[2] = 0.
        # 先刹停并迎流。锁定坐标后，再把对地回位速度叠加到抗流所需推力上。
        desired = correction - self.current
        yaw_error = 0.
        if np.linalg.norm(desired) > 1e-9:
            heading = -math.degrees(math.atan2(desired[1], desired[0]))
            yaw_error = (heading - self.attitude[1] + 180.) % 360. - 180.
        target_rate = np.clip(3.5 * yaw_error, -HOVER_YAW_RATE, HOVER_YAW_RATE)
        self.yaw_rate += (target_rate - self.yaw_rate) * steer_blend
        aligned = abs(yaw_error) < .12 and abs(self.yaw_rate) < .45
        if aligned:
            self.yaw += yaw_error
            self.yaw_rate = 0.
        self.yaw = (self.yaw + self.yaw_rate * dt + 180.) % 360. - 180.
        self.pitch -= self.attitude[0] * blend
        self.roll -= self.attitude[2] * blend

        # 水平推力沿艇首轴，转向期间仍可能随流漂移。首尾桨差动提供升沉推力。
        forward = current_velocity(1., -self.attitude[1])
        along = float(np.dot(desired, forward))
        braking = -.65 * float(np.dot(self.velocity, forward)) if self.hover_position is None else 0.
        surge = float(np.clip(along + braking, -TRAVEL_SPEED['BWD'], TRAVEL_SPEED['FWD']))
        target_velocity = desired + (surge - along) * forward if aligned else surge * forward
        target_velocity[2] = heave
        self.move(target_velocity, dt, blend)

        throttle = (surge / TRAVEL_SPEED['FWD'] if surge >= 0.
                    else surge * .70 / TRAVEL_SPEED['BWD'])
        differential = .32 * self.yaw_rate / HOVER_YAW_RATE
        heave_ratio = heave / TRAVEL_SPEED['UP']
        ratios = np.clip(throttle + differential * (1 - 2 * ROTOR_SIDES) + heave_ratio * HEAVE_RATIOS, -1., 1.)
        self.rpm += (ratios * RPM_LIMIT - self.rpm) * blend
        steady_rpm = RPM_LIMIT * hover_thrust(self.current_speed)
        self.hover_settled = (
            aligned and not correction.any() and not heave
            and np.linalg.norm(self.propulsion_velocity + self.current) < .001
            and np.max(np.abs(self.rpm - steady_rpm)) < 2.
        )
        if self.hover_settled:
            if self.hover_position is None:
                self.hover_position = self.position.copy()
            self.propulsion_velocity[:] = -self.current
            self.velocity.fill(0.)
            self.rpm.fill(steady_rpm)
        self.spin_rotors(dt)

    def spin_rotors(self, dt):
        for i, (_, _, _, _, sign) in enumerate(ROTORS):
            self.angles[i] = (self.angles[i] + self.rpm[i] * sign / 60. * 360. * dt * .15) % 360.

    def move(self, target_velocity, dt, blend):
        propulsion = self.propulsion_velocity
        propulsion += (target_velocity - propulsion) * blend
        propulsion[(np.abs(target_velocity) < 1e-8) & (np.abs(propulsion) < .001)] = 0.
        self.velocity[:] = propulsion + self.current
        proposed = self.position + self.velocity * dt
        destination = np.clip(proposed, FLIGHT_MIN, FLIGHT_MAX)
        limited = proposed != destination
        # 保留逆着水流的推力响应，才能逐渐克服水流并离开墙面。
        propulsion[limited & (propulsion * self.velocity > 0.)] = 0.
        self.velocity[limited] = 0.
        boundary = next((name for hit, name in zip(limited, AXIS_LIMITS) if hit), '')
        walls = tuple(WALL_FACES[2 * axis + int(proposed[axis] > FLIGHT_MAX[axis])]
                      for axis in np.flatnonzero(limited))

        self.position[:] = destination
        self.walls = walls
        self.active_boundary = boundary
        if boundary:
            self.boundary = boundary

    def advance(self, dt):
        if self.code == 'HOVER':
            self.advance_hover(dt)
            return
        if not self.actions:
            if self.current_speed or self.active_boundary or self.velocity.any():
                self.move(np.zeros(3), dt, 1.)
            return
        ratios = np.zeros(len(ROTORS))
        local_velocity = np.zeros(3)
        pitch = roll = yaw_rate = 0.
        for action in self.actions:
            _, _, thrust, direction, pitch_angle, roll_angle, turn_rate = COMMANDS[action]
            local_velocity += np.asarray(direction) * TRAVEL_SPEED.get(action, 0.)
            ratios += HEAVE_RATIOS * direction[2] if direction[2] else np.asarray(thrust)[ROTOR_SIDES]
            pitch += pitch_angle
            roll += roll_angle
            yaw_rate += turn_rate

        # 不同轴叠加到同一只推进器时，保留合成比例并统一限制峰值转速。
        fraction = self.speed / 100.
        fraction /= max(1., float(np.max(np.abs(ratios))) * fraction)
        blend = -math.expm1(-dt / .34)
        self.pitch += (pitch * fraction - self.pitch) * blend
        self.roll += (roll * fraction - self.roll) * blend
        self.yaw_rate += (yaw_rate * fraction - self.yaw_rate) * blend
        self.yaw = (self.yaw + self.yaw_rate * dt + 180.) % 360. - 180.
        target_velocity = rotation((0, 0, 1), -self.attitude[1]) @ local_velocity * fraction
        self.move(target_velocity, dt, blend)
        self.rpm += (ratios * (RPM_LIMIT * fraction) - self.rpm) * blend
        self.spin_rotors(dt)
        self.rpm[(ratios == 0) & (np.abs(self.rpm) < .5)] = 0.


class AuvMotion(Motion):
    max_rudder = 25.
    max_elevator = 20.
    steerage_speed = .18  # 艇长/s，对水速度，低于此值暂停定向与定深修正。

    def __init__(self):
        super().__init__()
        self.rpm = np.zeros(1)
        self.angles = np.zeros(3)  # 主桨转角、方向舵角、升降舵角
        self.target_heading = self.target_depth = 0.
        self.water_speed = 0.

    def reset_navigation(self):
        super().reset_navigation()
        self.propulsion_velocity.fill(0.)
        self.yaw_rate = 0.
        self.angles.fill(0.)
        self.water_speed = 0.

    def set_command(self, code):
        self.code = code
        self.actions = () if code in ('STOP', 'CRUISE') else tuple(code.split('+'))
        if code == 'STOP':
            self.rpm.fill(0.)
            self.angles[1:] = 0.

    def advance(self, dt):
        cruise = self.code == 'CRUISE'
        throttle = self.speed / 100. if cruise or 'FWD' in self.actions else 0.
        self.rpm[0] += (throttle * RPM_LIMIT - self.rpm[0]) * -math.expm1(-dt / .28)
        self.angles[0] = (self.angles[0] + self.rpm[0] * 6. * dt * .15) % 360.
        rudder = self.max_rudder * (int('TURN_R' in self.actions) - int('TURN_L' in self.actions))
        elevator = self.max_elevator * (int('UP' in self.actions) - int('DOWN' in self.actions))
        pitch, yaw, _ = self.attitude
        depth = (HOME_POSITION[2] - self.position[2]) * AUV_LENGTH
        flow = self.water_speed
        if cruise and flow >= self.steerage_speed:
            heading_error = (self.target_heading - yaw + 180.) % 360. - 180.
            pitch_target = np.clip(100. * (depth - self.target_depth), -16., 16.)
            rudder = np.clip(1.8 * heading_error - .35 * self.yaw_rate, -self.max_rudder, self.max_rudder)
            elevator = np.clip(1.5 * (pitch_target - pitch), -self.max_elevator, self.max_elevator)
        self.angles[1:] += (np.array((rudder, elevator)) - self.angles[1:]) * -math.expm1(-dt / .14)
        # ponytail: 运动学仿真用对水速度平方估算舵效。实测标定后可换水动力系数。
        effectiveness = min(1., (flow / .40) ** 2)
        response = -math.expm1(-dt / .58)
        self.yaw_rate += (1.4 * self.angles[1] * effectiveness - self.yaw_rate) * response
        self.yaw = (self.yaw + self.yaw_rate * dt + 180.) % 360. - 180.
        self.pitch += (1.15 * self.angles[2] * effectiveness - self.pitch) * response
        forward = attitude_matrix(*self.attitude)[:, 0]
        target_speed = TRAVEL_SPEED['FWD'] * math.sqrt(self.rpm[0] / RPM_LIMIT)
        self.move(target_speed * forward, dt, -math.expm1(-dt / .72))
        self.water_speed = float(np.linalg.norm(self.propulsion_velocity))


# ─── 航迹与回放 ────────────────────────────────────────────────────────
LEGACY_TRACK_COLUMNS = ('time_ms', 'command', 'speed_setting_pct', 'boundary', 'event',
                 'x_hull_length', 'y_hull_length', 'z_hull_length',
                 'pitch_deg', 'yaw_deg', 'roll_deg', 'vx_hull_length_s', 'vy_hull_length_s', 'vz_hull_length_s',
                 'stern_right_rpm', 'stern_left_rpm', 'mid_right_rpm', 'mid_left_rpm', 'bow_right_rpm', 'bow_left_rpm',
                 'stern_right_deg', 'stern_left_deg', 'mid_right_deg', 'mid_left_deg', 'bow_right_deg', 'bow_left_deg')
TRACK_COLUMNS = (*LEGACY_TRACK_COLUMNS, 'current_speed_hull_length_s', 'current_heading_deg', 'wall_faces')
AUV_TRACK_COLUMNS = (*LEGACY_TRACK_COLUMNS[:14], 'auv_propeller_rpm', 'propeller_deg',
                     'rudder_deg', 'elevator_deg', 'water_speed_hull_length_s', *TRACK_COLUMNS[-3:])


@dataclass(frozen=True)
class TrackSample:
    ms: int
    code: str
    speed: int
    boundary: str
    event: str
    position: np.ndarray
    attitude: np.ndarray
    velocity: np.ndarray
    rpm: np.ndarray
    angles: np.ndarray
    current_speed: float = 0.
    current_heading: int = 0
    walls: tuple = ()
    water_speed: float | None = None

    @property
    def effective_speed(self):
        return float(np.linalg.norm(self.velocity))

    def row(self):
        water_speed = () if self.water_speed is None else (self.water_speed,)
        return (self.ms, self.code, self.speed, self.boundary, self.event, *(self.position - HOME_POSITION),
                *self.attitude, *self.velocity, *self.rpm, *self.angles, *water_speed,
                self.current_speed, self.current_heading, ' '.join(self.walls))

    def interpolate(self, later, ms):
        fraction = (ms - self.ms) / (later.ms - self.ms)
        angle_delta = (later.attitude - self.attitude + 180.) % 360. - 180.
        rotor_delta = (later.angles - self.angles + 180.) % 360. - 180.
        water_speed = None if self.water_speed is None else self.water_speed + fraction * (
            later.water_speed - self.water_speed)
        return TrackSample(ms, self.code, self.speed, self.boundary, self.event,
                           self.position + fraction * (later.position - self.position),
                           (self.attitude + fraction * angle_delta + 180.) % 360. - 180.,
                           self.velocity + fraction * (later.velocity - self.velocity),
                           self.rpm + fraction * (later.rpm - self.rpm), self.angles + fraction * rotor_delta,
                           self.current_speed, self.current_heading, self.walls, water_speed)


def read_track_csv(path, auv=False):
    samples = []
    with path.open(encoding='utf-8-sig', newline='') as file:
        reader = csv.reader(file, strict=True)
        columns = tuple(next(reader, ()))
        allowed_columns = (AUV_TRACK_COLUMNS,) if auv else (TRACK_COLUMNS, LEGACY_TRACK_COLUMNS)
        if columns not in allowed_columns:
            raise ValueError('CSV 航迹格式与当前艇型不匹配。')
        legacy = columns == LEGACY_TRACK_COLUMNS
        rpm_end = 10 if auv else 15
        modes = ('STOP', 'CRUISE') if auv else ('STOP', 'HOVER')
        previous_ms = -1
        for row in reader:
            try:
                if len(row) != len(columns):
                    raise ValueError
                ms, speed = int(row[0]), int(row[2])
                code, boundary, event = row[1], row[3], row[4]
                axes = [ACTION_AXIS.get(action) for action in code.split('+')]
                values = np.asarray(row[5:None if legacy else -3], dtype=float)
                current_speed, current_heading, walls = 0., 0, ()
                if not legacy:
                    current_speed, current_heading = float(row[-3]), int(row[-2])
                    walls = tuple(row[-1].split())
                    if (not 0. <= current_speed <= MAX_CURRENT_SPEED or not 0 <= current_heading < 360
                            or len(set(walls)) != len(walls) or any(face not in WALL_FACES for face in walls)):
                        raise ValueError
                speed_limit = 1. if legacy else max(TRAVEL_SPEED.values()) + MAX_CURRENT_SPEED
                if (not previous_ms < ms <= 2_147_483_647 or (not samples and ms != 0)
                        or not 10 <= speed <= 100 or event not in ('', 'BOUNDARY', 'HOME')
                        or boundary not in ('', *AXIS_LIMITS, SEABED_LIMIT) or (event == 'BOUNDARY' and not boundary)
                        or (code not in modes and (None in axes or len(set(axes)) != len(axes)))
                        or (auv and ('BWD' in code.split('+') or values[9] < 0.
                                    or not 0. <= values[13] <= TRAVEL_SPEED['FWD'] + 1e-6
                                    or np.any(np.abs(values[11:13]) > (AuvMotion.max_rudder, AuvMotion.max_elevator))))
                        or not np.isfinite(values).all() or np.any(np.abs(values[6:9]) > speed_limit + 1e-6)
                        or np.any(np.abs(values[9:rpm_end]) > RPM_LIMIT + .01)):
                    raise ValueError
                position = values[:3] + HOME_POSITION
                if np.any(position < FLIGHT_MIN - 1e-6) or np.any(position > FLIGHT_MAX + 1e-6):
                    raise ValueError
                if legacy and boundary in AXIS_LIMITS:
                    axis = AXIS_LIMITS.index(boundary)
                    lower = (-1.45, -.90, -.10)[axis]
                    upper = (1.45, .90, .65)[axis]
                    for side, limit in enumerate((lower, upper)):
                        if abs(position[axis] - limit) <= 1e-6:
                            walls = (WALL_FACES[2 * axis + side],)
                            break
            except (ValueError, OverflowError) as error:
                raise ValueError(f'第 {reader.line_num} 行含有无效的航迹数据。') from error
            angles = values[rpm_end:13 if auv else None]
            if auv:
                angles[0] %= 360.
            else:
                angles %= 360.
            samples.append(TrackSample(ms, code, speed, boundary, event, position,
                                       (values[3:6] + 180.) % 360. - 180., values[6:9],
                                       values[9:rpm_end], angles, current_speed, current_heading, walls,
                                       float(values[13]) if auv else None))
            previous_ms = ms
    if not samples:
        raise ValueError('CSV 中没有航迹记录。')
    return samples


def line_mesh(segments):
    count = len(segments)
    lines = np.full((count, 3), 2, dtype=np.int64)
    lines[:, 1:] = np.arange(2 * count).reshape(-1, 2)
    # 每条线的起点和终点连续存放，连接数组显式填入 lines。
    return pv.PolyData(np.asarray(segments, dtype=np.float32).reshape(-1, 3), lines=lines.ravel())


# ─── 3D 场景 ──────────────────────────────────────────────────────────
class Scene:
    def __init__(self, parent, hull, auv_model=None):
        self.view = QtInteractor(parent, auto_update=False, multi_samples=0,
                                 lighting='none', border=False)
        self.view.setToolTip('拖动旋转，滚轮缩放，中键拖动平移')
        self.view.set_background('#101e28', top='#203743')
        self.view.disable_depth_peeling()
        self.view.render_window.SetMultiSamples(0)
        self.view.render_window.SetUseSRGBColorSpace(True)
        self.flight_xy = np.maximum(np.abs(FLIGHT_MIN[:2]), np.abs(FLIGHT_MAX[:2]))
        self.auv_model = auv_model
        if auv_model is None:
            hull_radius = float(np.linalg.norm(hull.points[:, :2], axis=1).max())
            hull_bottom = float(hull.bounds.z_min)
        else:
            hull_radius = float(np.linalg.norm(np.abs(auv_model.bounds[:2]).max(axis=1)))
            hull_bottom = float(auv_model.bounds[2, 0])
        self.fixed_view_span = float(np.linalg.norm(self.flight_xy)) + hull_radius + .09
        self.floor = hull_bottom + FLIGHT_MIN[2] - .055
        self.seabed = None
        self.water_fog = []
        self.seabed_enabled = False
        self.seabed_error = '海底场景资产未加载'
        self.add_lights()
        self.shadows = self.add_floor()
        self.wall_actors = self.add_boundary_walls()
        self.visible_walls = ()
        self.hull = None
        self.rotors = []
        if auv_model is None:
            self.hull = self.view.add_mesh(hull, color='#92b1c0', ambient=.11, diffuse=.86,
                                           specular=.20, specular_power=34, smooth_shading=False,
                                           reset_camera=False, render=False)
            # 渲染器插值已有的点法线，无需再次运行曲面平滑过滤。
            self.hull.prop.interpolation = 'Phong'
            meshes = {radius: make_rotor(radius) for radius in {rotor[2] for rotor in ROTORS}}
            for i, (_, _, radius, _, _) in enumerate(ROTORS, 1):
                actor = self.view.add_mesh(meshes[radius], color='#72dfce', ambient=.12,
                                           diffuse=.85, specular=.26, specular_power=24,
                                           smooth_shading=False, reset_camera=False, render=False,
                                           name=f'桨组 {i}')
                actor.prop.interpolation = 'Phong'
                self.rotors.append(actor)
            self.rotor_mounts = [transform(align_rotor(axis), center) for center, axis, *_ in ROTORS]
        else:
            auv_model.add_to(self.view.renderer)
            self.rotor_mounts = [transform(np.eye(3), auv_model.propeller_center)]
        self.thrust_arrows = []
        arrow_mesh = pv.Arrow(direction=(1, 0, 0), tip_length=.32,
                              tip_radius=.013, shaft_radius=.0045)
        for i in range(1, len(self.rotor_mounts) + 1):
            arrow = self.view.add_mesh(arrow_mesh, name=f'推力 {i}',
                                       color=THRUST_COLOR, lighting=False, pickable=False,
                                       reset_camera=False, render=False)
            arrow.SetVisibility(False)
            self.thrust_arrows.append(arrow)

        flow_edge = self.flight_xy + (.17, .10)
        self.flow_origins = np.array([(x, y, .36) for x in np.linspace(-flow_edge[0], flow_edge[0], 13)
                                      for y in np.linspace(-flow_edge[1], flow_edge[1], 9)])
        self.flow_mesh = line_mesh(np.zeros((3 * len(self.flow_origins), 2, 3)))
        self.flow_actor = self.view.add_mesh(self.flow_mesh, opacity=.90, color='white', line_width=2,
                                            lighting=False, pickable=False, reset_camera=False, render=False)
        self.flow_actor.SetVisibility(False)
        self.flow_actor.UseBoundsOff()
        self.flow_setting = (0., 0)

        self.track_line = self.add_track_mesh((.37, .89, .78))
        self.track_marks = self.add_track_mesh((1., .73, .31), points_only=True)

        if SEABED_PATH.is_file():
            self.load_seabed(SEABED_PATH)

        camera_height = .71 if self.seabed_enabled else 1.
        eye_offset = np.array((1.3, -2., camera_height))
        self.follow_distance = float(np.linalg.norm(eye_offset))
        self.camera_mode = 'follow'
        self.camera_anchor = HOME_POSITION.copy()
        self.chase_anchor = HOME_POSITION.copy()
        self.chase_yaw = 0.
        self.chase_azimuth = 9.
        self.chase_elevation = 30.
        self.chase_drag = None
        self.chase_view_angle = 42.
        self.orbit_pose = None
        target = HOME_POSITION + np.array((0., 0., -.09))
        self.view.camera_position = [target + eye_offset, target, (0., 0., 1.)]
        self.view.enable_parallel_projection()
        self.base_scale = .46
        self.viewport_size = None
        self.view.camera.parallel_scale = self.base_scale
        self.set_water_focus()
        self.view.reset_camera_clipping_range()

    def add_track_mesh(self, color, points_only=False):
        mesh = vtkPolyData()
        mesh.SetPoints(vtkPoints())
        if points_only:
            mesh.SetVerts(vtkCellArray())
        else:
            mesh.SetLines(vtkCellArray())
        mapper = vtkPolyDataMapper()
        mapper.SetInputData(mesh)
        actor = vtkActor()
        actor.SetMapper(mapper)
        actor.PickableOff()
        actor.UseBoundsOff()
        prop = actor.GetProperty()
        prop.LightingOff()
        prop.SetColor(color)
        prop.SetLineWidth(3.)
        prop.SetPointSize(8.)
        prop.SetRenderPointsAsSpheres(True)
        self.view.renderer.AddActor(actor)
        return mesh

    def clear_track(self):
        for mesh, cells in ((self.track_line, self.track_line.GetLines()),
                            (self.track_marks, self.track_marks.GetVerts())):
            points = mesh.GetPoints()
            points.Reset()
            points.Modified()
            cells.Reset()
            cells.Modified()
            mesh.Modified()

    def add_track_sample(self, sample):
        mesh = self.track_line
        points = mesh.GetPoints()
        last = points.GetNumberOfPoints() - 1
        if last < 0 or sample.event == 'HOME' or np.linalg.norm(sample.position - points.GetPoint(last)) >= .002:
            current = points.InsertNextPoint(*sample.position)
            cells = mesh.GetLines()
            if last >= 0 and sample.event != 'HOME':
                cells.InsertNextCell(2)
                cells.InsertCellPoint(last)
                cells.InsertCellPoint(current)
                cells.Modified()
            points.Modified()
            mesh.Modified()
        if sample.event == 'BOUNDARY':
            mesh = self.track_marks
            points, cells = mesh.GetPoints(), mesh.GetVerts()
            point = points.InsertNextPoint(*sample.position)
            cells.InsertNextCell(1)
            cells.InsertCellPoint(point)
            points.Modified()
            cells.Modified()
            mesh.Modified()

    def load_seabed(self, path):
        renderer = self.view.renderer
        prior = {actor.GetAddressAsString('') for actor in renderer.GetActors()}
        self.view.import_gltf(path, set_camera=False)
        actors = [actor for actor in renderer.GetActors() if actor.GetAddressAsString('') not in prior]
        if not actors:
            self.seabed_error = '海底场景未能导入，当前显示网格'
            return

        # 只延伸远处的沙地，让扩大的航区在两端仍有海床，保留中央地形和道具的位置。
        ground = max(actors, key=lambda actor: actor.GetBounds()[1] - actor.GetBounds()[0])
        surface = pv.wrap(ground.GetMapper().GetInput())
        x = surface.points[:, 0]
        edge = min(-float(x.min()), float(x.max()))
        inner = 4.
        target = self.flight_xy[0] + 2.
        if inner < edge < target:
            x += np.sign(x) * np.maximum(np.abs(x) - inner, 0.) * ((target - edge) / (edge - inner))
            surface.GetPoints().Modified()

        # glTF 使用 Y 轴朝上，原窗口使用 Z 轴朝上。整体旋转保留各个网格的原始相对位置。
        self.seabed = vtkAssembly()
        for actor in actors:
            shader = actor.GetShaderProperty()
            uniforms = shader.GetVertexCustomUniforms()
            uniforms.SetUniformf('waterFocusDistance', 2.5)
            shader.AddVertexShaderReplacement(
                '//VTK::PositionVC::Dec', True,
                '//VTK::PositionVC::Dec\nout float waterFogVSOutput;\n', False)
            shader.AddVertexShaderReplacement(
                '//VTK::PositionVC::Impl', True,
                '//VTK::PositionVC::Impl\n'
                '  float waterDepth = max(0.0, -vertexVCVSOutput.z - waterFocusDistance + 0.45);\n'
                '  float waterDistance = length(vec3(vertexVCVSOutput.xy * 0.69, waterDepth));\n'
                '  waterFogVSOutput = smoothstep(0.62, 5.6, waterDistance) * 0.79;\n', False)
            shader.AddFragmentShaderReplacement(
                '//VTK::PositionVC::Dec', True,
                '//VTK::PositionVC::Dec\nin float waterFogVSOutput;\n', False)
            shader.AddFragmentShaderReplacement(
                '//VTK::Light::Impl', True,
                '//VTK::Light::Impl\n'
                '  gl_FragData[0].rgb = mix(gl_FragData[0].rgb, vec3(0.022, 0.099, 0.122), waterFogVSOutput);\n',
                False)
            self.water_fog.append(uniforms)
            renderer.RemoveActor(actor)
            self.seabed.AddPart(actor)
        self.seabed.RotateX(90.)
        self.seabed.PickableOff()
        renderer.AddActor(self.seabed)
        self.seabed_light = pv.Light(position=(.12, -.45, 2.6), focal_point=(0., 0., -.32),
                                    intensity=.46, color='#a8d9e9', light_type='scene light')
        self.view.add_light(self.seabed_light)
        self.shaft_actor = self.add_light_shafts()

        rng = np.random.default_rng(1226)
        bubble_edge = self.flight_xy + .52
        self.bubble_floor = -.28
        self.bubble_height = FLIGHT_MAX[2] + .12 - self.bubble_floor
        motes = rng.uniform((-bubble_edge[0], -bubble_edge[1], self.bubble_floor),
                            (bubble_edge[0], bubble_edge[1], self.bubble_floor + self.bubble_height),
                            size=(56, 3))
        columns = np.repeat(((.93, -.27), (-1.11, .53), (.28, 1.04)), 14, axis=0)
        columns += rng.normal(0., .032, columns.shape)
        self.bubble_base = np.vstack((motes, np.column_stack((columns, rng.uniform(-.26, .48, len(columns))))))
        self.bubble_start = np.r_[np.full(len(motes), self.bubble_floor), np.full(len(columns), -.26)]
        self.bubble_range = np.r_[np.full(len(motes), self.bubble_height), np.full(len(columns), .74)]
        self.bubble_speed = np.r_[rng.uniform(.016, .040, len(motes)), rng.uniform(.092, .190, len(columns))]
        self.bubbles = pv.PolyData(self.bubble_base.astype(np.float32))
        self.bubble_actor = self.view.add_mesh(self.bubbles, color='#9bd8de', opacity=.36,
                                              point_size=3., render_points_as_spheres=True,
                                              lighting=False, pickable=False,
                                              reset_camera=False, render=False)
        self.bubble_time = 0.
        self.seabed_error = ''
        self.set_seabed_visible(True)

    def add_light_shafts(self):
        # 每束光由两片交叉的透明渐变组成，绕艇观察时仍可见。
        shafts = ((-.97, .53, .105, 1.34), (-.43, .93, .098, 1.52),
                  (.67, .61, .092, 1.45), (1.29, .77, .122, 1.65),
                  (-1.68, 1.25, .16, 1.8), (.37, 1.78, .19, 1.89),
                  (2.11, 1.53, .16, 1.72), (-.48, 2.78, .18, 2.13))
        points = []
        for index, (x, y, width, top) in enumerate(shafts):
            bottom = np.array((x, y, -.31))
            surface = np.array((x - .27, y + .12, top))
            for angle in (.48 + index * .28, .48 + index * .28 + math.pi / 2.):
                edge = width * np.array((math.cos(angle), math.sin(angle), 0.))
                points.extend((bottom - 1.70 * edge, bottom + 1.70 * edge,
                               surface + .64 * edge, surface - .64 * edge))
        faces = np.column_stack((np.full(len(points) // 4, 4), np.arange(len(points)).reshape(-1, 4)))
        ribbons = pv.PolyData(np.asarray(points, dtype=np.float32), faces=faces.ravel())
        ribbons.active_texture_coordinates = np.tile(((0., 0.), (1., 0.), (1., 1.), (0., 1.)),
                                                      (len(points) // 4, 1))
        height, span = np.mgrid[0.:1.:128j, -1.:1.:64j]
        edge_fade = np.maximum(0., np.exp(-4.2 * span**2) - np.exp(-4.2))
        end_fade = np.sin(math.pi * height) ** .72
        alpha = 38. * edge_fade * end_fade * (.54 + .46 * height)
        pixels = np.empty((*alpha.shape, 4), dtype=np.uint8)
        pixels[:, :, :3] = (116, 205, 222)
        pixels[:, :, 3] = alpha.astype(np.uint8)
        texture = pv.Texture(pixels)
        texture.interpolate = True
        return self.view.add_mesh(ribbons, texture=texture, lighting=False, pickable=False,
                                  reset_camera=False, render=False, name='水下光束')

    def set_water_focus(self):
        distance = self.view.camera.GetDistance()
        for uniforms in self.water_fog:
            uniforms.SetUniformf('waterFocusDistance', distance)

    def set_seabed_visible(self, visible):
        if self.seabed is None:
            return
        self.seabed_enabled = visible
        self.seabed.SetVisibility(visible)
        self.seabed_light.SetSwitch(visible)
        self.bubble_actor.SetVisibility(visible)
        self.shaft_actor.SetVisibility(visible)
        self.grid_actor.SetVisibility(not visible)
        for shadow in self.shadows:
            shadow.SetVisibility(not visible)
        if visible:
            self.view.set_background('#173e46', top='#081a25')
        else:
            self.view.set_background('#101e28', top='#203743')
        self.view.reset_camera_clipping_range()

    def fit_viewport(self):
        size = self.view.size()
        if self.camera_mode == 'chase' or size == self.viewport_size or size.width() <= 0:
            return
        # 在窄窗口给水平运动留余量，保持用户通过滚轮选定的相对缩放比例。
        aspect = size.height() / size.width()
        # 固定全景取景由活动范围驱动，边界调整后仍能同时看到航行器和场景参照物。
        fitted_scale = (max(.70 if self.seabed_enabled else .55, .68 * aspect) if self.camera_mode == 'follow'
                        else self.fixed_view_span * max(.56, aspect))
        self.view.camera.parallel_scale *= fitted_scale / self.base_scale
        self.base_scale, self.viewport_size = fitted_scale, size

    def set_camera_mode(self, mode, motion):
        if mode == self.camera_mode:
            return
        camera = self.view.camera
        self.camera_mode = mode
        self.chase_drag = None
        if mode == 'chase':
            self.orbit_pose = (camera.position, camera.focal_point, camera.up)
            camera.parallel_projection = False
            camera.view_angle = self.chase_view_angle
            camera.up = (0., 0., 1.)
            self.recenter_chase(motion)
            self.set_water_focus()
            self.view.setToolTip('左键拖动环绕艇体，松开保留观察角度，滚轮缩放')
            return
        if self.orbit_pose is not None:
            camera.SetPosition(self.orbit_pose[0])
            camera.SetFocalPoint(self.orbit_pose[1])
            camera.up = self.orbit_pose[2]
            camera.parallel_projection = True
            self.orbit_pose = None
        self.view.setToolTip('拖动旋转，滚轮缩放，中键拖动平移')
        self.viewport_size = None
        self.fit_viewport()
        follow = mode == 'follow'
        self.pan_camera(motion.position if follow else HOME_POSITION)
        # 正交全景拉远相机时构图不变，并为扩大后视野中的近处海床留出深度。
        focus = np.asarray(camera.focal_point)
        direction = unit(np.asarray(camera.position) - focus)
        distance = self.follow_distance if follow else self.follow_distance + 2. * self.fixed_view_span
        camera.position = focus + direction * distance
        self.set_water_focus()
        self.view.reset_camera_clipping_range()

    def recenter_chase(self, motion):
        if self.camera_mode == 'chase':
            self.update_chase_camera(motion.position, motion.attitude[1], 1.)

    def update_chase_camera(self, position, yaw, blend):
        self.chase_anchor += (position - self.chase_anchor) * blend
        # 走最短角度，跨过 ±180° 时镜头仍连续转动。
        turn = (yaw - self.chase_yaw + 180.) % 360. - 180.
        self.chase_yaw = (self.chase_yaw + turn * blend + 180.) % 360. - 180.
        forward = current_velocity(1., -self.chase_yaw)
        radial = current_velocity(1., 180. - self.chase_yaw + self.chase_azimuth)
        elevation = math.radians(self.chase_elevation)
        offset = 1.46 * (math.cos(elevation) * radial + (0., 0., math.sin(elevation)))
        look_ahead = .28 * max(0., math.cos(math.radians(self.chase_azimuth)))
        camera = self.view.camera
        camera.SetPosition(self.chase_anchor + offset)
        camera.SetFocalPoint(self.chase_anchor + look_ahead * forward)
        camera.SetClippingRange(.05, max(24., 3. * self.fixed_view_span))

    def orbit_chase_camera(self, delta):
        self.chase_azimuth = (self.chase_azimuth - .30 * delta.x() + 180.) % 360. - 180.
        self.chase_elevation = float(np.clip(self.chase_elevation + .30 * delta.y(), 8., 78.))

    def zoom_chase_camera(self, wheel_delta):
        self.chase_view_angle = float(np.clip(self.chase_view_angle * 1.10 ** (-wheel_delta / 120.), 28., 62.))
        self.view.camera.view_angle = self.chase_view_angle

    def pan_camera(self, position):
        offset = position - self.camera_anchor
        if float(np.max(np.abs(offset))) > 1e-6:
            camera = self.view.camera
            camera.position = np.asarray(camera.position) + offset
            camera.focal_point = np.asarray(camera.focal_point) + offset
            self.camera_anchor[:] = position

    def add_lights(self):
        # 三盏相机灯功率和为 1.35，转动相机时主体仍可辨认。
        for position, color, intensity in (((-.55, .9, 1.), '#e5f4fd', .70),
                                            ((.88, .28, .55), '#c2e1ed', .36),
                                            ((.32, -.65, -.42), '#e0f3f6', .29)):
            self.view.add_light(pv.Light(position=position, focal_point=(0., 0., 0.),
                                         color=color, intensity=intensity, light_type='camera light'))

    def add_floor(self):
        nx, ny = np.ceil((self.flight_xy + .65) * 10).astype(int)
        segments = [[(x / 10, -ny / 10, self.floor), (x / 10, ny / 10, self.floor)]
                    for x in range(-nx, nx + 1)]
        segments += [[(-nx / 10, y / 10, self.floor), (nx / 10, y / 10, self.floor)]
                     for y in range(-ny, ny + 1)]
        self.grid_actor = self.view.add_mesh(line_mesh(segments), color='#455b66', opacity=.35,
                                             lighting=False, reset_camera=False, render=False)
        shadows = []
        for dx, dy, opacity in ((.60, .245, .10), (.52, .202, .14), (.45, .158, .20)):
            disc = pv.Disc(center=(0., 0., 0.), inner=0., outer=1., c_res=96)
            disc.points *= (dx, dy, 1.)
            disc.points[:, 2] = self.floor + .0006 + len(shadows) * .0003
            shadows.append(self.view.add_mesh(disc, color='#080e15', opacity=opacity,
                                              lighting=False, reset_camera=False, render=False))
        return shadows

    def add_boundary_walls(self):
        actors = {}
        for axis in range(3):
            first, second = [i for i in range(3) if i != axis]
            for side, limits in enumerate((FLIGHT_MIN, FLIGHT_MAX)):
                points = np.tile(FLIGHT_MIN, (4, 1))
                points[:, axis] = limits[axis]
                points[[1, 2], first] = FLIGHT_MAX[first]
                points[[2, 3], second] = FLIGHT_MAX[second]
                face = WALL_FACES[2 * axis + side]
                actor = self.view.add_mesh(
                    pv.PolyData(points, [4, 0, 1, 2, 3]), color=THRUST_COLOR, opacity=.24,
                    show_edges=True, edge_color=THRUST_COLOR, edge_opacity=.85, line_width=2,
                    lighting=False, pickable=False, reset_camera=False, render=False, name=f'空气墙 {face}',
                )
                actor.UseBoundsOff()
                actor.SetVisibility(False)
                actors[face] = actor
        return actors

    def apply_motion(self, motion, dt):
        if motion.walls != self.visible_walls:
            for face, actor in self.wall_actors.items():
                actor.SetVisibility(face in motion.walls)
            self.visible_walls = motion.walls
        pitch, yaw, roll = motion.attitude
        if self.camera_mode == 'chase':
            self.update_chase_camera(motion.position, yaw, -math.expm1(-dt / .24))
        elif self.camera_mode == 'follow':
            blend = -math.expm1(-dt / .30)
            self.pan_camera(self.camera_anchor + (motion.position - self.camera_anchor) * blend)
        attitude = attitude_matrix(pitch, yaw, roll)
        hull_pose = transform(attitude, motion.position)
        if self.auv_model is None:
            self.hull.user_matrix = hull_pose
        else:
            self.auv_model.apply_pose(hull_pose, motion.angles)
        for i, local_mount in enumerate(self.rotor_mounts):
            mount = hull_pose @ local_mount
            if self.auv_model is None:
                self.rotors[i].user_matrix = mount @ transform(rotation((1, 0, 0), motion.angles[i]), (0, 0, 0))
            arrow = self.thrust_arrows[i]
            rpm = float(motion.rpm[i])
            arrow.SetVisibility(abs(rpm) >= 5.)
            if abs(rpm) >= 5.:
                # 复用同一网格，箭头沿桨轴改变正负和长度，独立于桨叶的视觉自转。
                sign = math.copysign(1., rpm)
                length = .04 + .14 * abs(rpm) / RPM_LIMIT
                glyph = np.diag((sign * length, sign, 1., 1.))
                glyph[0, 3] = -length - .025 if self.auv_model else sign * .052
                arrow.user_matrix = mount @ glyph
        for shadow in self.shadows:
            shadow.position = (*motion.position[:2], 0.)
            shadow.orientation = (0., 0., -yaw)

        if self.seabed_enabled:
            self.bubble_time += dt
            points = self.bubbles.points
            points[:, 2] = self.bubble_start + (
                self.bubble_base[:, 2] - self.bubble_start + self.bubble_time * self.bubble_speed) % self.bubble_range
            points[:, 0] = self.bubble_base[:, 0] + .013 * np.sin(self.bubble_time + 14 * self.bubble_base[:, 1])
            self.bubbles.GetPoints().Modified()

        flow_setting = (motion.current_speed, motion.current_heading)
        if flow_setting != self.flow_setting:
            self.flow_setting = flow_setting
            self.update_flow_arrows(*flow_setting)
        if motion.current_speed:
            self.flow_actor.position = (0., 0., motion.position[2] - HOME_POSITION[2])

    def update_flow_arrows(self, speed, heading):
        self.flow_actor.SetVisibility(speed > 0.)
        if speed <= 0.:
            return
        direction = current_velocity(1., heading)
        lateral = np.array((-direction[1], direction[0], 0.))
        length = .08 + .24 * speed / MAX_CURRENT_SPEED
        tips = self.flow_origins + length * direction
        shoulders = tips - .28 * length * direction
        points = self.flow_mesh.points.reshape(-1, 6, 3)
        points[:, 0] = self.flow_origins
        points[:, 1] = points[:, 2] = points[:, 4] = tips
        points[:, 3] = shoulders + .15 * length * lateral
        points[:, 5] = shoulders - .15 * length * lateral
        self.flow_mesh.GetPoints().Modified()


# ─── 指令通道 ────────────────────────────────────────────────────────
def crc8(data):
    register = 0
    for byte in data:
        register ^= byte
        for _ in range(8):
            register = ((register << 1) ^ (0x07 if register & 0x80 else 0)) & 0xFF
    return register


def command_frame(code, speed):
    body = f'CMD,{code},{speed}'
    return f'${body}*{crc8(body.encode("ascii")):02X}'


class LoopbackTransport(QObject):
    received = Signal(str)

    def __init__(self, parent=None):
        super().__init__(parent)
        self.pending = deque()

    def send(self, frame):
        # 从线上格式反解并重算 CRC，避免用 GUI 状态直接伪造成功回执。
        match = re.fullmatch(r'\$(CMD,([A-Z_+]+),([0-9]{1,3}))\*([0-9A-F]{2})', frame)
        if match:
            body, code, speed, checksum = match.groups()
            speeds = range(0, 101) if code == 'HOVER' else range(10, 101)
            valid_speed = int(speed) == 0 if code == 'STOP' else int(speed) in speeds
            axes = [ACTION_AXIS.get(action) for action in code.split('+')]
            valid_code = code in ('STOP', 'HOVER', 'CRUISE') or (None not in axes and len(set(axes)) == len(axes))
            valid = valid_code and valid_speed and crc8(body.encode('ascii')) == int(checksum, 16)
            reply = f'$ACK,{code},{"OK" if valid else "ERR"}'
        else:
            reply = '$ACK,UNKNOWN,ERR'
        # 连续按键可能让多个回执在同一帧到期，按发报顺序取出回执。
        self.pending.append(reply)
        QTimer.singleShot(45, self, lambda: self.received.emit(self.pending.popleft()))


# ─── 主窗口 ──────────────────────────────────────────────────────────
STYLE = '''
QWidget { background: #14232c; color: #dce8ee; font-size: 13px; }
QWidget#controls { background: #172832; border-right: 1px solid #2f424e; }
QWidget#controls QLabel, QWidget#controls QWidget#directionPad,
QWidget#controls QWidget#heavePad { background: transparent; }
QLabel#section { font-size: 14px; font-weight: 600; color: #eaf3f6; }
QLabel[muted="true"] { color: #a6b9c3; }
QLabel#speedValue { color: #9aeadc; font-size: 16px; font-weight: 600; }
QLabel#statusValue { color: #e7f1f3; }
QPushButton { background: #223742; border: 1px solid #3b525e; border-radius: 6px;
              padding: 0 8px; min-height: 36px; color: #e1edf0; }
QPushButton:hover { background: #2b4652; }
QPushButton:checked, QPushButton[driving="true"] { background: #194b48; border-color: #6ad3c0; color: #d4fff5; }
QPushButton:focus { border-color: #b1eefa; }
QPushButton[stop="true"] { color: #ffd6cb; }
QSlider { outline: none; }
QSlider::groove:horizontal { height: 6px; border-radius: 3px; background: #364e5a; }
QSlider::sub-page:horizontal { background: #6cc6b5; border-radius: 3px; }
QSlider::handle:horizontal { margin: -5px 0; width: 16px; height: 16px;
                            border-radius: 8px; background: #c1f3e8; }
QSlider:focus::handle:horizontal { border: 2px solid #ffffff; }
QPlainTextEdit { background: #10202a; border: 1px solid #344956; border-radius: 6px;
                 color: #cee0e7; padding: 6px; selection-background-color: #386a75; }
QFrame#line { color: #344853; }
QFrame#sceneStatus { background: #152630; border-top: 1px solid #354a55; }
QFrame#sceneStatus QLabel { background: transparent; }
QFrame#sceneStatus QLabel#thrustLegend { color: #ffc46b; }
QFrame#trackPanel, QFrame#currentBar { background: #152630; border-top: 1px solid #354a55; }
QFrame#trackPanel QLabel, QFrame#currentBar QLabel { background: transparent; }
QLabel#currentOverlay { background: #152630; color: white; border: 1px solid #4d6772;
                        border-radius: 6px; padding: 4px 8px; }
QFrame#sceneStatus QComboBox, QFrame#trackPanel QComboBox, QFrame#currentBar QAbstractSpinBox,
QComboBox#vehicleSelector {
                             background: #223742; border: 1px solid #3b525e;
                             border-radius: 6px; padding: 0 8px; min-height: 24px; }
QFrame#sceneStatus QComboBox:focus, QFrame#trackPanel QComboBox:focus, QComboBox#vehicleSelector:focus,
QFrame#currentBar QAbstractSpinBox:focus { border-color: #b1eefa; }
QPushButton#seabedToggle, QPushButton#homeButton, QFrame#trackPanel QPushButton {
    min-height: 22px; max-height: 24px; padding: 0 8px;
}
QPushButton#seabedToggle:disabled, QFrame#trackPanel QPushButton:disabled,
QFrame#trackPanel QComboBox:disabled, QFrame#currentBar QAbstractSpinBox:disabled {
    color: #92a6ae; border-color: #344956;
}
'''


def label(text='', name='', muted=False):
    widget = QLabel(text)
    widget.setObjectName(name)
    if muted:
        widget.setProperty('muted', True)
    return widget


class MiniMap(QWidget):
    def __init__(self, parent):
        super().__init__(parent)
        self.setFixedSize(180, 136)
        self.setAttribute(Qt.WidgetAttribute.WA_TransparentForMouseEvents)
        self.setAccessibleName('俯视小地图')
        self.area = QRectF(16, 32, 148, 148 * (FLIGHT_MAX[1] - FLIGHT_MIN[1]) / (FLIGHT_MAX[0] - FLIGHT_MIN[0]))
        self.pose = (*HOME_POSITION[:2], 0., ())

    def set_motion(self, motion):
        pose = (*motion.position[:2], motion.attitude[1], motion.walls)
        if pose != self.pose:
            self.pose = pose
            self.update()

    def map_point(self, x, y):
        return QPointF(
            self.area.left() + (x - FLIGHT_MIN[0]) / (FLIGHT_MAX[0] - FLIGHT_MIN[0]) * self.area.width(),
            self.area.bottom() - (y - FLIGHT_MIN[1]) / (FLIGHT_MAX[1] - FLIGHT_MIN[1]) * self.area.height(),
        )

    def paintEvent(self, event):
        with QPainter(self) as painter:
            painter.setRenderHint(QPainter.RenderHint.Antialiasing)
            painter.setPen(QColor('#4d6772'))
            painter.setBrush(QColor('#152630'))
            painter.drawRoundedRect(QRectF(self.rect()).adjusted(.5, .5, -.5, -.5), 6, 6)
            painter.setPen(QColor('#dce8ee'))
            painter.drawText(QPointF(12, 22), '小地图')
            painter.setPen(QColor('#758e9b'))
            painter.setBrush(QColor('#10202a'))
            painter.drawRect(self.area)

            x, y, yaw, walls = self.pose
            edges = ((self.area.topLeft(), self.area.bottomLeft()), (self.area.topRight(), self.area.bottomRight()),
                     (self.area.bottomLeft(), self.area.bottomRight()), (self.area.topLeft(), self.area.topRight()))
            painter.setPen(QPen(QColor(THRUST_COLOR), 2.))
            for face, edge in zip(WALL_FACES, edges):
                if face in walls:
                    painter.drawLine(*edge)
            origin = self.map_point(*HOME_POSITION[:2])
            painter.setPen(QColor('#a6b9c3'))
            painter.setBrush(Qt.BrushStyle.NoBrush)
            painter.drawEllipse(origin, 3., 3.)
            painter.drawText(QPointF(82, 22), '+X →  +Y ↑')

            painter.translate(self.map_point(x, y))
            painter.rotate(yaw)
            painter.setPen(QPen(QColor('#10202a'), 1.5))
            painter.setBrush(QColor('#9aeadc'))
            painter.drawPolygon(QPolygonF([QPointF(9, 0), QPointF(-5, -5), QPointF(-3, 0), QPointF(-5, 5)]))


class StationPanel(QWidget):
    def __init__(self, model_path=None, *, auv=False):
        super().__init__()
        self.auv = auv
        self.locale = QLocale('zh_CN')
        self.motion = AuvMotion() if auv else Motion()
        self.transport = LoopbackTransport(self)
        self.speed_debounce = QTimer(self, interval=250, singleShot=True)
        self.speed_debounce.timeout.connect(lambda: self.send_command(self.motion.code))
        self.buttons = {}
        self.held_inputs = {}
        self.track = []
        self.track_start = None
        self.track_dirty = False
        self.replay_sample = None
        self.play_origin = None

        layout = QHBoxLayout(self)
        layout.setContentsMargins(0, 0, 0, 0)
        layout.setSpacing(0)
        layout.addWidget(self.make_controls())

        auv_model = AuvModel(model_path or AUV_PATH) if auv else None
        if auv_model is None:
            hull, self.triangle_count = normalized_hull(model_path or STL_PATH)
        else:
            hull, self.triangle_count = None, auv_model.triangle_count
        right = QWidget()
        right_layout = QVBoxLayout(right)
        right_layout.setContentsMargins(0, 0, 0, 0)
        right_layout.setSpacing(0)
        self.scene = Scene(right, hull, auv_model)
        viewport = QWidget(right)
        layers = QGridLayout(viewport)
        layers.setContentsMargins(0, 0, 0, 0)
        layers.addWidget(self.scene.view, 0, 0)
        self.minimap = MiniMap(viewport)
        self.current_overlay = label(name='currentOverlay')
        self.current_overlay.setAttribute(Qt.WidgetAttribute.WA_TransparentForMouseEvents)
        inset = QHBoxLayout()
        inset.setContentsMargins(12, 12, 12, 12)
        inset.addWidget(self.current_overlay, 0, Qt.AlignmentFlag.AlignTop)
        inset.addStretch(1)
        inset.addWidget(self.minimap, 0, Qt.AlignmentFlag.AlignTop)
        layers.addLayout(inset, 0, 0)
        right_layout.addWidget(viewport, 1)
        right_layout.addWidget(self.make_current_bar())
        right_layout.addWidget(self.make_track_panel())
        right_layout.addWidget(self.make_scene_status())
        layout.addWidget(right, 1)

        self.transport.received.connect(lambda frame: self.log_frame('RX', frame))
        home = QShortcut(QKeySequence(Qt.Key.Key_Home), self)
        home.setAutoRepeat(False)
        home.activated.connect(self.reset_navigation)
        self.scene.apply_motion(self.motion, 0.)
        self.frame_timer = QTimer(self, interval=16, timerType=Qt.TimerType.PreciseTimer)
        self.frame_timer.timeout.connect(self.on_frame)
        self.last_time = self.sample_start = perf_counter()
        self.frame_count = 0
        self.fps = 0.
        self.set_track_time(0)
        self.update_track_controls()
        self.update_readouts()
        QApplication.instance().installEventFilter(self)

    def make_current_bar(self):
        bar = QFrame()
        bar.setObjectName('currentBar')
        row = QHBoxLayout(bar)
        row.setContentsMargins(16, 4, 16, 4)
        row.setSpacing(8)
        speed_label = label('水流速度', muted=True)
        self.current_speed_slider = QSlider(Qt.Orientation.Horizontal)
        self.current_speed_slider.setRange(0, round(MAX_CURRENT_SPEED * 100))
        self.current_speed_slider.setPageStep(5)
        self.current_speed_slider.setMinimumWidth(100)
        self.current_speed_slider.setFixedHeight(24)
        self.current_speed_slider.setAccessibleName('水流速度，每格 0.01 艇长每秒')
        self.current_speed_slider.setToolTip('拖动滑条调节水平水流。停桨后航行器仍会随水漂移')
        self.current_speed_value = label()
        self.show_current_speed(0.)
        speed_label.setBuddy(self.current_speed_slider)
        row.addWidget(speed_label)
        row.addWidget(self.current_speed_slider, 1)
        row.addWidget(self.current_speed_value)
        heading_label = label('流向', muted=True)
        self.current_heading = QSpinBox()
        self.current_heading.setRange(0, 359)
        self.current_heading.setWrapping(True)
        self.current_heading.setSuffix('°')
        self.current_heading.setAccessibleName('水流方向，度')
        self.current_heading.setToolTip('沿场景 +X 为 0°，沿 +Y 为 90°，与艇首朝向无关')
        heading_label.setBuddy(self.current_heading)
        row.addWidget(heading_label)
        row.addWidget(self.current_heading)
        row.addWidget(label('0° 沿 +X，90° 沿 +Y', muted=True))
        self.current_heading.setKeyboardTracking(False)
        for field in (self.current_speed_slider, self.current_heading):
            field.valueChanged.connect(self.set_current)
        return bar

    def make_controls(self):
        panel = QWidget()
        panel.setObjectName('controls')
        panel.setFixedWidth(330)
        contents = QVBoxLayout(panel)
        contents.setContentsMargins(20, 16, 20, 12)
        contents.setSpacing(6)
        vehicle_row = QHBoxLayout()
        vehicle_label = label('航行器', 'section')
        self.vehicle_selector = QComboBox()
        self.vehicle_selector.setObjectName('vehicleSelector')
        self.vehicle_selector.setAccessibleName('选择航行器')
        self.vehicle_selector.addItems(VEHICLE_NAMES)
        self.vehicle_selector.setCurrentIndex(int(self.auv))
        vehicle_label.setBuddy(self.vehicle_selector)
        vehicle_row.addWidget(vehicle_label)
        vehicle_row.addWidget(self.vehicle_selector, 1)
        contents.addLayout(vehicle_row)
        contents.addWidget(label('单桨与十字尾舵 · 仿真' if self.auv else '虚拟回环 · 指令与姿态演示', muted=True))
        contents.addSpacing(5)
        contents.addWidget(label('推进与转向' if self.auv else '前后与转向', 'section'))

        pad = QWidget()
        pad.setObjectName('directionPad')
        pad.setSizePolicy(QSizePolicy.Policy.Preferred, QSizePolicy.Policy.Fixed)
        grid = QGridLayout(pad)
        grid.setContentsMargins(0, 0, 0, 0)
        grid.setSpacing(8)
        if self.auv:
            directions = (('FWD', 'STOP', 'BWD'), ('TURN_L', None, 'TURN_R'))
        else:
            directions = ((None, 'FWD', None), ('TURN_L', 'STOP', 'TURN_R'), (None, 'BWD', None))
        for row, codes in enumerate(directions):
            for column, code in enumerate(codes):
                if code is not None:
                    grid.addWidget(self.make_motion_button(code), row, column)
        self.hover_button = QPushButton('巡航' if self.auv else '悬停')
        self.hover_button.setObjectName('hoverButton')
        self.hover_button.setCheckable(True)
        self.hover_button.setToolTip('按设定油门航行并跟踪航向和深度。手动操控或按 Esc 退出' if self.auv else
                                    '自动调整至静止并悬停。再次点击、手动操控或按 Esc 可退出')
        self.hover_button.clicked.connect(self.toggle_hover)
        mode_cell = (1, 1) if self.auv else (2, 2)
        grid.addWidget(self.hover_button, *mode_cell)
        for column in range(3):
            grid.setColumnStretch(column, 1)
        contents.addWidget(pad)

        contents.addSpacing(4)
        contents.addWidget(label('升降', 'section'))
        heave_pad = QWidget()
        heave_pad.setObjectName('heavePad')
        heave_row = QHBoxLayout(heave_pad)
        heave_row.setContentsMargins(0, 0, 0, 0)
        heave_row.setSpacing(8)
        for code in ('UP', 'DOWN'):
            heave_row.addWidget(self.make_motion_button(code), 1)
        contents.addWidget(heave_pad)
        contents.addSpacing(6)

        speed_row = QHBoxLayout()
        speed_row.addWidget(label('主桨油门' if self.auv else '指令速度', 'section'))
        self.speed_value = label(f'{self.motion.speed}%', 'speedValue')
        speed_row.addWidget(self.speed_value, 0, Qt.AlignmentFlag.AlignRight)
        contents.addLayout(speed_row)
        self.speed_slider = QSlider(Qt.Orientation.Horizontal)
        self.speed_slider.setRange(10, 100)
        self.speed_slider.setValue(self.motion.speed)
        self.speed_slider.setFixedHeight(24)
        self.speed_slider.setAccessibleName('主桨油门，百分比' if self.auv else '指令速度，百分比')
        self.speed_slider.valueChanged.connect(self.set_speed)
        contents.addWidget(self.speed_slider)
        if self.auv:
            self.speed_slider.setToolTip('主桨油门范围 10%–100%')
            contents.addLayout(self.make_cruise_targets())
        else:
            endpoints = QHBoxLayout()
            endpoints.addWidget(label('10%', muted=True))
            endpoints.addWidget(label('100%', muted=True), 0, Qt.AlignmentFlag.AlignRight)
            contents.addLayout(endpoints)

        line = QFrame()
        line.setObjectName('line')
        line.setFrameShape(QFrame.Shape.HLine)
        contents.addWidget(line)
        self.state_heading = label('实时状态', 'section')
        contents.addWidget(self.state_heading)
        table = QGridLayout()
        table.setVerticalSpacing(4)
        table.setColumnStretch(1, 1)
        self.status = {}
        outputs = ('主桨转速', '方向舵 / 升降舵', '航向 / 相对深度') if self.auv else (
            '首桨 · 左 / 右', '中桨 · 左 / 右', '尾桨 · 左 / 右')
        for row, name in enumerate(('当前动作', '位置 X / Y / Z', '航行边界', *outputs,
                                    '俯仰 / 偏航 / 横滚', '渲染帧率')):
            table.addWidget(label(name, muted=True), row, 0)
            value = label(name='statusValue')
            table.addWidget(value, row, 1, Qt.AlignmentFlag.AlignRight)
            self.status[name] = value
        contents.addLayout(table)
        contents.addSpacing(7)

        contents.addWidget(label('指令日志', 'section'))
        self.log = QPlainTextEdit()
        self.log.setReadOnly(True)
        self.log.setAccessibleName('指令收发日志')
        self.log.setPlaceholderText('操作后显示发送报文与回执')
        self.log.setMaximumBlockCount(600)
        self.log.setLineWrapMode(QPlainTextEdit.LineWrapMode.NoWrap)
        self.log.setFont(QFont('Consolas', 9))
        self.log.setMinimumHeight(48)
        contents.addWidget(self.log, 1)
        footer = QHBoxLayout()
        footer.addWidget(label('S 停桨滑行 · Esc 停机' if self.auv else '松开停止对应动作 · Esc 停机', muted=True))
        footer.addStretch(1)
        self.home_button = QPushButton('回起点')
        self.home_button.setObjectName('homeButton')
        self.home_button.setToolTip('回起点（Home）')
        self.home_button.clicked.connect(self.reset_navigation)
        footer.addWidget(self.home_button)
        contents.addLayout(footer)
        return panel

    def make_cruise_targets(self):
        row = QGridLayout()
        self.target_heading = QSpinBox()
        self.target_heading.setRange(0, 359)
        self.target_heading.setWrapping(True)
        self.target_heading.setSuffix('°')
        self.target_depth = QDoubleSpinBox()
        self.target_depth.setRange((HOME_POSITION[2] - FLIGHT_MAX[2]) * AUV_LENGTH,
                                   (HOME_POSITION[2] - FLIGHT_MIN[2]) * AUV_LENGTH)
        self.target_depth.setDecimals(2)
        self.target_depth.setSingleStep(.05)
        self.target_depth.setSuffix(' m')
        self.target_depth.setToolTip('以起点为零，向下为正')
        for column, (name, field, attribute) in enumerate((
                ('目标航向', self.target_heading, 'target_heading'),
                ('目标深度', self.target_depth, 'target_depth'))):
            title = label(name, muted=True)
            title.setBuddy(field)
            field.setAccessibleName(name)
            field.valueChanged.connect(lambda value, key=attribute: setattr(self.motion, key, value))
            row.addWidget(title, 0, column)
            row.addWidget(field, 1, column)
        return row

    def make_motion_button(self, code):
        name, key, *_ = COMMANDS[code]
        coast = self.auv and code == 'BWD'
        if coast:
            name = '停桨'
        keys = f'{key} / {EXTRA_KEYS[code][1]}' if code in EXTRA_KEYS else key
        button = QPushButton(f'{name}  {keys}')
        button.setAccessibleName(f'{name}（快捷键 {keys}）')
        immediate = coast or code == 'STOP'
        button.setToolTip(f'{name}（{keys}）' if immediate else f'按住{name}（{keys}），松开停止')
        button.setProperty('stop', immediate)
        if immediate:
            button.pressed.connect(self.stop_controls)
        else:
            button.pressed.connect(lambda: self.press_control(('mouse', code), code))
            button.released.connect(lambda: self.release_control(('mouse', code)))
        self.buttons[code] = button
        return button

    def make_track_panel(self):
        panel = QFrame()
        panel.setObjectName('trackPanel')
        layout = QVBoxLayout(panel)
        layout.setContentsMargins(16, 8, 16, 8)
        layout.setSpacing(4)
        actions = QHBoxLayout()
        actions.setSpacing(8)
        self.track_record = QPushButton('开始记录')
        self.track_record.setCheckable(True)
        self.track_play = QPushButton('回放')
        self.track_live = QPushButton('返回实时')
        self.track_open = QPushButton('打开 CSV')
        self.track_export = QPushButton('导出 CSV')
        for button, action in ((self.track_record, self.toggle_recording), (self.track_play, self.toggle_playback),
                               (self.track_live, self.stop_playback), (self.track_open, self.open_track),
                               (self.track_export, self.export_track)):
            button.clicked.connect(action)
            actions.addWidget(button)
        actions.addStretch(1)
        layout.addLayout(actions)

        timeline = QHBoxLayout()
        timeline.setSpacing(12)
        self.track_time = label(muted=True)
        self.track_time.setAccessibleName('当前时间和记录总时长')
        timeline.addWidget(self.track_time)
        self.track_slider = QSlider(Qt.Orientation.Horizontal)
        self.track_slider.setAccessibleName('航迹回放时间轴')
        self.track_slider.setRange(0, 0)
        self.track_slider.setSingleStep(100)
        self.track_slider.setPageStep(1000)
        self.track_slider.valueChanged.connect(self.seek_track)
        timeline.addWidget(self.track_slider, 1)
        self.track_events = QComboBox()
        self.track_events.setAccessibleName('跳转到航迹事件')
        self.track_events.activated.connect(self.jump_to_track_event)
        timeline.addWidget(self.track_events)
        layout.addLayout(timeline)
        self.track_events.addItem('无航迹事件')
        return panel

    @property
    def display_motion(self):
        return self.replay_sample or self.motion

    @staticmethod
    def track_time_text(ms):
        minutes, remainder = divmod(ms, 60_000)
        return f'{minutes:02}:{remainder // 1000:02}.{remainder // 100 % 10}'

    def set_track_time(self, ms):
        end = self.track[-1].ms if self.track else 0
        with QSignalBlocker(self.track_slider):
            self.track_slider.setMaximum(end)
            self.track_slider.setValue(ms)
        self.track_time.setText(f'{self.track_time_text(ms)} / {self.track_time_text(end)}')

    def update_track_controls(self):
        recording = self.track_start is not None
        reviewing = self.replay_sample is not None
        self.track_record.setChecked(recording)
        self.track_record.setText('结束记录' if recording else '开始记录')
        self.track_record.setEnabled(not reviewing)
        self.track_play.setText('暂停回放' if self.play_origin is not None else '回放')
        self.track_play.setEnabled(len(self.track) > 1 and not recording)
        self.track_live.setEnabled(reviewing)
        self.track_open.setEnabled(not recording and not reviewing)
        self.track_export.setEnabled(bool(self.track) and not recording)
        self.track_slider.setEnabled(len(self.track) > 1 and not recording)
        self.track_events.setEnabled(self.track_events.count() > 1 and not recording)
        for button in (*self.buttons.values(), self.home_button, self.hover_button,
                       self.current_speed_slider, self.current_heading):
            button.setEnabled(not reviewing)
        if self.auv:
            self.target_heading.setEnabled(not reviewing)
            self.target_depth.setEnabled(not reviewing)
        self.state_heading.setText('回放状态' if reviewing else '实时状态')

    def replace_track(self, samples):
        self.track = samples
        self.track_dirty = False
        self.scene.clear_track()
        self.track_events.clear()
        self.track_events.addItem('无航迹事件')
        for sample in samples:
            self.add_track_visual(sample)
        self.set_track_time(0)
        self.update_track_controls()

    def add_track_visual(self, sample):
        self.scene.add_track_sample(sample)
        if sample.event:
            self.track_events.setItemText(0, '航迹事件')
            title = '回起点' if sample.event == 'HOME' else sample.boundary
            self.track_events.addItem(f'{self.track_time_text(sample.ms)}  {title}', sample.ms)

    def capture_track_sample(self, now, force=False, event=''):
        if self.track_start is None:
            return
        motion = self.motion
        previous = self.track[-1] if self.track else None
        boundary = motion.active_boundary
        ms = max(0, int((now - self.track_start) * 1000))
        if previous:
            changed_boundary = previous.boundary != boundary
            if not force and not changed_boundary and previous.walls == motion.walls and ms - previous.ms < 100:
                return
            ms = max(ms, previous.ms + 1)
        else:
            changed_boundary = bool(boundary)
        if changed_boundary and boundary and not event:
            event = 'BOUNDARY'
        sample = TrackSample(ms, motion.code, motion.speed, boundary, event, motion.position.copy(),
                             np.asarray(motion.attitude), motion.velocity.copy(), motion.rpm.copy(), motion.angles.copy(),
                             motion.current_speed, motion.current_heading, motion.walls,
                             motion.water_speed if self.auv else None)
        self.track.append(sample)
        self.track_dirty = True
        self.add_track_visual(sample)
        self.set_track_time(ms)

    def toggle_recording(self):
        now = perf_counter()
        if self.track_start is not None:
            self.capture_track_sample(now, force=True)
            self.track_start = None
        elif self.confirm_track_replacement():
            self.replace_track([])
            self.track_start = perf_counter()
            self.capture_track_sample(self.track_start, force=True)
        self.update_track_controls()
        self.scene.view.setFocus()

    def seek_track(self, ms):
        if not self.track or self.track_start is not None:
            return
        self.play_origin = None
        self.show_track_sample(ms)
        self.scene.recenter_chase(self.display_motion)
        self.update_track_controls()
        self.update_readouts()

    def jump_to_track_event(self, index):
        ms = self.track_events.itemData(index)
        if ms is not None:
            self.seek_track(ms)

    def show_track_sample(self, ms):
        if self.replay_sample is None:
            self.stop_controls()
        self.set_track_time(ms)
        index = max(0, bisect_right(self.track, ms, key=lambda sample: sample.ms) - 1)
        current = self.track[index]
        if index + 1 < len(self.track) and current.ms < ms and self.track[index + 1].event != 'HOME':
            current = current.interpolate(self.track[index + 1], ms)
        self.replay_sample = current
        self.show_current_settings(current)

    def toggle_playback(self):
        if self.play_origin is not None:
            self.play_origin = None
        else:
            ms = self.track_slider.value()
            if self.replay_sample is None or ms >= self.track[-1].ms:
                ms = 0
            self.show_track_sample(ms)
            self.scene.recenter_chase(self.display_motion)
            self.play_origin = perf_counter() - ms / 1000.
        self.update_track_controls()
        self.update_readouts()

    def stop_playback(self):
        self.replay_sample = None
        self.play_origin = None
        self.scene.recenter_chase(self.motion)
        self.show_current_settings(self.motion)
        self.set_track_time(0)
        self.update_track_controls()
        self.update_readouts()
        self.scene.view.setFocus()

    def confirm_track_replacement(self):
        if not self.track_dirty:
            return True
        buttons = QMessageBox.StandardButton
        choice = QMessageBox.question(self.window(), '保存航迹',
                                      f'{VEHICLE_NAMES[self.auv]}的航迹尚未导出。要先保存吗？',
                                      buttons.Save | buttons.Discard | buttons.Cancel, buttons.Save)
        return choice == buttons.Discard or (choice == buttons.Save and self.export_track())

    def open_track(self):
        filename, _ = QFileDialog.getOpenFileName(self, '打开航迹', '', '航迹 CSV (*.csv)')
        if not filename:
            return
        try:
            samples = read_track_csv(Path(filename), auv=self.auv)
        except (OSError, ValueError, csv.Error) as error:
            QMessageBox.warning(self, '无法打开航迹', str(error))
            return
        if self.confirm_track_replacement():
            self.replace_track(samples)

    def export_track(self):
        vehicle = '回转体AUV' if self.auv else '小海龙'
        name = f'{vehicle}航迹_{datetime.now():%Y%m%d_%H%M%S}.csv'
        parent = self.window()
        filename, _ = QFileDialog.getSaveFileName(parent, '导出航迹', name, '航迹 CSV (*.csv)')
        if not filename:
            return False
        destination = Path(filename)
        if not destination.suffix:
            destination = destination.with_suffix('.csv')
        if destination.exists() and QMessageBox.question(parent, '覆盖航迹', f'要替换 {destination.name} 吗？',
                                                            defaultButton=QMessageBox.StandardButton.No) != QMessageBox.StandardButton.Yes:
                return False
        temporary = None
        try:
            with NamedTemporaryFile('w', dir=destination.parent, encoding='utf-8-sig', newline='', delete=False) as file:
                temporary = Path(file.name)
                writer = csv.writer(file)
                writer.writerow(AUV_TRACK_COLUMNS if self.auv else TRACK_COLUMNS)
                writer.writerows(sample.row() for sample in self.track)
            temporary.replace(destination)
        except (OSError, csv.Error) as error:
            QMessageBox.warning(parent, '无法导出航迹', str(error))
            return False
        finally:
            if temporary:
                with suppress(OSError):
                    temporary.unlink(missing_ok=True)
        self.track_dirty = False
        return True

    def make_scene_status(self):
        bar = QFrame()
        bar.setObjectName('sceneStatus')
        bar.setFixedHeight(34)
        row = QHBoxLayout(bar)
        row.setContentsMargins(16, 0, 16, 0)
        row.setSpacing(10)
        self.scene_command = label()
        self.scene_speed = label(muted=True)
        row.addWidget(self.scene_command)
        row.addWidget(self.scene_speed)
        legend = label('→ 仿真推力', 'thrustLegend')
        legend.setToolTip('箭头沿尾桨轴线，长度随仿真转速变化' if self.auv else
                          '箭头沿每个导管的轴线指向艇体受力方向，长度随仿真转速变化')
        row.addWidget(legend)
        row.addStretch(1)
        self.camera_selector = QComboBox()
        self.camera_selector.setAccessibleName('相机视角')
        self.camera_selector.setToolTip('选择位置跟随、艇尾第三人称或固定全景')
        for title, camera_mode in (('位置跟随', 'follow'), ('第三人称', 'chase'), ('固定全景', 'fixed')):
            self.camera_selector.addItem(title, camera_mode)
        self.camera_selector.currentIndexChanged.connect(
            lambda index: self.scene.set_camera_mode(self.camera_selector.itemData(index), self.display_motion)
        )
        row.addWidget(self.camera_selector)
        mode = QPushButton('海底')
        mode.setObjectName('seabedToggle')
        mode.setAccessibleName('切换海底场景与网格')
        mode.setToolTip(self.scene.seabed_error or '切换海底场景与网格')
        mode.setCheckable(True)
        mode.setEnabled(self.scene.seabed is not None)
        mode.setChecked(self.scene.seabed_enabled)
        mode.toggled.connect(self.scene.set_seabed_visible)
        row.addWidget(mode)
        row.addWidget(label(f'{self.locale.toString(self.triangle_count)} 个三角面', muted=True))
        return bar

    def reset_navigation(self):
        if self.replay_sample is not None:
            return
        self.stop_controls()
        self.motion.reset_navigation()
        self.scene.recenter_chase(self.motion)
        self.capture_track_sample(perf_counter(), force=True, event='HOME')
        self.update_readouts()

    def press_control(self, source, code):
        if self.replay_sample is None and source not in self.held_inputs:
            if self.auv and code == 'BWD':
                self.stop_controls()
                return
            self.held_inputs[source] = code
            self.apply_held_controls()

    def release_control(self, source):
        if source in self.held_inputs:
            del self.held_inputs[source]
            self.apply_held_controls()

    def apply_held_controls(self):
        active = {ACTION_AXIS[code]: code for code in self.held_inputs.values()}
        combined = '+'.join(active[axis] for axis in sorted(active))
        self.apply_command(combined or 'STOP')

    def stop_controls(self):
        self.held_inputs.clear()
        self.apply_command('STOP')

    def toggle_hover(self, enabled):
        self.held_inputs.clear()
        mode = 'CRUISE' if self.auv else 'HOVER'
        self.apply_command(mode if enabled else 'STOP')

    def apply_command(self, code):
        if code == self.motion.code:
            return
        self.speed_debounce.stop()
        previous = set(self.motion.actions)
        self.motion.set_command(code)
        self.capture_track_sample(perf_counter(), force=True)
        current = set(self.motion.actions)
        for action in previous ^ current:
            button = self.buttons[action]
            button.setProperty('driving', action in current)
            button.style().unpolish(button)
            button.style().polish(button)
            button.update()
        self.update_readouts()
        self.send_command(code)

    def eventFilter(self, watched, event):
        if not self.isVisible():
            return super().eventFilter(watched, event)
        kind = event.type()
        if watched is self.scene.view and self.scene.camera_mode == 'chase':
            if kind == QEvent.Type.Wheel:
                self.scene.zoom_chase_camera(event.angleDelta().y())
                return True
            if kind == QEvent.Type.MouseMove:
                if self.scene.chase_drag is not None and event.buttons() & Qt.MouseButton.LeftButton:
                    position = event.position()
                    self.scene.orbit_chase_camera(position - self.scene.chase_drag)
                    self.scene.chase_drag = position
                else:
                    self.scene.chase_drag = None
                return True
            if kind in (QEvent.Type.MouseButtonPress, QEvent.Type.MouseButtonRelease, QEvent.Type.MouseButtonDblClick):
                if event.button() == Qt.MouseButton.LeftButton:
                    self.scene.chase_drag = None if kind == QEvent.Type.MouseButtonRelease else event.position()
                return True
        host = self.window()
        if (watched is host and kind == QEvent.Type.WindowDeactivate
                and self.motion.code not in ('HOVER', 'CRUISE')):
            self.stop_controls()
        if kind not in (QEvent.Type.ShortcutOverride, QEvent.Type.KeyPress, QEvent.Type.KeyRelease):
            return super().eventFilter(watched, event)
        if not isinstance(watched, QWidget) or (watched not in (host, self) and not self.isAncestorOf(watched)):
            return super().eventFilter(watched, event)

        key = event.key()
        source = ('key', key, event.nativeScanCode() if key == Qt.Key.Key_Shift else 0)
        modifiers = Qt.KeyboardModifier.ControlModifier | Qt.KeyboardModifier.AltModifier | Qt.KeyboardModifier.MetaModifier
        if event.modifiers() & modifiers and source not in self.held_inputs:
            return super().eventFilter(watched, event)
        if key not in MOTION_KEYS and key != Qt.Key.Key_Escape:
            # 旧键不再作为指令，也不让三维视图的默认 Q 键关闭窗口。
            if watched is self.scene.view and key in (Qt.Key.Key_Q, Qt.Key.Key_E):
                event.accept()
                return True
            return super().eventFilter(watched, event)

        event.accept()
        if kind == QEvent.Type.ShortcutOverride or event.isAutoRepeat():
            return True
        if kind == QEvent.Type.KeyRelease:
            self.release_control(source)
        elif key == Qt.Key.Key_Escape:
            self.stop_controls()
        else:
            self.press_control(source, MOTION_KEYS[key])
        return True

    def set_speed(self, speed):
        self.motion.speed = speed
        self.speed_value.setText(f'{speed}%')
        if self.motion.code not in ('STOP', 'HOVER'):
            self.speed_debounce.start()

    def set_current(self):
        self.motion.set_current(self.current_speed_slider.value() / 100., self.current_heading.value())
        self.show_current_speed(self.motion.current_speed)
        self.capture_track_sample(perf_counter(), force=True)
        if self.motion.code == 'HOVER':
            self.update_readouts()
            self.speed_debounce.start()

    def show_current_speed(self, speed):
        value = f'{self.locale.toString(speed, "f", 2)} 艇长/s'
        self.current_speed_value.setText(value)
        self.current_overlay.setText(f'水流 {value}')
        self.current_overlay.setVisible(speed > 0.)

    def show_current_settings(self, motion):
        for field, value in ((self.current_speed_slider, round(motion.current_speed * 100)),
                             (self.current_heading, motion.current_heading)):
            if field.value() != value:
                with QSignalBlocker(field):
                    field.setValue(value)
        self.show_current_speed(motion.current_speed)

    def send_command(self, code):
        """唯一的发送入口。HOVER 帧用于本地仿真回环。"""
        if code == 'HOVER':
            speed = round(100. * hover_thrust(self.motion.current_speed))
        else:
            speed = 0 if code == 'STOP' else self.motion.speed
        frame = command_frame(code, speed)
        self.log_frame('TX', frame)
        self.transport.send(frame)

    def log_frame(self, direction, frame):
        self.log.appendPlainText(f'{direction}  {frame}')
        self.log.moveCursor(QTextCursor.MoveOperation.End)

    def update_attitude(self, pitch, yaw, roll):
        """叠加外部姿态，单位为度。必须在 GUI 线程调用，跨线程用 Qt 信号转发。"""
        adjustment = np.asarray((pitch, yaw, roll), dtype=float)
        if not np.isfinite(adjustment).all():
            raise ValueError('姿态角必须是有限数值。')
        self.motion.external_attitude[:] = adjustment

    def update_readouts(self):
        motion = self.display_motion
        hovering = motion.code == 'HOVER'
        cruising = motion.code == 'CRUISE'
        water_speed = motion.water_speed if self.auv else 0.
        if hovering:
            if self.replay_sample is None:
                adjusting = not self.motion.hover_settled
            else:
                target_rpm = RPM_LIMIT * hover_thrust(motion.current_speed)
                adjusting = motion.effective_speed >= .001 or np.max(np.abs(motion.rpm - target_rpm)) >= 2.
            display = '悬停调整中' if adjusting else '悬停'
        elif cruising:
            display = '巡航 · 舵效不足' if water_speed < AuvMotion.steerage_speed else '巡航 · 定向定深'
        elif motion.code == 'STOP':
            display = '停桨滑行' if self.auv and water_speed > .01 else '待机'
        else:
            display = ' + '.join(COMMANDS[action][0] for action in motion.code.split('+'))
        self.hover_button.setChecked(hovering or cruising)
        self.speed_slider.setEnabled(self.replay_sample is None and not hovering)
        with QSignalBlocker(self.speed_slider):
            self.speed_slider.setValue(motion.speed)
        self.speed_value.setText(f'{motion.speed}%')
        if hovering:
            auto_percent = self.locale.toString(round(100. * abs(float(motion.rpm.mean())) / RPM_LIMIT))
            self.status['当前动作'].setText(f'{display} · 推力 {auto_percent}%')
        else:
            self.status['当前动作'].setText(display)
        offset = motion.position - HOME_POSITION
        self.status['位置 X / Y / Z'].setText(' / '.join(
            self.locale.toString(0. if abs(value) < .005 else value, 'f', 2) for value in offset))
        self.status['航行边界'].setText(motion.boundary or '—')
        if self.auv:
            self.status['主桨转速'].setText(f'{self.locale.toString(round(motion.rpm[0]))} rpm')
            self.status['方向舵 / 升降舵'].setText(' / '.join(
                f'{self.locale.toString(angle, "f", 1)}°' for angle in motion.angles[1:]))
            depth = (HOME_POSITION[2] - motion.position[2]) * AUV_LENGTH
            depth = 0. if abs(depth) < .005 else depth
            heading = round(motion.attitude[1]) % 360
            self.status['航向 / 相对深度'].setText(f'{heading}° / {self.locale.toString(depth, "f", 2)} m')
        else:
            for station, right, left in zip(('尾', '中', '首'), motion.rpm[0::2], motion.rpm[1::2]):
                values = []
                for rpm in (left, right):
                    sign = '+' if rpm >= .5 else '−' if rpm <= -.5 else ''
                    values.append(f'{sign}{self.locale.toString(round(abs(rpm)))}')
                self.status[f'{station}桨 · 左 / 右'].setText(f'{values[0]} / {values[1]} rpm')
        self.status['俯仰 / 偏航 / 横滚'].setText(' / '.join(
            f'{self.locale.toString(0. if abs(value) < .05 else value, "f", 1)}°'
            for value in motion.attitude))
        self.status['渲染帧率'].setText(f'{self.locale.toString(self.fps, "f", 1)} fps' if self.fps else '—')
        self.scene_command.setText(f'回放 · {display}' if self.replay_sample is not None else display)
        if self.auv:
            self.scene_speed.setText(f'对水航速 {self.locale.toString(water_speed * AUV_LENGTH, "f", 2)} m/s')
        else:
            self.scene_speed.setText(f'航速 {self.locale.toString(motion.effective_speed, "f", 2)} 艇长/s')

    def showEvent(self, event):
        super().showEvent(event)
        self.last_time = self.sample_start = perf_counter()
        self.frame_count = 0
        self.frame_timer.start()

    def hideEvent(self, event):
        self.frame_timer.stop()
        self.stop_controls()
        super().hideEvent(event)

    def on_frame(self):
        now = perf_counter()
        dt = min(now - self.last_time, .10)
        self.last_time = now
        if self.play_origin is not None:
            end = self.track[-1].ms
            ms = min(end, int((now - self.play_origin) * 1000.))
            self.show_track_sample(ms)
            if ms == end:
                self.play_origin = None
                self.update_track_controls()
                self.update_readouts()
        elif self.replay_sample is None:
            self.motion.advance(dt)
            self.capture_track_sample(now)
        motion = self.display_motion
        walls_changed = motion.walls != self.scene.visible_walls
        self.scene.fit_viewport()
        self.scene.apply_motion(motion, dt)
        self.minimap.set_motion(motion)
        self.scene.view.render()
        self.frame_count += 1
        end = perf_counter()
        elapsed = end - self.sample_start
        if elapsed >= .40:
            self.fps = self.frame_count / elapsed
            self.frame_count = 0
            self.sample_start = end
        if walls_changed or elapsed >= .40:
            self.update_readouts()

    def pause_station(self):
        self.stop_controls()
        if self.track_start is not None:
            self.capture_track_sample(perf_counter(), force=True)
            self.track_start = None
        self.play_origin = None
        self.update_track_controls()

    def shutdown(self):
        QApplication.instance().removeEventFilter(self)
        self.frame_timer.stop()
        self.speed_debounce.stop()
        self.scene.view.close()


class MainWindow(QMainWindow):
    def __init__(self, model_path=None, *, auv=False):
        super().__init__()
        self.setWindowTitle(WINDOW_TITLE)
        self.resize(1200, 800)
        self.setMinimumSize(920, 690)
        self.setStyleSheet(STYLE)
        self.model_paths = {auv: model_path}
        self.stations = {}
        self.stack = QStackedWidget()
        self.setCentralWidget(self.stack)
        self.stack.setCurrentWidget(self.station_for(auv))

    @property
    def station(self):
        return self.stack.currentWidget()

    def station_for(self, auv):
        if auv not in self.stations:
            station = StationPanel(self.model_paths.get(auv), auv=auv)
            self.stack.addWidget(station)
            self.stations[auv] = station
            station.vehicle_selector.currentIndexChanged.connect(self.switch_vehicle)
        return self.stations[auv]

    def switch_vehicle(self, index):
        current = self.station
        auv = bool(index)
        if current.auv == auv:
            return
        with QSignalBlocker(current.vehicle_selector):
            current.vehicle_selector.setCurrentIndex(int(current.auv))
        try:
            destination = self.station_for(auv)
        except (OSError, ValueError) as error:
            QMessageBox.warning(self, '无法切换航行器', str(error))
            return
        current.pause_station()
        self.stack.setCurrentWidget(destination)
        destination.vehicle_selector.setFocus()

    def closeEvent(self, event):
        self.station.pause_station()
        for station in self.stations.values():
            if not station.confirm_track_replacement():
                event.ignore()
                return
        for station in self.stations.values():
            station.shutdown()
        super().closeEvent(event)


# ─── 启动入口 ────────────────────────────────────────────────────────
def main():
    parser = argparse.ArgumentParser(description=WINDOW_TITLE)
    parser.add_argument('--stl', type=Path, metavar='模型路径', help='指定小海龙 STL 文件')
    parser.add_argument('--vehicle', choices=('xiaohailong', 'auv'), default='xiaohailong', help='选择仿真艇型')
    argument = parser.parse_args()
    auv = argument.vehicle == 'auv'
    if auv and argument.stl is not None:
        parser.error('--stl 适用于小海龙模式')
    model_path = AUV_PATH if auv else argument.stl or STL_PATH
    app = QApplication([sys.argv[0]])
    app.setFont(QFont('Microsoft YaHei UI', 10))
    try:
        window = MainWindow(model_path, auv=auv)
    except (OSError, ValueError) as error:
        QMessageBox.critical(None, WINDOW_TITLE, f'无法载入模型。\n\n{model_path}\n\n{error}')
        return 1
    window.show()
    return app.exec()


if __name__ == '__main__':
    sys.exit(main())


# ─── 附录  串口替换示例 ──────────────────────────────────────────────
# 真机版可另装 pyserial，然后提供同名 send 和 received 信号的串口通道。
# class SerialTransport(QObject):
#     received = Signal(str)
#
#     def __init__(self, port, baudrate, parent=None):
#         super().__init__(parent)
#         import serial
#         self.link = serial.Serial(port, baudrate, timeout=.05, write_timeout=.25)
#
#     def send(self, frame):
#         self.link.write((frame + '\r\n').encode('ascii'))
#
# 端口、波特率、行结束符与超时以实机协议为准。在线程中收发，收到一整行后通过
# received 信号转给 GUI。真机应将读回的舷侧转速作为桨速数据来源，并在退出时关闭串口。
