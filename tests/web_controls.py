"""Qt WebEngine helpers for the desktop integration tests."""
from time import perf_counter
from PySide6.QtTest import QTest


def wait(condition, timeout=8):
    end = perf_counter() + timeout
    while not condition():
        if perf_counter() > end:
            raise AssertionError('Timed out waiting for the station UI')
        QTest.qWait(15)


class Controls:
    def __init__(self, host):
        self.host = host
        wait(lambda: host.view_rect is not None and host.station.isVisible())

    def js(self, source):
        results = []
        self.host.web.page().runJavaScript(source, results.append)
        wait(lambda: bool(results))
        return results[0]

    def sync(self):
        self.host.publish()
        QTest.qWait(95)

    def click(self, selector):
        assert self.js(f"""(() => {{
          const el=document.querySelector('{selector}');
          if(!el||el.disabled) return false;
          el.click();
          return true;
        }})()"""), selector
        QTest.qWait(100)

    def field(self, name, value):
        self.js(f"""(() => {{
          const el=document.getElementById('{name}');
          el.focus();
          Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(el,'{value}');
          el.dispatchEvent(new Event('input', {{bubbles:true}}));
        }})()""")
        self.js(f"""document.getElementById('{name}').dispatchEvent(
          new KeyboardEvent('keydown', {{key:'Enter', bubbles:true}}))""")
        self.js(f"document.getElementById('{name}').blur()")
        QTest.qWait(100)
        assert self.host.station.snapshot()[name] == value, (name, value, self.host.station.snapshot()[name])

    def switch(self, auv):
        self.click('#vehicle')
        self.click('#choices .option:nth-child(' + ('2' if auv else '1') + ')')
        wait(lambda: self.host.station.auv == auv)
        self.sync()

    def camera(self, index):
        self.js(f"""document.querySelectorAll('[aria-label="相机视角"] [role=radio]')[{index}].click()""")
        QTest.qWait(100)

    def check_layout(self):
        self.sync()
        assert self.js("""['.pad','#scene','#record','#live','#open','#export','.area','#flow','#map','#log']
          .every(id=>{let r=document.querySelector(id).getBoundingClientRect();
          return r.width>0 && r.height>0 && r.left>=0 && r.top>=0 && r.right<=innerWidth && r.bottom<=innerHeight+1})"""), self.js(
            "JSON.stringify([...document.querySelectorAll('#scene,#map,#log,#export')].map(n=>[n.id,n.getBoundingClientRect().bottom,innerHeight]))")
        assert self.host.surface.rect().contains(self.host.station.geometry())
