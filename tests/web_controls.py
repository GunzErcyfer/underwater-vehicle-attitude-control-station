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

    def reveal(self, selector):
        dock = self.js(f"""(() => {{
          const target = document.querySelector('{selector}')?.closest('.inside[inert]')
          if(!target) return ''
          const name = target.closest('.floating').classList[1]
          target.parentElement.querySelector('.unfold').click()
          return name
        }})()""")
        if dock:
            QTest.qWait(650)
            assert self.js(f"document.querySelector('.{dock}').classList.contains('expanded')")

    def click(self, selector):
        self.reveal(selector)
        assert self.js(f"""(() => {{
          const el=document.querySelector('{selector}');
          if(!el||el.disabled) return false;
          el.click();
          return true;
        }})()"""), selector
        QTest.qWait(100)

    def field(self, name, value):
        self.reveal("#" + name)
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
        before = self.js("Array.from(document.querySelectorAll('.floating.expanded'), e=>e.classList[1]).join(',')")
        for group in (['.pad','#home'], ['#flow','#speed'], ['#map','#log'], ['#record','#live','#open','#export','.area']):
            self.reveal(group[0])
            QTest.qWait(70)
            assert self.js('''(() => {
              const rects = [...document.querySelectorAll('aside,.floating,.island .shell')]
                .map(e=>e.getBoundingClientRect())
              return rects.every((a,i)=>rects.slice(i+1).every(b=>
                a.right<=b.left || a.left>=b.right || a.bottom<=b.top || a.top>=b.bottom))
            })()'''), group
            for selector in group:
                assert self.js(f"""(()=>{{
                  const el=document.querySelector('{selector}'),r=el.getBoundingClientRect()
                  return el.checkVisibility() && r.width>0 && r.height>0 && r.left>=0 && r.top>=0
                    && r.right<=innerWidth+1 && r.bottom<=innerHeight+1
                    && el.closest('.floating').contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))
                }})()"""), selector
        for name in ('voyage', 'telemetry', 'tunings', 'pilot'):
            if self.js(f"document.querySelector('.{name}').classList.contains('expanded')") != (name in before.split(',')):
                self.click('.'+name+(' .unfold' if name in before.split(',') else ' .fold-back'))
        QTest.qWait(650)
        width = self.js("document.querySelector('aside').offsetWidth")
        assert 0 < width < self.host.width() / 3
        assert self.host.surface.rect().adjusted(width, 0, 0, 0) == self.host.station.geometry()
        assert self.js('''(() => {
          const rail = document.querySelector('aside')
          const buttons = rail.querySelectorAll('#vehicle,[role=radio],#seabed,footer button')
          return buttons.length === 6 && [...buttons].every(el=>{
            const r=el.getBoundingClientRect()
            return r.left >= 0 && r.right <= rail.offsetWidth && r.top >= 0 && r.bottom <= innerHeight
          }) && rail.scrollHeight === rail.clientHeight && !rail.querySelector('input[type=number]')
        })()''')
