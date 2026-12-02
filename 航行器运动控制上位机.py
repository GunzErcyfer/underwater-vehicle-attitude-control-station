# -*- coding: utf-8 -*-
"""小海龙运动控制上位机。

一键启动：双击同目录的「一键启动上位机.cmd」，缺少依赖时会安装到项目目录。
运行程序：python 航行器运动控制上位机.py
指定模型：python 航行器运动控制上位机.py --stl "D:\\模型\\小海龙.stl"
使用方法：按住 W/S 前后，A/D 转向，R 或空格上浮，F 或 Shift 下潜。
          各轴可同时操控，松开停止对应动作。Esc 停机，Home 回起点。
          调节速度条后等待读数与回执。3D 视图可拖动旋转、滚轮缩放。
场景坐标：+X 指向船头，+Y 指向左舷，+Z 向上。正俯仰抬头，正偏航右偏，正横滚右舷下沉。
"""

import argparse
from collections import deque
from importlib import invalidate_caches
from importlib.util import find_spec
import math
import os
from pathlib import Path
import re
import subprocess
import sys
from sysconfig import get_platform
from tempfile import TemporaryDirectory
from time import perf_counter


def prepare_dependencies(install):
    app_dir = Path(__file__).resolve().parent
    work = app_dir.parent / 'work'
    cache_root = work if app_dir.name == 'outputs' and work.is_dir() else app_dir / '.runtime'
    runtime = cache_root / f'deps-{sys.implementation.cache_tag}-{get_platform()}'
    modules = ('PySide6', 'pyvista', 'pyvistaqt', 'numpy', 'vtkmodules')

    # 优先加载项目已验证的依赖，避免 VS Code 选择同一解释器时看不到它们。
    if runtime.is_dir():
        sys.path.insert(0, str(runtime))
    if all(find_spec(module) is not None for module in modules):
        return
    if not install:
        raise SystemExit('缺少上位机依赖。请双击「一键启动上位机.cmd」完成安装。')

    cache_root.mkdir(exist_ok=True)
    print('正在安装上位机依赖，首次启动需要联网。', flush=True)
    with TemporaryDirectory(prefix='install-', dir=cache_root) as temporary:
        target = Path(temporary) / 'deps'
        command = [sys.executable, '-m', 'pip', 'install', '--disable-pip-version-check',
                   '--only-binary=:all:', '--target', str(target), 'PySide6==6.11.2',
                   'pyvista==0.49.3', 'pyvistaqt==0.14.1', 'vtk==9.7.2', 'numpy>=2.2.6,<2.5']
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
from PySide6.QtCore import QEvent, QLocale, QObject, Qt, QTimer, Signal
from PySide6.QtGui import QFont, QKeySequence, QShortcut, QTextCursor
from PySide6.QtWidgets import (
    QApplication, QFrame, QGridLayout, QHBoxLayout, QLabel, QMainWindow,
    QMessageBox, QPlainTextEdit, QPushButton, QSlider, QVBoxLayout, QWidget,
)

os.environ['QT_API'] = 'pyside6'
import pyvista as pv
from pyvistaqt import QtInteractor
from vtkmodules.util.numpy_support import vtk_to_numpy
from vtkmodules.vtkRenderingCore import vtkAssembly


# ─── 配置常量 ────────────────────────────────────────────────────────
STL_PATH = Path(r'D:\大学\extra pro max++\001鱼组\001航行器\2026小海龙\sw模型\小海龙.stl')
SEABED_PATH = Path(__file__).resolve().parent / 'assets' / 'seabed.glb'
MODEL_FORWARD = (0, 0, 1)
MODEL_UP = (0, 1, 0)
WINDOW_TITLE = '航行器运动控制上位机'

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
FLIGHT_MIN = np.array((-1.45, -.90, -.10))
FLIGHT_MAX = np.array((1.45, .90, .65))
HOME_POSITION = np.array((0., 0., .225))
TRAVEL_SPEED = {'FWD': .53, 'BWD': .40, 'UP': .25, 'DOWN': .25}
THRUST_COLOR = '#ffc46b'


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
    def __init__(self, clearance=None):
        self.code, self.speed = 'STOP', 60
        self.actions = ()
        self.rpm = np.zeros(len(ROTORS))
        self.position = HOME_POSITION.copy()
        self.velocity = np.zeros(3)
        self.boundary = ''
        self.clearance = clearance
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
        self.pitch = self.yaw = self.roll = 0.
        self.boundary = ''

    def set_command(self, code):
        if self.code != code:
            self.boundary = ''
        self.code = code
        self.actions = () if code == 'STOP' else tuple(code.split('+'))
        surge, turn, heave = (any(action in group for action in self.actions) for group in ACTION_GROUPS)
        # 只停止已经松开的轴，例如松开 A 后依然保持 W 带来的前进速度。
        if not surge:
            self.velocity[:2] = 0.
        if not turn:
            self.yaw_rate = 0.
        if not heave:
            self.velocity[2] = 0.
        if code == 'STOP':
            self.rpm.fill(0.)

    def move(self, target_velocity, dt, blend):
        self.velocity += (target_velocity - self.velocity) * blend
        self.velocity[(np.abs(target_velocity) < 1e-8) & (np.abs(self.velocity) < .001)] = 0.
        proposed = self.position + self.velocity * dt
        destination = np.clip(proposed, FLIGHT_MIN, FLIGHT_MAX)
        limited = proposed != destination
        self.velocity[limited] = 0.
        boundary = next((name for hit, name in zip(limited, ('X 轴边界', 'Y 轴边界', '高度边界')) if hit), '')

        if self.clearance is not None:
            floor = self.clearance.at(destination[:2])
            old_floor = self.clearance.at(self.position[:2])
            if floor > max(old_floor, self.position[2], destination[2]) + 1e-6:
                # 不因撞到较高的场景网格替操作者上浮，先停水平运动，留出升高绕行的余地。
                destination[:2] = self.position[:2]
                self.velocity[:2] = 0.
                floor = old_floor
                boundary = '海底净空限制'
            if destination[2] < floor:
                destination[2] = floor
                self.velocity[2] = max(0., self.velocity[2])
                boundary = '海底净空限制'

        self.position[:] = destination
        if boundary:
            self.boundary = boundary

    def advance(self, dt):
        if not self.actions:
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
        for i, (_, _, _, _, sign) in enumerate(ROTORS):
            self.angles[i] = (self.angles[i] + self.rpm[i] * sign / 60. * 360. * dt * .15) % 360.
        self.rpm[(ratios == 0) & (np.abs(self.rpm) < .5)] = 0.


# ─── 3D 场景 ─────────────────────────────────────────────────────────
class FlightClearance:
    """从静态海底网格建立保守的净空表。运行时只查询一个单元。"""

    def __init__(self, actors, scene_transform, hull):
        self.cell = .045
        self.origin = FLIGHT_MIN[:2].copy()
        size = np.ceil((FLIGHT_MAX[:2] - self.origin) / self.cell).astype(int) + 1
        radius = float(np.linalg.norm(hull.points[:, :2], axis=1).max()) + .045
        padding = math.ceil(radius / self.cell) + 2
        origin = self.origin - padding * self.cell
        ground = np.full(tuple(size + 2 * padding), -np.inf, dtype=np.float32)

        for actor in actors:
            mesh = actor.GetMapper().GetInput()
            polys = pv.wrap(mesh)
            if not polys.is_all_triangles:
                polys = polys.triangulate()
            faces = polys.faces.reshape(-1, 4)[:, 1:]
            if not len(faces):
                continue
            vtk_matrix = actor.GetMatrix()
            matrix = scene_transform @ np.array([[vtk_matrix.GetElement(i, j) for j in range(4)] for i in range(4)])
            vertices = vtk_to_numpy(polys.GetPoints().GetData()) @ matrix[:3, :3].T + matrix[:3, 3]
            triangles = vertices[faces]
            low, high = triangles.min(axis=1), triangles.max(axis=1)
            start = np.floor((low[:, :2] - origin) / self.cell).astype(int)
            end = np.floor((high[:, :2] - origin) / self.cell).astype(int)
            start = np.maximum(start, 0)
            end = np.minimum(end, np.asarray(ground.shape) - 1)
            overlaps = np.all(start <= end, axis=1)
            for (x0, y0), (x1, y1), top in zip(start[overlaps], end[overlaps], high[overlaps, 2]):
                # 用三角面的最高点填入其投影包围盒，边缘单元也留出足够余量。
                region = ground[x0:x1 + 1, y0:y1 + 1]
                np.maximum(region, top, out=region)

        self.floor = np.full(tuple(size), -np.inf, dtype=np.float32)
        for dx in range(-padding + 1, padding):
            for dy in range(-padding + 1, padding):
                if math.hypot(dx, dy) * self.cell <= radius + self.cell * math.sqrt(2.):
                    x, y = padding + dx, padding + dy
                    region = ground[x:x + size[0], y:y + size[1]]
                    np.maximum(self.floor, region, out=self.floor)
        # 船底深度之外，预留前进低头角度和一些视觉间隙。
        margin = -float(hull.bounds.z_min) + .073
        self.floor = np.maximum(FLIGHT_MIN[2], self.floor + margin)

    def at(self, xy):
        index = np.floor((xy - self.origin) / self.cell).astype(int)
        index = np.clip(index, 0, np.asarray(self.floor.shape) - 1)
        return float(self.floor[tuple(index)])


def line_mesh(segments):
    count = len(segments)
    lines = np.full((count, 3), 2, dtype=np.int64)
    lines[:, 1:] = np.arange(2 * count).reshape(-1, 2)
    # 每条线的起点和终点连续存放，连接数组显式填入 lines。
    return pv.PolyData(np.asarray(segments, dtype=np.float32).reshape(-1, 3), lines=lines.ravel())


class Scene:
    def __init__(self, parent, hull):
        self.view = QtInteractor(parent, auto_update=False, multi_samples=0,
                                 lighting='none', border=False)
        self.view.setToolTip('拖动旋转，滚轮缩放，中键拖动平移')
        self.view.set_background('#101e28', top='#203743')
        self.view.disable_depth_peeling()
        self.view.render_window.SetMultiSamples(0)
        self.view.render_window.SetUseSRGBColorSpace(True)
        self.flight_xy = np.maximum(np.abs(FLIGHT_MIN[:2]), np.abs(FLIGHT_MAX[:2]))
        hull_radius = float(np.linalg.norm(hull.points[:, :2], axis=1).max())
        self.fixed_view_span = float(np.linalg.norm(self.flight_xy)) + hull_radius + .09
        self.floor = float(hull.bounds.z_min) + FLIGHT_MIN[2] - .055
        self.seabed = None
        self.water_fog = []
        self.clearance = None
        self.seabed_enabled = False
        self.seabed_error = '海底场景资产未加载'
        self.add_lights()
        self.shadows = self.add_floor()
        self.hull = self.view.add_mesh(hull, color='#92b1c0', ambient=.11, diffuse=.86,
                                       specular=.20, specular_power=34, smooth_shading=False,
                                       reset_camera=False, render=False)
        # 渲染器插值已有的点法线，无需再次运行曲面平滑过滤。
        self.hull.prop.interpolation = 'Phong'
        meshes = {radius: make_rotor(radius) for radius in {rotor[2] for rotor in ROTORS}}
        self.rotors = []
        self.thrust_arrows = []
        arrow_mesh = pv.Arrow(direction=(1, 0, 0), tip_length=.32,
                              tip_radius=.013, shaft_radius=.0045)
        for center, axis, radius, _, _ in ROTORS:
            actor = self.view.add_mesh(meshes[radius], color='#72dfce', ambient=.12,
                                       diffuse=.85, specular=.26, specular_power=24,
                                       smooth_shading=False, reset_camera=False, render=False,
                                       name=f'桨组 {len(self.rotors) + 1}')
            actor.prop.interpolation = 'Phong'
            self.rotors.append((actor, align_rotor(axis), np.asarray(center)))
            arrow = self.view.add_mesh(arrow_mesh, name=f'推力 {len(self.rotors)}',
                                       color=THRUST_COLOR, lighting=False, pickable=False,
                                       reset_camera=False, render=False)
            arrow.SetVisibility(False)
            self.thrust_arrows.append(arrow)

        rng = np.random.default_rng(62026)
        stream_edge = self.flight_xy + .66
        self.stream_min = np.array((-stream_edge[0], -stream_edge[1], self.floor + .012))
        self.stream_range = np.array((2. * stream_edge[0], 2. * stream_edge[1],
                                      FLIGHT_MAX[2] + .24 - self.stream_min[2]))
        self.stream = rng.uniform(self.stream_min, self.stream_min + self.stream_range, (140, 3))
        self.flow_mesh = line_mesh(np.repeat(self.stream[:, None, :], 2, axis=1))
        self.flow_actor = self.view.add_mesh(self.flow_mesh, opacity=.25, color='#77afbb',
                                            lighting=False, reset_camera=False, render=False)
        self.flow_actor.SetVisibility(False)

        if SEABED_PATH.is_file():
            self.load_seabed(SEABED_PATH, hull)

        camera_height = .71 if self.seabed_enabled else 1.
        eye_offset = np.array((1.3, -2., camera_height))
        self.follow_distance = float(np.linalg.norm(eye_offset))
        self.follow_camera = True
        self.camera_anchor = HOME_POSITION.copy()
        target = HOME_POSITION + np.array((0., 0., -.09))
        self.view.camera_position = [target + eye_offset, target, (0., 0., 1.)]
        self.view.enable_parallel_projection()
        self.base_scale = .46
        self.viewport_size = None
        self.view.camera.parallel_scale = self.base_scale
        self.set_water_focus()
        self.view.reset_camera_clipping_range()

    def load_seabed(self, path, hull):
        renderer = self.view.renderer
        prior = {actor.GetAddressAsString('') for actor in renderer.GetActors()}
        self.view.import_gltf(path, set_camera=False)
        actors = [actor for actor in renderer.GetActors() if actor.GetAddressAsString('') not in prior]
        if not actors:
            self.seabed_error = '海底场景未能导入，当前显示网格'
            return

        # glTF 使用 Y 轴朝上，原窗口使用 Z 轴朝上。整体旋转保留各个网格的原始相对位置。
        self.seabed = vtkAssembly()
        world = transform(rotation((1, 0, 0), 90.), (0, 0, 0))
        self.clearance = FlightClearance(actors, world, hull)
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
        self.bubble_floor = self.stream_min[2]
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
        if size == self.viewport_size or size.width() <= 0:
            return
        # 在窄窗口给水平运动留余量，保持用户通过滚轮选定的相对缩放比例。
        aspect = size.height() / size.width()
        # 固定全景取景由活动范围驱动，边界调整后仍能同时看到航行器和场景参照物。
        fitted_scale = (max(.70 if self.seabed_enabled else .55, .68 * aspect) if self.follow_camera
                        else self.fixed_view_span * max(.56, aspect))
        self.view.camera.parallel_scale *= fitted_scale / self.base_scale
        self.base_scale, self.viewport_size = fitted_scale, size

    def set_camera_follow(self, enabled, position):
        self.follow_camera = enabled
        self.viewport_size = None
        self.fit_viewport()
        self.pan_camera(position if enabled else HOME_POSITION)
        # 正交全景拉远相机时构图不变，并为扩大后视野中的近处海床留出深度。
        camera = self.view.camera
        focus = np.asarray(camera.focal_point)
        direction = unit(np.asarray(camera.position) - focus)
        distance = self.follow_distance if enabled else self.follow_distance + 2. * self.fixed_view_span
        camera.position = focus + direction * distance
        self.set_water_focus()
        self.view.reset_camera_clipping_range()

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

    def apply_motion(self, motion, dt):
        if self.follow_camera:
            blend = -math.expm1(-dt / .30)
            self.pan_camera(self.camera_anchor + (motion.position - self.camera_anchor) * blend)
        pitch, yaw, roll = motion.attitude
        attitude = attitude_matrix(pitch, yaw, roll)
        hull_pose = transform(attitude, motion.position)
        self.hull.user_matrix = hull_pose
        for i, (actor, alignment, center) in enumerate(self.rotors):
            mount = hull_pose @ transform(alignment, center)
            actor.user_matrix = mount @ transform(rotation((1, 0, 0), motion.angles[i]), (0, 0, 0))
            arrow = self.thrust_arrows[i]
            rpm = float(motion.rpm[i])
            arrow.SetVisibility(abs(rpm) >= 5.)
            if abs(rpm) >= 5.:
                # 复用同一网格，箭头沿桨轴改变正负和长度，独立于桨叶的视觉自转。
                sign = math.copysign(1., rpm)
                length = .04 + .14 * abs(rpm) / RPM_LIMIT
                glyph = np.diag((sign * length, sign, 1., 1.))
                glyph[0, 3] = sign * .052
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

        drift = motion.velocity / TRAVEL_SPEED['FWD']
        speed = float(np.linalg.norm(drift))
        self.flow_actor.SetVisibility(speed >= .012)
        if speed >= .012:
            reverse = -drift / speed
            self.stream[:] = self.stream_min + (self.stream + reverse * (.48 * dt * speed)
                                                - self.stream_min) % self.stream_range
            points = self.flow_mesh.points
            points[0::2] = self.stream
            points[1::2] = self.stream + reverse * (.014 + .035 * speed)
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
            valid_speed = int(speed) == 0 if code == 'STOP' else 10 <= int(speed) <= 100
            axes = [ACTION_AXIS.get(action) for action in code.split('+')]
            valid_code = code == 'STOP' or (None not in axes and len(set(axes)) == len(axes))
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
QLabel#heading { font-size: 19px; font-weight: 600; color: #f1f7f9; }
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
QPushButton#seabedToggle, QPushButton#followToggle, QPushButton#homeButton {
    min-height: 22px; max-height: 24px; padding: 0 8px;
}
QPushButton#seabedToggle:disabled { color: #92a6ae; border-color: #344956; }
'''


def label(text='', name='', muted=False):
    widget = QLabel(text)
    widget.setObjectName(name)
    if muted:
        widget.setProperty('muted', True)
    return widget


class MainWindow(QMainWindow):
    def __init__(self, model_path=STL_PATH):
        super().__init__()
        self.setWindowTitle(WINDOW_TITLE)
        self.resize(1200, 800)
        self.setMinimumSize(920, 690)
        self.setStyleSheet(STYLE)
        self.locale = QLocale('zh_CN')
        self.motion = Motion()
        self.transport = LoopbackTransport(self)
        self.speed_debounce = QTimer(self, interval=250, singleShot=True)
        self.speed_debounce.timeout.connect(lambda: self.send_command(self.motion.code))
        self.buttons = {}
        self.held_inputs = {}

        container = QWidget(self)
        self.setCentralWidget(container)
        layout = QHBoxLayout(container)
        layout.setContentsMargins(0, 0, 0, 0)
        layout.setSpacing(0)
        layout.addWidget(self.make_controls())

        hull, self.triangle_count = normalized_hull(model_path)
        right = QWidget()
        right_layout = QVBoxLayout(right)
        right_layout.setContentsMargins(0, 0, 0, 0)
        right_layout.setSpacing(0)
        self.scene = Scene(right, hull)
        self.motion.clearance = self.scene.clearance
        right_layout.addWidget(self.scene.view, 1)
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
        self.update_readouts()
        QApplication.instance().installEventFilter(self)

    def make_controls(self):
        panel = QWidget()
        panel.setObjectName('controls')
        panel.setFixedWidth(330)
        contents = QVBoxLayout(panel)
        contents.setContentsMargins(20, 16, 20, 12)
        contents.setSpacing(7)
        contents.addWidget(label('小海龙 · 运动控制', 'heading'))
        contents.addWidget(label('虚拟回环 · 指令与姿态演示', muted=True))
        contents.addSpacing(5)
        contents.addWidget(label('前后与转向', 'section'))

        pad = QWidget()
        pad.setObjectName('directionPad')
        grid = QGridLayout(pad)
        grid.setContentsMargins(0, 0, 0, 0)
        grid.setSpacing(8)
        directions = ((None, 'FWD', None), ('TURN_L', 'STOP', 'TURN_R'), (None, 'BWD', None))
        for row, codes in enumerate(directions):
            for column, code in enumerate(codes):
                if code is not None:
                    grid.addWidget(self.make_motion_button(code), row, column)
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
        speed_row.addWidget(label('指令速度', 'section'))
        self.speed_value = label(f'{self.motion.speed}%', 'speedValue')
        speed_row.addWidget(self.speed_value, 0, Qt.AlignmentFlag.AlignRight)
        contents.addLayout(speed_row)
        self.speed_slider = QSlider(Qt.Orientation.Horizontal)
        self.speed_slider.setRange(10, 100)
        self.speed_slider.setValue(self.motion.speed)
        self.speed_slider.setFixedHeight(24)
        self.speed_slider.setAccessibleName('指令速度，百分比')
        self.speed_slider.valueChanged.connect(self.set_speed)
        contents.addWidget(self.speed_slider)
        endpoints = QHBoxLayout()
        endpoints.addWidget(label('10%', muted=True))
        endpoints.addWidget(label('100%', muted=True), 0, Qt.AlignmentFlag.AlignRight)
        contents.addLayout(endpoints)

        line = QFrame()
        line.setObjectName('line')
        line.setFrameShape(QFrame.Shape.HLine)
        contents.addWidget(line)
        contents.addWidget(label('实时状态', 'section'))
        table = QGridLayout()
        table.setVerticalSpacing(4)
        table.setColumnStretch(1, 1)
        self.status = {}
        for row, name in enumerate(('当前动作', '位置 X / Y / Z', '航行边界', '首桨 · 左 / 右',
                                    '中桨 · 左 / 右', '尾桨 · 左 / 右', '俯仰 / 偏航 / 横滚', '渲染帧率')):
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
        footer.addWidget(label('松开停止对应动作 · Esc 停机', muted=True))
        footer.addStretch(1)
        home = QPushButton('回起点')
        home.setObjectName('homeButton')
        home.setToolTip('回起点（Home）')
        home.clicked.connect(self.reset_navigation)
        footer.addWidget(home)
        contents.addLayout(footer)
        return panel

    def make_motion_button(self, code):
        name, key, *_ = COMMANDS[code]
        keys = f'{key} / {EXTRA_KEYS[code][1]}' if code in EXTRA_KEYS else key
        button = QPushButton(f'{name}  {keys}')
        button.setAccessibleName(f'{name}（快捷键 {keys}）')
        button.setToolTip(f'{name}（{keys}）' if code == 'STOP' else f'按住{name}（{keys}），松开停止')
        button.setProperty('stop', code == 'STOP')
        if code == 'STOP':
            button.pressed.connect(self.stop_controls)
        else:
            button.pressed.connect(lambda: self.press_control(('mouse', code), code))
            button.released.connect(lambda: self.release_control(('mouse', code)))
        self.buttons[code] = button
        return button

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
        legend.setToolTip('箭头沿每个导管的轴线指向艇体受力方向，长度随仿真转速变化')
        row.addWidget(legend)
        row.addStretch(1)
        follow = QPushButton('跟随')
        follow.setObjectName('followToggle')
        follow.setAccessibleName('切换跟随与固定观察')
        follow.setToolTip('打开时相机跟随航行器，关闭时固定相机观察场景内的位移')
        follow.setCheckable(True)
        follow.setChecked(self.scene.follow_camera)
        follow.toggled.connect(lambda enabled: self.scene.set_camera_follow(enabled, self.motion.position))
        row.addWidget(follow)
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
        self.stop_controls()
        self.motion.reset_navigation()
        self.update_readouts()

    def press_control(self, source, code):
        if source not in self.held_inputs:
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

    def apply_command(self, code):
        if code == self.motion.code:
            return
        self.speed_debounce.stop()
        previous = set(self.motion.actions)
        self.motion.set_command(code)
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
        kind = event.type()
        if watched is self and kind in (QEvent.Type.WindowDeactivate, QEvent.Type.Hide):
            self.stop_controls()
        if kind not in (QEvent.Type.ShortcutOverride, QEvent.Type.KeyPress, QEvent.Type.KeyRelease):
            return super().eventFilter(watched, event)
        if not isinstance(watched, QWidget) or watched.window() is not self:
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
        if self.motion.code != 'STOP':
            self.speed_debounce.start()

    def send_command(self, code):
        """唯一的发送入口。在这里把回环通道替换为真实串口。"""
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
        display = ' + '.join(COMMANDS[action][0] for action in self.motion.actions) or '待机'
        self.status['当前动作'].setText(display)
        offset = self.motion.position - HOME_POSITION
        self.status['位置 X / Y / Z'].setText(' / '.join(
            self.locale.toString(0. if abs(value) < .005 else value, 'f', 2) for value in offset))
        self.status['航行边界'].setText(self.motion.boundary or '—')
        for station, right, left in zip(('尾', '中', '首'), self.motion.rpm[0::2], self.motion.rpm[1::2]):
            values = []
            for rpm in (left, right):
                sign = '+' if rpm >= .5 else '−' if rpm <= -.5 else ''
                values.append(f'{sign}{self.locale.toString(round(abs(rpm)))}')
            self.status[f'{station}桨 · 左 / 右'].setText(f'{values[0]} / {values[1]} rpm')
        self.status['俯仰 / 偏航 / 横滚'].setText(' / '.join(
            f'{self.locale.toString(0. if abs(value) < .05 else value, "f", 1)}°'
            for value in self.motion.attitude))
        self.status['渲染帧率'].setText(f'{self.locale.toString(self.fps, "f", 1)} fps' if self.fps else '—')
        self.scene_command.setText(display)
        self.scene_speed.setText(f'航速 {self.locale.toString(self.motion.effective_speed, "f", 2)} 艇长/s')

    def showEvent(self, event):
        super().showEvent(event)
        self.last_time = self.sample_start = perf_counter()
        self.frame_count = 0
        self.frame_timer.start()

    def on_frame(self):
        now = perf_counter()
        dt = min(now - self.last_time, .10)
        self.last_time = now
        self.motion.advance(dt)
        self.scene.fit_viewport()
        self.scene.apply_motion(self.motion, dt)
        self.scene.view.render()
        self.frame_count += 1
        end = perf_counter()
        elapsed = end - self.sample_start
        if elapsed >= .40:
            self.fps = self.frame_count / elapsed
            self.frame_count = 0
            self.sample_start = end
            self.update_readouts()

    def closeEvent(self, event):
        self.stop_controls()
        QApplication.instance().removeEventFilter(self)
        self.frame_timer.stop()
        self.speed_debounce.stop()
        self.scene.view.close()
        super().closeEvent(event)


# ─── 启动入口 ────────────────────────────────────────────────────────
def main():
    parser = argparse.ArgumentParser(description=WINDOW_TITLE)
    parser.add_argument('--stl', type=Path, metavar='模型路径', help='指定小海龙 STL 文件')
    argument = parser.parse_args()
    nearby_stl = Path(__file__).resolve().with_name('小海龙.stl')
    model_path = argument.stl or (nearby_stl if nearby_stl.is_file() else STL_PATH)
    app = QApplication([sys.argv[0]])
    app.setFont(QFont('Microsoft YaHei UI', 10))
    try:
        window = MainWindow(model_path)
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
