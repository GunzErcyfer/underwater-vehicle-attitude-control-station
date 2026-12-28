"""Exercise visible QtWebEngine controls, transitions, real mouse capture and modal prompts."""
from pathlib import Path
import sys
import csv
import re
import json

root = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(root))
from control_station import QApplication, MainWindow
from PySide6.QtCore import QPoint, Qt, QTimer
from PySide6.QtTest import QTest
from web_controls import Controls, wait

app = QApplication([])
host = MainWindow()
host.resize(1200, 800)
host.show()
host.activateWindow()
ui = Controls(host)
panel = host.station
out = root / '.runtime'
out.mkdir(exist_ok=True)


def shot(name):
    QTest.qWait(360)
    assert host.grab().save(str(out / ('ui-' + name + '.png')))


def position(selector, fraction=.5):
    return QPoint(*json.loads(ui.js(f"""(()=>{{
      const r=document.querySelector('{selector}').getBoundingClientRect()
      return JSON.stringify([Math.round(r.x+r.width*{fraction}),Math.round(r.y+r.height/2)])
    }})()""")))


def timing(selector, prop):
    return ui.js(f"getComputedStyle(document.querySelector('{selector}')).{prop}")


def check_frames(sequence, selector, field, prop, tolerance=0.0001):
    """Sample WebEngine's own animation timeline at the public demo's 60 Hz ticks."""
    with (root / 'docs' / 'affectui-frames.csv').open(encoding='utf-8', newline='') as f:
        expected = [r['reference'] for r in csv.DictReader(f)
                    if r['sequence'] == sequence and r['target'] == '0' and r['property'] == field]
    assert expected
    frames = json.loads(ui.js(f"""(() => {{
      const el = document.querySelector('{selector}');
      const animations = el.getAnimations();
      const before = animations.map(a => a.currentTime);
      const frames = [];
      try {{
        for (let i=0; i<{len(expected)}; i++) {{
          for (const a of animations) a.currentTime = i*1000/60;
          frames.push(getComputedStyle(el).{prop});
        }}
      }} finally {{
        animations.forEach((a,i) => a.currentTime = before[i]);
      }}
      return JSON.stringify(frames);
    }})()"""))
    def values(value):
        return list(map(float, re.findall(r'-?\d+(?:\.\d+)?(?:e[+-]?\d+)?', value)))
    if selector.startswith('.floating'):
        # The four docks have different travel distances. Compare in physical CSS pixels
        # after applying the reference height progression to each measured interval.
        start, end = values(frames[0])[0], values(frames[-1])[0]
        assert abs(end - start) > 90 and (end > start) == (sequence == 'expand')
        lo, hi = float(expected[0]), float(expected[-1])
        expected = [str(start + (float(h)-lo) * (end-start) / (hi-lo)) for h in expected]
    for i, (ref, got) in enumerate(zip(expected, frames, strict=True)):
        if ref == got:
            continue
        a, b = values(ref), values(got)
        assert a and len(a) == len(b) and max(abs(x-y) for x, y in zip(a, b)) <= tolerance, (
            sequence, field, i, ref, got)


try:
    ui.sync()
    shot('station')
    for dock in ('pilot', 'tunings', 'telemetry', 'voyage'):
        selector = '.floating.' + dock
        for _ in range(2):
            expanded = ui.js(f"document.querySelector('{selector}').classList.contains('expanded')")
            ui.click(selector + (' .fold-back' if expanded else ' .unfold'))
            check_frames('collapse' if expanded else 'expand', selector, 'h', 'height', 0.05)
            QTest.qWait(550)
    ui.check_layout()
    ui.click('#vehicle')
    check_frames('menu', '.picker .menu', 'matrix', 'transform')
    assert timing('.picker .compare .lit', 'animationDuration') == '0.36s'
    assert timing('.picker .compare .lit:nth-child(2)', 'transitionDelay').startswith('0.045s')
    assert timing('#vehicle', 'paddingLeft') == '6px'
    assert timing('.picker .mini', 'width') == '26px'
    assert timing('.picker .fold', 'transitionDuration').startswith('0.42s')
    shot('picker')
    ui.click('.prefs .toggle')
    wait(lambda: panel.snapshot()['camera'] == 'fixed')
    ui.click('.prefs .toggle')
    wait(lambda: panel.snapshot()['camera'] == 'follow')
    ui.click('.prefs .modes button:last-child')
    wait(lambda: panel.snapshot()['camera'] == 'chase')
    ui.click('.prefs .modes button')
    ui.click('.prefs .toggle:last-child')
    wait(lambda: not panel.scene.seabed_enabled)
    ui.click('.prefs .toggle:last-child')
    wait(lambda: panel.scene.seabed_enabled)
    ui.click('#vehicle')
    ui.click('.island .head')
    assert host.covered
    assert timing('.island .shell', 'transitionDuration').startswith('0.56s')
    assert timing('.island .panel', 'animationDuration') == '0.42s'
    assert timing('.island .avatar i', 'borderRadius') == '0.75px'
    check_frames('expand', '.island .shell', 'h', 'height', 0.02)
    shot('island')
    ui.click('.island .head')
    check_frames('collapse', '.island .shell', 'h', 'height', 0.02)
    wait(lambda: not host.covered)
    assert timing('.ui-swc__thumb', 'transitionDuration').startswith('0.26s')
    ui.camera(1)
    assert timing('.ui-segc__pill', 'transitionDuration').startswith('0.22s')
    assert host.web.mask().contains(position("#vehicle"))
    center=panel.geometry().center()
    assert not host.web.mask().contains(center)
    assert host.web.mask().contains(position('#FWD'))
    assert not host.web.isAncestorOf(host.surface.childAt(center))
    old=panel.scene.chase_azimuth
    view=panel.scene.view
    center=view.rect().center()
    QTest.mousePress(view, Qt.MouseButton.LeftButton, pos=center)
    QTest.mouseMove(view, center+QPoint(40,0), 32)
    QTest.mouseRelease(view, Qt.MouseButton.LeftButton, pos=center+QPoint(40,0))
    assert old != panel.scene.chase_azimuth
    ui.click('#seabed')
    assert not panel.scene.seabed_enabled
    ui.click('#seabed')
    assert panel.scene.seabed_enabled
    ui.field('flow', .12)
    ui.click('.tunings .fold-back')
    ui.click('#quick-record')
    QTest.qWait(650)
    host.web.setFocus()
    target = host.web.focusProxy()
    button = Qt.MouseButton.LeftButton
    QTest.mousePress(target, button, pos=position('#FWD'))
    wait(lambda: panel.motion.code == 'FWD')
    QTest.keyPress(target, Qt.Key.Key_D)
    wait(lambda: panel.motion.code == 'FWD+TURN_R')
    QTest.qWait(520)
    QTest.keyRelease(panel.scene.view, Qt.Key.Key_D)
    QTest.mouseRelease(target, button, pos=position('#DOWN'))
    wait(lambda: not panel.held_inputs and panel.motion.code == 'STOP')
    QTest.qWait(420)
    shot('chase')
    ui.click('#quick-record')
    ui.reveal('.area')
    check_frames('kpi-chart-draw', '.kpi .plot', 'clip', 'clipPath')
    QTest.mousePress(target, button, pos=position('.area',.25))
    wait(lambda: panel.replay_sample is not None)
    QTest.mouseMove(target, position('.area',.62), 25)
    QTest.mouseRelease(target, button, pos=position('.area',.62))
    wait(lambda: .58 < panel.track_ms / panel.track[-1].ms < .66)
    assert timing('.kpi .plot', 'animationDuration') == '1.1s'
    assert '0.09s' in timing('.kpi .tip', 'transitionDuration')
    shot('scrub')
    ui.click('#live')
    ui.click('#log')
    wait(lambda: host.covered)
    shot('logs')
    assert ui.js("document.querySelector('dialog').innerText.includes('ACK')")
    ui.js("document.querySelector('dialog button').click()")
    wait(lambda: not host.covered)
    ui.click('aside footer button')
    wait(lambda: host.covered)
    assert ui.js("document.querySelector('dialog').innerText.includes('ACK')")
    ui.js("document.querySelector('dialog button').click()")
    wait(lambda: not host.covered)
    # A close request opens a nested modal event loop. Exercise the actual cancel action.
    def cancel():
        host.web.page().runJavaScript("document.querySelector('#cancel')?.click()")
    QTimer.singleShot(500, cancel)
    QTimer.singleShot(4000, lambda: host.waiting and host.waiting.quit())
    assert not host.close() and host.answer == 'cancel' and panel.track_dirty
    print('Desktop motion timings, viewport, keyboard, mouse capture, chart seek and dialog passed')
finally:
    panel.track_dirty = False
    host.close()
    app.quit()
