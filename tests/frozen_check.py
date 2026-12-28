"""Offline end-to-end smoke test executed by Xiaohailong.exe --self-test DIR."""
import json
from pathlib import Path
from time import perf_counter
import traceback

from PySide6.QtCore import QTimer
from PySide6.QtWidgets import QApplication


def start(window, directory):
    out = Path(directory)
    out.mkdir(exist_ok=True, parents=True)
    deadline = perf_counter() + 55
    results = []
    app = QApplication.instance()
    app.setQuitOnLastWindowClosed(False)

    def finish(error=None):
        report = dict(views=results, error=error)
        (out / 'self-test.json').write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding='utf-8')
        window.close()
        app.exit(1 if error else 0)

    def check():
        try:
            if window.start_error or perf_counter() > deadline:
                return finish(window.start_error or 'UI timeout')
            panel = window.station
            if not window.view_rect or not panel.fps or not panel.isVisible() or panel.auv != bool(len(results)):
                QTimer.singleShot(120, check)
                return
            name = 'auv' if panel.auv else 'six'
            if panel.x() <= 0 or panel.x() + panel.width() != window.surface.width():
                return finish('Sidebar and viewport geometry mismatch')
            frame = panel.scene.view.grabFramebuffer()
            if not panel.scene.seabed_enabled or frame.isNull():
                return finish('3D viewport did not load')
            # Sample open water away from the hull. A failed shader can leave a flat render.
            x = frame.width() // 5
            if abs(frame.pixelColor(x, frame.height() // 10).blue()
                   - frame.pixelColor(x, frame.height() // 2).blue()) < 20:
                return finish('Missing water gradient')
            if panel.motion.code not in ('CRUISE', 'HOVER'):
                window.web.page().runJavaScript("document.querySelector('#auto')?.click()")
                QTimer.singleShot(500, check)
                return
            if not any('$ACK,' in line for line in panel.log):
                return finish('No command acknowledgment')
            if not window.grab().save(str(out / (name + '.png'))):
                return finish('Cannot write capture')
            results.append(dict(vehicle=name, triangles=panel.triangle_count, mode=panel.motion.code, fps=panel.fps))
            if len(results) == 2:
                return finish()
            window.web.page().runJavaScript("document.querySelector('#vehicle').click()")
            QTimer.singleShot(400, lambda: window.web.page().runJavaScript(
                "document.querySelectorAll('#choices .option')[1].click()"))
            QTimer.singleShot(900, check)
        except Exception:
            finish(traceback.format_exc())

    QTimer.singleShot(1000, check)
