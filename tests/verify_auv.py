from pathlib import Path
import sys
from tempfile import TemporaryDirectory
from unittest.mock import patch


project = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(project))
import control_station as station

import numpy as np
from PySide6.QtCore import Qt
from PySide6.QtGui import QFont
from PySide6.QtTest import QTest
from PySide6.QtWidgets import QApplication, QFileDialog, QMessageBox


def advance(motion, seconds):
    for _ in range(round(60 * seconds)):
        motion.advance(1 / 60)


def verify_guidance():
    for flow in (0., .15):
        motion = station.AuvMotion()
        motion.set_current(flow, 90)
        motion.set_command('CRUISE')
        advance(motion, 2)
        before = motion.position.copy()
        motion.target_heading = 10
        motion.target_depth = .10
        first_in_range = None
        for frame in range(1801):
            depth = (station.HOME_POSITION[2] - motion.position[2]) * station.AUV_LENGTH
            within = abs(10 - motion.yaw) <= 5 and abs(.10 - depth) <= .05
            if not within:
                first_in_range = None
            elif first_in_range is None:
                first_in_range = frame
            elif frame - first_in_range >= 300:
                assert not motion.walls
                drift = (motion.position[1] - before[1]) * station.AUV_LENGTH
                print(f'cruise crossflow={flow:.2f} L/s enter={first_in_range / 60:.2f} s '
                      f'hold=5.00 s heading={motion.yaw:.2f} deg depth={depth:.3f} m lateral={drift:.3f} m')
                break
            motion.advance(1 / 60)
        else:
            raise AssertionError(f'Cruise did not settle in {flow} L/s flow')

    motion = station.AuvMotion()
    motion.set_command('TURN_R+DOWN')
    advance(motion, 1)
    assert motion.angles[1] > 20 and motion.angles[2] < -15
    np.testing.assert_allclose(motion.attitude, (0., 0., 0.))
    np.testing.assert_array_equal(motion.position, station.HOME_POSITION)
    motion.set_command('FWD+TURN_R+DOWN')
    advance(motion, 2)
    assert motion.yaw > 0 and motion.pitch < 0 and motion.position[2] < station.HOME_POSITION[2]
    motion.reset_navigation()
    motion.set_command('FWD')
    motion.position[0] = station.FLIGHT_MAX[0] - .02
    advance(motion, 1)
    assert motion.position[0] == station.FLIGHT_MAX[0] and motion.walls == ('+X',)


def verify_window():
    app = QApplication([])
    app.setFont(QFont('Microsoft YaHei UI', 10))
    host = station.MainWindow(auv=True)
    window = host.station
    host.show()
    assert QTest.qWaitForWindowExposed(host)
    host.activateWindow()
    QTest.qWait(150)
    window.frame_timer.stop()
    scene, motion = window.scene, window.motion
    model = scene.auv_model
    np.testing.assert_allclose(np.ptp(model.bounds, axis=1) * station.AUV_LENGTH,
                               (.900, .250, .250), atol=.0001)
    body_bounds = [actor.GetBounds() for actor, _, group in model.parts if group == 0]
    assert abs(max(b[3] for b in body_bounds) * station.AUV_LENGTH * 2 - .160) < .0001
    assert len(model.parts) == 13 and model.triangle_count == 8732 and scene.seabed_enabled
    assert len(scene.thrust_arrows) == 1

    window.toggle_recording()
    QTest.keyPress(window, Qt.Key.Key_W)
    QTest.keyPress(window, Qt.Key.Key_A)
    QTest.keyPress(window, Qt.Key.Key_R)
    assert motion.code == 'FWD+TURN_L+UP'
    advance(motion, 1.5)
    assert motion.rpm[0] > 800 and motion.yaw < 0 and motion.pitch > 0
    scene.apply_motion(motion, 0.)
    pose = station.transform(station.attitude_matrix(*motion.attitude), motion.position)
    for actor, rest, group in model.parts:
        posed = station.pv.array_from_vtkmatrix(actor.GetUserMatrix())
        np.testing.assert_allclose(posed[:3, 3], (pose @ rest)[:3, 3], atol=1e-8)
        assert np.allclose(posed, pose @ rest) == (group == 0)
    window.capture_track_sample(station.perf_counter(), force=True)
    QTest.keyRelease(window, Qt.Key.Key_A)
    QTest.keyRelease(window, Qt.Key.Key_R)
    assert motion.code == 'FWD'
    QTest.keyClick(window, Qt.Key.Key_S)
    QTest.keyRelease(window, Qt.Key.Key_W)
    assert motion.code == 'STOP' and motion.rpm[0] == 0.
    x = motion.position[0]
    advance(motion, .20)
    assert motion.position[0] > x and motion.water_speed > 0.

    window.target_heading.setValue(10)
    window.target_depth.setValue(.10)
    QTest.mouseClick(window.hover_button, Qt.MouseButton.LeftButton)
    assert motion.code == 'CRUISE' and motion.target_heading == 10 and motion.target_depth == .10
    advance(motion, 2)
    QTest.qWait(80)
    assert '$ACK,CRUISE,OK' in window.log.toPlainText()
    assert motion.code == 'CRUISE'
    window.update_readouts()
    for size, file in (((1200, 800), 'auv-simulation.png'), ((920, 690), 'auv-compact.png')):
        host.resize(*size)
        scene.pan_camera(motion.position)
        window.minimap.set_motion(motion)
        scene.fit_viewport()
        scene.apply_motion(motion, 0.)
        scene.view.render()
        QTest.qWait(200)
        assert motion.code == 'CRUISE' and scene.thrust_arrows[0].GetVisibility()
        assert window.home_button.isVisible() and window.target_depth.isVisible()
        assert window.width() == size[0] and window.height() == size[1]
        for button in (*window.buttons.values(), window.hover_button):
            assert button.parentWidget().rect().contains(button.geometry()), button.text()
        assert window.grab().save(str(project / '.runtime' / file))

    QTest.keyClick(window, Qt.Key.Key_Escape)
    assert motion.code == 'STOP' and not motion.rpm.any() and not motion.angles[1:].any()
    window.toggle_recording()
    with TemporaryDirectory() as directory:
        path = Path(directory) / 'auv.csv'
        with patch.object(QFileDialog, 'getSaveFileName', return_value=(str(path), 'CSV')):
            assert window.export_track()
        samples = station.read_track_csv(path, auv=True)
        assert len(samples) == len(window.track)
        moving = next(sample for sample in samples if sample.water_speed > .2 and sample.code == 'FWD+TURN_L+UP')
        window.replace_track(samples)
        window.seek_track(moving.ms)
        np.testing.assert_allclose(window.display_motion.angles, moving.angles)
        assert not window.target_depth.isEnabled()
        window.stop_playback()
        try:
            station.read_track_csv(path)
        except ValueError:
            pass
        else:
            raise AssertionError('AUV track accepted in six-thruster mode')
    window.current_speed_slider.setValue(12)
    window.toggle_recording()
    QTest.mouseClick(window.hover_button, Qt.MouseButton.LeftButton)
    window.frame_timer.start()
    assert motion.code == 'CRUISE' and window.track_start is not None
    handle = host.winId()
    QTest.keyClick(window.vehicle_selector, Qt.Key.Key_Up)
    six_thruster = host.station
    assert six_thruster is not window and not six_thruster.auv and host.winId() == handle
    assert six_thruster.triangle_count == 286_670 and six_thruster.frame_timer.isActive()
    assert not window.isVisible() and not window.frame_timer.isActive()
    assert motion.code == 'STOP' and not motion.rpm.any()
    assert window.track_start is None and window.track_dirty and len(window.track) > 1
    old_position = motion.position.copy()
    old_track = tuple(window.track)

    six_thruster.current_speed_slider.setValue(23)
    six_thruster.toggle_recording()
    QTest.keyPress(six_thruster.scene.view, Qt.Key.Key_W)
    assert six_thruster.motion.code == 'FWD'
    QTest.keyClick(six_thruster.vehicle_selector, Qt.Key.Key_Down)
    assert host.station is window and host.winId() == handle
    assert not six_thruster.frame_timer.isActive() and window.frame_timer.isActive()
    assert six_thruster.motion.code == 'STOP' and not six_thruster.held_inputs
    assert six_thruster.motion.current_speed == .23 and window.motion.current_speed == .12
    assert all(current is previous for current, previous in zip(window.track, old_track, strict=True))
    np.testing.assert_array_equal(motion.position, old_position)
    QTest.keyRelease(window.scene.view, Qt.Key.Key_W)

    window.toggle_playback()
    QTest.keyClick(window.vehicle_selector, Qt.Key.Key_Up)
    assert window.replay_sample is not None and window.play_origin is None
    assert host.station is six_thruster
    QTest.keyClick(six_thruster.vehicle_selector, Qt.Key.Key_Down)
    assert host.station is window and window.replay_sample is not None
    window.stop_playback()
    QTest.qWait(100)
    assert host.grab().save(str(project / '.runtime' / 'vehicle-switch.png'))

    buttons = QMessageBox.StandardButton
    with patch.object(QMessageBox, 'question', side_effect=[buttons.Discard, buttons.Cancel]) as confirm:
        assert not host.close() and confirm.call_count == 2
    assert host.isVisible() and window.frame_timer.isActive()
    with TemporaryDirectory() as directory:
        auv_path = Path(directory) / 'auv.csv'
        six_path = Path(directory) / 'xiaohailong.csv'
        with (patch.object(QMessageBox, 'question', return_value=buttons.Save),
              patch.object(QFileDialog, 'getSaveFileName', side_effect=[(str(auv_path), 'CSV'), (str(six_path), 'CSV')])):
            assert host.close()
        assert len(station.read_track_csv(auv_path, auv=True)) == len(window.track)
        assert len(station.read_track_csv(six_path)) == len(six_thruster.track)
    assert not (window.frame_timer.isActive() or six_thruster.frame_timer.isActive())
    app.quit()
    print('AUV controls, GLB, CSV, single-window switching, separate tracks and close confirmation passed')


if __name__ == '__main__':
    verify_guidance()
    verify_window()
