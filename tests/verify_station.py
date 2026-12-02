from importlib.util import module_from_spec, spec_from_file_location
import csv
from pathlib import Path
import sys
from tempfile import TemporaryDirectory
from time import perf_counter
from unittest.mock import patch


project = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parents[1]
spec = spec_from_file_location('console', project / 'control_station.py')
console = module_from_spec(spec)
spec.loader.exec_module(console)

import numpy as np
from PySide6.QtCore import QPoint, QPointF, Qt
from PySide6.QtGui import QFont, QWheelEvent
from PySide6.QtTest import QTest
from PySide6.QtWidgets import QApplication, QFileDialog, QMessageBox, QPushButton


def wait_for(condition, timeout=7.):
    end = perf_counter() + timeout
    while not condition() and perf_counter() < end:
        QTest.qWait(20)
    assert condition(), (window.motion.code, window.motion.position, window.motion.yaw, list(window.held_inputs))


app = QApplication([])
app.setFont(QFont('Microsoft YaHei UI', 10))
assert console.STL_PATH == project.resolve() / 'assets' / 'vehicle.stl'
assert console.SEABED_PATH == project.resolve() / 'assets' / 'seabed.glb'
host = console.MainWindow()
window = host.station
assert window.triangle_count == 286_670
host.show()
assert QTest.qWaitForWindowExposed(host)
view = window.scene.view
host.activateWindow()
QTest.qWait(200)
scene = window.scene
assert scene.seabed_enabled
assert scene.seabed.GetBounds()[0] <= -10.69 and scene.seabed.GetBounds()[1] >= 10.69
np.testing.assert_allclose(scene.wall_actors['+Z'].GetBounds(), (-8.70, 8.70, -5.40, 5.40, 2.41, 2.41))
click = Qt.MouseButton.LeftButton
assert not window.track_play.isEnabled() and not window.track_export.isEnabled()

slider = window.current_speed_slider
center_y = slider.height() // 2
QTest.mousePress(slider, click, pos=QPoint(8, center_y))
assert slider.isSliderDown()
QTest.mouseMove(slider, QPoint(slider.width() // 2, center_y), 20)
assert 0 < slider.value() < slider.maximum()
assert window.motion.current_speed == slider.value() / 100.
assert window.current_speed_value.text() == f'{window.motion.current_speed:.2f} 艇长/s'
wait_for(lambda: scene.flow_actor.GetVisibility())
first_arrow = np.diff(scene.flow_mesh.points[:2], axis=0)[0]
assert first_arrow[0] > 0. and first_arrow[1] == 0.
QTest.mouseRelease(slider, click, pos=QPoint(slider.width() // 2, center_y))
slider.setValue(slider.maximum())
window.current_heading.setValue(90)
wait_for(lambda: scene.flow_setting == (console.MAX_CURRENT_SPEED, 90))
faster_arrow = np.diff(scene.flow_mesh.points[:2], axis=0)[0]
np.testing.assert_allclose(faster_arrow[[0, 2]], 0., atol=1e-7)
assert faster_arrow[1] > first_arrow[0]
slider.setValue(0)
wait_for(lambda: not scene.flow_actor.GetVisibility())
QTest.mouseClick(window.home_button, click)

motion = console.Motion()
np.testing.assert_allclose(console.FLIGHT_MAX - console.FLIGHT_MIN, [17.40, 10.80, 2.64])
motion.set_current(.20, 90)
motion.advance(.5)
np.testing.assert_allclose(motion.position - console.HOME_POSITION, [0., .1, 0.], atol=1e-12)
assert motion.code == 'STOP' and not motion.rpm.any()
motion.speed = 100
motion.set_current(.20, 0)
motion.position[:] = console.FLIGHT_MAX
motion.set_command('FWD+UP')
motion.advance(.1)
assert motion.walls == ('+X', '+Z')
assert not motion.velocity.any()
motion.set_command('BWD')
for _ in range(10):
    motion.advance(.1)
assert motion.position[0] < console.FLIGHT_MAX[0] and not motion.walls
for heading, face in ((0, '+X'), (90, '+Y'), (180, '-X'), (270, '-Y')):
    motion.reset_navigation()
    motion.set_current(.25, heading)
    for _ in range(360):
        motion.advance(.1)
    assert motion.walls == (face,) and motion.effective_speed < 1e-10
motion.reset_navigation()
motion.set_current(0., 0)
motion.set_command('UP')
for _ in range(100):
    motion.advance(.1)
assert motion.position[2] == console.FLIGHT_MAX[2] and motion.walls == ('+Z',)
motion.reset_navigation()
motion.set_command('DOWN')
for _ in range(30):
    motion.advance(.1)
assert motion.walls == ('-Z',)

for heading, expected in ((0, .73), (180, .33)):
    motion.reset_navigation()
    motion.position[0] = -1.
    motion.set_current(.20, heading)
    motion.set_command('FWD')
    for _ in range(19):
        motion.advance(.1)
    np.testing.assert_allclose(motion.velocity[0], expected, atol=.003)

for water_speed in (0., .20, .50):
    motion = console.Motion()
    motion.speed = 100
    motion.set_current(water_speed, 30)
    motion.set_command('FWD+TURN_R+UP')
    for _ in range(35):
        motion.advance(.02)
    position = motion.position.copy()
    velocity = motion.velocity.copy()
    attitude = motion.attitude
    rpm = motion.rpm.copy()
    motion.set_command('HOVER')
    np.testing.assert_array_equal(motion.position, position)
    np.testing.assert_array_equal(motion.velocity, velocity)
    np.testing.assert_array_equal(motion.attitude, attitude)
    np.testing.assert_array_equal(motion.rpm, rpm)
    motion.advance(.02)
    assert 0 < np.linalg.norm(motion.velocity - velocity) < .10
    assert 0 < abs(motion.attitude[1] - attitude[1]) < 3.
    assert np.max(np.abs(motion.rpm - rpm)) < 200.
    for _ in range(220):
        motion.advance(.02)
    displacement = np.linalg.norm(motion.position - position)
    assert .005 < displacement < .65, (water_speed, displacement)
    np.testing.assert_array_equal(motion.velocity, [0., 0., 0.])
    settled = motion.position.copy()
    for _ in range(100):
        motion.advance(.02)
    np.testing.assert_array_equal(motion.position, settled)

# 先从静止进入悬停，再分别验证常见转流、最大流速逆转和深度偏差。
motion = console.Motion()
motion.set_current(.20, 0)
motion.set_command('HOVER')
for _ in range(400):
    motion.advance(.02)
assert motion.hover_settled
target = motion.hover_position.copy()
motion.set_current(.20, 90)
assert not motion.hover_settled
for _ in range(500):
    motion.advance(.02)
assert motion.hover_settled and np.linalg.norm(motion.position - target) < .003
motion.set_current(.50, 90)
for _ in range(500):
    motion.advance(.02)
assert motion.hover_settled
motion.set_current(.50, 270)
motion.position[2] += .30
for _ in range(1500):
    motion.advance(.02)
assert motion.hover_settled and np.linalg.norm(motion.position - target) < .003
np.testing.assert_array_equal(motion.hover_position, target)
np.testing.assert_array_equal(motion.velocity, np.zeros(3))
motion.set_command('STOP')
assert motion.hover_position is None and not motion.hover_settled

camera_selector = window.camera_selector
assert camera_selector.currentData() == 'follow' and scene.view.camera.parallel_projection
camera_selector.setCurrentIndex(camera_selector.findData('chase'))
assert scene.camera_mode == 'chase' and not scene.view.camera.parallel_projection
start_eye = np.asarray(scene.view.camera.position)
start_angle = scene.view.camera.view_angle
QApplication.sendEvent(view, QWheelEvent(
    QPointF(20, 20), QPointF(view.mapToGlobal(QPoint(20, 20))), QPoint(), QPoint(0, 120),
    Qt.MouseButton.NoButton, Qt.KeyboardModifier.NoModifier, Qt.ScrollPhase.NoScrollPhase, False,
))
assert scene.view.camera.view_angle < start_angle
QApplication.sendEvent(view, QWheelEvent(
    QPointF(20, 20), QPointF(view.mapToGlobal(QPoint(20, 20))), QPoint(), QPoint(0, -120),
    Qt.MouseButton.NoButton, Qt.KeyboardModifier.NoModifier, Qt.ScrollPhase.NoScrollPhase, False,
))
np.testing.assert_allclose(scene.view.camera.view_angle, start_angle)
scene.chase_yaw = 179.
scene.update_chase_camera(window.motion.position, -179., .5)
assert abs(scene.chase_yaw) == 180.
scene.recenter_chase(window.motion)
drag_start = view.rect().center()
drag_end = drag_start + QPoint(-180, 25)
QTest.mousePress(view, click, pos=drag_start)
QTest.mouseMove(view, drag_end, 20)
QTest.mouseRelease(view, click, pos=drag_end)
assert scene.chase_drag is None and scene.chase_azimuth > 45. and scene.chase_elevation > 30.
wait_for(lambda: np.linalg.norm(np.asarray(scene.view.camera.position) - start_eye) > .5)
chosen_eye = np.asarray(scene.view.camera.position)
QTest.qWait(120)
np.testing.assert_allclose(scene.view.camera.position, chosen_eye)
orbit_offset = chosen_eye - scene.chase_anchor

QTest.mouseClick(window.track_record, click)
assert window.track_start is not None and window.track[0].ms == 0
window.speed_slider.setValue(100)
QTest.keyPress(view, Qt.Key.Key_W)
QTest.keyPress(view, Qt.Key.Key_A)
assert window.motion.code == 'FWD+TURN_L'
wait_for(lambda: window.motion.position[0] > .11 and window.motion.yaw < -8.)
QTest.keyRelease(view, Qt.Key.Key_A)
QTest.keyRelease(view, Qt.Key.Key_W)
assert window.motion.code == 'STOP'
wait_for(lambda: abs(scene.chase_yaw - window.motion.attitude[1]) < 2.)
eye = np.asarray(scene.view.camera.position)
propulsion_heading = console.current_velocity(1., -window.motion.attitude[1])
assert not np.allclose(eye, chosen_eye)
assert np.dot(eye - window.motion.position, propulsion_heading) < 0.
assert eye[2] > window.motion.position[2] + .5
np.testing.assert_allclose(
    console.rotation((0, 0, 1), scene.chase_yaw) @ (eye - scene.chase_anchor), orbit_offset, atol=1e-9,
)
if len(sys.argv) > 2:
    filename = Path(sys.argv[2]).with_name('third-person-orbit.png')
    QTest.qWait(100)
    assert window.screen().grabWindow(int(window.winId())).save(str(filename))
assert any(sample.code == 'FWD+TURN_L' for sample in window.track)
assert scene.track_line.GetNumberOfLines() > 2
line_count = scene.track_line.GetNumberOfLines()
QTest.mouseClick(window.home_button, click)
assert window.track[-1].event == 'HOME'
assert scene.track_line.GetNumberOfLines() == line_count

# 边界坐标已单测覆盖。回放测试只需走完触限前的最后一段。
window.motion.position[0] = console.FLIGHT_MAX[0] - .30
view.setFocus()
QTest.keyPress(view, Qt.Key.Key_W)
wait_for(lambda: window.motion.boundary == 'X 轴边界')
QTest.keyRelease(view, Qt.Key.Key_W)
QTest.mouseClick(window.track_record, click)
assert window.track_start is None and window.track_dirty
assert scene.track_marks.GetNumberOfVerts() == 1
assert [sample.event for sample in window.track if sample.event] == ['HOME', 'BOUNDARY']
assert window.track_events.count() == 3
end_ms = window.track[-1].ms
live_position = window.motion.position.copy()
tx_before = [line for line in window.log.toPlainText().splitlines() if line.startswith('TX  ')]

QTest.mouseClick(window.track_play, click)
wait_for(lambda: window.track_slider.value() > 200)
QTest.mouseClick(window.track_play, click)
assert window.play_origin is None and window.track_live.isEnabled()
assert window.state_heading.text() == '回放状态'
current_ms = window.track_slider.value()
QTest.qWait(180)
assert window.track_slider.value() == current_ms
turn_sample = next(sample for sample in window.track if sample.attitude[1] < -5.)
window.track_slider.setValue(turn_sample.ms)
np.testing.assert_allclose(scene.chase_anchor, turn_sample.position)
np.testing.assert_allclose(scene.chase_yaw, turn_sample.attitude[1])
np.testing.assert_allclose(
    console.rotation((0, 0, 1), scene.chase_yaw)
    @ (np.asarray(scene.view.camera.position) - scene.chase_anchor), orbit_offset, atol=1e-9,
)
window.track_slider.setValue(end_ms - 120)
QTest.mouseClick(window.track_play, click)
wait_for(lambda: window.play_origin is None and window.track_slider.value() == end_ms)
window.track_events.setCurrentIndex(2)
window.track_events.activated.emit(2)
assert window.replay_sample.event == 'BOUNDARY'
assert window.status['航行边界'].text() == 'X 轴边界'
QTest.keyClick(view, Qt.Key.Key_W)
QTest.keyClick(view, Qt.Key.Key_Home)
np.testing.assert_array_equal(window.motion.position, live_position)
assert [line for line in window.log.toPlainText().splitlines() if line.startswith('TX  ')] == tx_before

camera_selector.setCurrentIndex(camera_selector.findData('fixed'))
assert scene.camera_mode == 'fixed' and scene.view.camera.parallel_projection
QTest.qWait(250)
host.resize(920, 690)
QTest.qWait(180)
assert window.size().toTuple() == (920, 690) and window.log.height() >= 48
for button in (window.track_slider, window.track_events, window.track_export, window.track_live,
               slider, window.current_heading, window.minimap, window.hover_button, camera_selector):
    area = button.geometry()
    assert button.isVisible() and button.parentWidget().rect().contains(area), (
        button.objectName(), button.accessibleName(), area, button.parentWidget().rect(),
    )
QTest.mouseClick(window.track_live, click)
assert window.replay_sample is None and window.state_heading.text() == '实时状态'
np.testing.assert_array_equal(window.motion.position, live_position)

with TemporaryDirectory() as directory:
    filename = Path(directory) / 'track.csv'
    with patch.object(QFileDialog, 'getSaveFileName', return_value=(str(filename), '')):
        QTest.mouseClick(window.track_export, click)
    loaded = console.read_track_csv(filename)
    assert len(loaded) == len(window.track) and loaded[-1].ms == end_ms
    for saved, original in zip(loaded, window.track):
        np.testing.assert_allclose(saved.position, original.position)
        np.testing.assert_allclose(saved.rpm, original.rpm)
        assert (saved.code, saved.event, saved.boundary) == (original.code, original.event, original.boundary)
        assert saved.walls == original.walls
    assert not window.track_dirty
    legacy = Path(directory) / 'v0.5.csv'
    with legacy.open('w', encoding='utf-8', newline='') as file:
        writer = csv.writer(file)
        writer.writerow(console.LEGACY_TRACK_COLUMNS)
        for sample in loaded:
            # 还原 v0.5 的水平活动范围，保留旧 CSV 的触限位置。
            row = list(sample.row()[:len(console.LEGACY_TRACK_COLUMNS)])
            row[5] *= 1.45 / console.FLIGHT_MAX[0]
            row[6] *= .90 / console.FLIGHT_MAX[1]
            writer.writerow(row)
    old = console.read_track_csv(legacy)
    hit = next(sample for sample in old if sample.event == 'BOUNDARY')
    assert hit.walls == ('+X',) and not hit.current_speed
    with patch.object(QFileDialog, 'getOpenFileName', return_value=(str(filename), '')):
        QTest.mouseClick(window.track_open, click)
    assert window.track[-1].ms == end_ms and scene.track_marks.GetNumberOfVerts() == 1

QTest.mouseClick(window.track_record, click)
assert scene.track_line.GetNumberOfLines() == 0 and scene.track_marks.GetNumberOfVerts() == 0
host.resize(1200, 800)
QTest.mouseClick(window.home_button, click)
window.motion.position[0] = console.FLIGHT_MAX[0] - .25
window.motion.position[1] = -.20
slider.setValue(20)
window.current_heading.setValue(30)
wait_for(lambda: window.motion.position[1] > -.17)
assert window.motion.code == 'STOP' and not window.motion.rpm.any()
wait_for(lambda: scene.wall_actors['+X'].GetVisibility())
assert window.motion.walls == window.minimap.pose[-1] == ('+X',)
assert window.status['航行边界'].text() == 'X 轴边界'
assert window.scene_speed.text() == '航速 0.10 艇长/s'
assert window.current_overlay.isVisible() and window.current_overlay.text() == '水流 0.20 艇长/s'
x, y = window.motion.position[:2]
assert x == console.FLIGHT_MAX[0] and window.minimap.map_point(x, y).x() == window.minimap.area.right()
assert window.motion.velocity[0] == 0 < window.motion.velocity[1]
capture = window.screen().grabWindow(int(window.winId()))
if len(sys.argv) > 2:
    assert capture.save(sys.argv[2])
map_pixel = window.minimap.mapTo(window, QPoint(20, 35)) * capture.devicePixelRatio()
map_color = capture.toImage().pixelColor(map_pixel).name()
assert map_color == '#10202a', (map_pixel, map_color, capture.devicePixelRatio())

QTest.mouseClick(window.hover_button, click)
assert window.motion.code == 'HOVER' and window.hover_button.isChecked()
assert not window.speed_slider.isEnabled()
assert '悬停调整中' in window.status['当前动作'].text()
wait_for(lambda: '$ACK,HOVER,OK' in window.log.toPlainText())
if len(sys.argv) > 2:
    filename = Path(sys.argv[2]).with_name('hover-transition.png')
    assert window.screen().grabWindow(int(window.winId())).save(str(filename))
wait_for(lambda: window.status['当前动作'].text() == '悬停 · 推力 38%')
np.testing.assert_allclose(window.motion.rpm, console.RPM_LIMIT * .20 / .53)
hover_position = window.motion.position.copy()
window.current_heading.setValue(90)
slider.setValue(50)
assert '悬停调整中' in window.status['当前动作'].text()
wait_for(lambda: 'TX  $CMD,HOVER,94*' in window.log.toPlainText())
wait_for(lambda: window.status['当前动作'].text() == '悬停 · 推力 94%', timeout=24.)
assert np.linalg.norm(window.motion.position - hover_position) < .003
np.testing.assert_array_equal(window.motion.velocity, [0., 0., 0.])
np.testing.assert_allclose(window.motion.rpm, console.RPM_LIMIT * .50 / .53)
np.testing.assert_allclose(window.motion.attitude[1], 90., atol=.12)
if len(sys.argv) > 2:
    filename = Path(sys.argv[2]).with_name('hover-steady.png')
    assert window.screen().grabWindow(int(window.winId())).save(str(filename))
slider.setValue(0)
wait_for(lambda: window.status['当前动作'].text() == '悬停 · 推力 0%')
assert not window.motion.rpm.any()
np.testing.assert_array_equal(window.motion.velocity, [0., 0., 0.])
QTest.keyClick(view, Qt.Key.Key_W)
assert not window.hover_button.isChecked() and window.motion.code == 'STOP'
QTest.mouseClick(window.hover_button, click)
QTest.keyClick(view, Qt.Key.Key_Escape)
assert not window.hover_button.isChecked() and window.motion.code == 'STOP'

QTest.mouseClick(window.track_record, click)
with TemporaryDirectory() as directory:
    filename = Path(directory) / 'current-track.csv'
    with patch.object(QFileDialog, 'getSaveFileName', return_value=(str(filename), '')):
        QTest.mouseClick(window.track_export, click)
    samples = console.read_track_csv(filename)
    hit = next(sample for sample in samples if sample.event == 'BOUNDARY')
    assert (hit.current_speed, hit.current_heading, hit.walls) == (.20, 30, ('+X',))
    assert any(sample.code == 'HOVER' and sample.velocity.any() for sample in samples)
    hover = next(sample for sample in samples
                 if sample.code == 'HOVER' and sample.current_speed == .50 and not sample.velocity.any())
    assert not hover.velocity.any() and hover.current_heading == 90
    window.seek_track(hover.ms)
    assert window.hover_button.isChecked() and not window.hover_button.isEnabled()
    window.seek_track(hit.ms)
    wait_for(lambda: scene.visible_walls == ('+X',) and window.minimap.pose[:2] == tuple(hit.position[:2]))
    assert slider.value() == 20 and not slider.isEnabled()
    live_position = window.motion.position.copy()
    QTest.mouseClick(window.track_live, click)
    wait_for(lambda: not scene.visible_walls)
    assert slider.isEnabled() and slider.value() == 0
    np.testing.assert_array_equal(window.motion.position, live_position)

QTest.mouseClick(window.home_button, click)
camera_selector.setCurrentIndex(camera_selector.findData('follow'))
assert scene.camera_mode == 'follow' and scene.view.camera.parallel_projection
QTest.keyPress(view, Qt.Key.Key_F)
wait_for(lambda: scene.visible_walls == ('-Z',))
lower = scene.wall_actors['-Z']
assert lower.GetVisibility()
floor = console.FLIGHT_MIN[2]
assert window.motion.active_boundary == '高度边界'
bounds = lower.GetBounds()
np.testing.assert_allclose(bounds, (-8.70, 8.70, -5.40, 5.40, floor, floor))
assert lower.GetMapper().GetInput().GetNumberOfPolys() == 1
assert window.motion.velocity[2] == 0.
window.current_heading.setValue(0)
slider.setValue(20)
wait_for(lambda: window.motion.position[0] > .12)
assert lower.GetVisibility() and window.status['航行边界'].text() == '高度边界'
assert lower.GetBounds() == bounds and window.motion.position[2] == floor
np.testing.assert_allclose(scene.flow_actor.GetPosition()[2], floor - console.HOME_POSITION[2])
if len(sys.argv) > 2:
    filename = Path(sys.argv[2]).with_name('dive-limit.png')
    assert window.screen().grabWindow(int(window.winId())).save(str(filename))
QTest.keyRelease(view, Qt.Key.Key_F)
QTest.keyPress(view, Qt.Key.Key_R)
wait_for(lambda: not lower.GetVisibility() and window.motion.position[2] > floor)
QTest.keyRelease(view, Qt.Key.Key_R)

QTest.mouseClick(window.track_record, click)
QTest.mouseClick(window.track_record, click)
with patch.object(QMessageBox, 'question', return_value=QMessageBox.StandardButton.Cancel):
    assert not host.close()
assert window.frame_timer.isActive()
with patch.object(QMessageBox, 'question', return_value=QMessageBox.StandardButton.Discard):
    host.close()
assert not window.frame_timer.isActive()
print('第三人称拖动及角度保持、视角切换、悬停与定点回位、限位、水流、小地图、回放和新旧 CSV 通过')
