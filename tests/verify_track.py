from importlib.util import module_from_spec, spec_from_file_location
from pathlib import Path
import sys
from tempfile import TemporaryDirectory
from time import perf_counter
from unittest.mock import patch


project = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parents[1]
spec = spec_from_file_location('console', project / '航行器运动控制上位机.py')
console = module_from_spec(spec)
spec.loader.exec_module(console)

import numpy as np
from PySide6.QtCore import Qt
from PySide6.QtGui import QFont, QImage, QPainter
from PySide6.QtTest import QTest
from PySide6.QtWidgets import QApplication, QFileDialog, QMessageBox, QPushButton


def wait_for(condition, timeout=7.):
    end = perf_counter() + timeout
    while not condition() and perf_counter() < end:
        QTest.qWait(20)
    assert condition(), (window.motion.code, window.motion.position, window.motion.yaw, list(window.held_inputs))


app = QApplication([])
app.setFont(QFont('Microsoft YaHei UI', 10))
window = console.MainWindow()
window.show()
assert QTest.qWaitForWindowExposed(window)
view = window.scene.view
window.activateWindow()
QTest.qWait(200)
scene = window.scene
assert scene.seabed_enabled
click = Qt.MouseButton.LeftButton
assert not window.track_play.isEnabled() and not window.track_export.isEnabled()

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
assert any(sample.code == 'FWD+TURN_L' for sample in window.track)
assert scene.track_line.GetNumberOfLines() > 2
line_count = scene.track_line.GetNumberOfLines()
QTest.mouseClick(window.home_button, click)
assert window.track[-1].event == 'HOME'
assert scene.track_line.GetNumberOfLines() == line_count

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

follow = window.findChild(QPushButton, 'followToggle')
QTest.mouseClick(follow, click)
assert not scene.follow_camera
QTest.qWait(250)
if len(sys.argv) > 2:
    capture = window.grab()
    rgb = np.ascontiguousarray(view.screenshot(return_img=True))
    height, width = rgb.shape[:2]
    image = QImage(rgb.data, width, height, rgb.strides[0], QImage.Format.Format_RGB888)
    painter = QPainter(capture)
    rect = view.rect()
    rect.moveTopLeft(view.mapTo(window, rect.topLeft()))
    painter.drawImage(rect, image)
    painter.end()
    assert capture.save(sys.argv[2])

window.resize(920, 690)
QTest.qWait(180)
assert window.size().toTuple() == (920, 690) and window.log.height() >= 48
for button in (window.track_slider, window.track_events, window.track_export, window.track_live):
    area = button.geometry()
    assert button.isVisible() and button.parentWidget().rect().contains(area)
QTest.mouseClick(window.track_live, click)
assert window.replay_sample is None and window.state_heading.text() == '实时状态'
np.testing.assert_array_equal(window.motion.position, live_position)

with TemporaryDirectory() as directory:
    filename = Path(directory) / '航迹.csv'
    with patch.object(QFileDialog, 'getSaveFileName', return_value=(str(filename), '')):
        QTest.mouseClick(window.track_export, click)
    loaded = console.read_track_csv(filename)
    assert len(loaded) == len(window.track) and loaded[-1].ms == end_ms
    for saved, original in zip(loaded, window.track):
        np.testing.assert_allclose(saved.position, original.position)
        np.testing.assert_allclose(saved.rpm, original.rpm)
        assert (saved.code, saved.event, saved.boundary) == (original.code, original.event, original.boundary)
    assert not window.track_dirty
    with patch.object(QFileDialog, 'getOpenFileName', return_value=(str(filename), '')):
        QTest.mouseClick(window.track_open, click)
    assert window.track[-1].ms == end_ms and scene.track_marks.GetNumberOfVerts() == 1

QTest.mouseClick(window.track_record, click)
assert scene.track_line.GetNumberOfLines() == 0 and scene.track_marks.GetNumberOfVerts() == 0
QTest.mouseClick(window.track_record, click)
with patch.object(QMessageBox, 'question', return_value=QMessageBox.StandardButton.Cancel):
    assert not window.close()
assert window.frame_timer.isActive()
with patch.object(QMessageBox, 'question', return_value=QMessageBox.StandardButton.Discard):
    window.close()
assert not window.frame_timer.isActive()
print('组合键记录、三维航线、触限跳转、回放隔离、CSV 往返、920×690 布局通过')
