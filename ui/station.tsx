import {useRef, useState, type PointerEvent} from 'react'
import {createRoot} from 'react-dom/client'
import {Badge} from './affectui/badge-clean'
import {Button} from './affectui/button-clean'
import {Card, CardHeader, CardContent, CardFooter} from './affectui/card-clean'
import {CodeBlock} from './affectui/code-block-clean'
import {Dialog} from './affectui/dialog-clean'
import {Kbd} from './affectui/kbd-clean'
import {NumberInput} from './affectui/number-input-clean'
import {ScrollArea} from './affectui/scroll-area-clean'
import {SegmentedControl} from './affectui/segmented-control-clean'
import {Select} from './affectui/select-clean'
import {Separator} from './affectui/separator-clean'
import {Switch} from './affectui/switch-clean'
import {Tooltip} from './affectui/tooltip-clean'
import {FloatingIsland, SymbolIcon, Viewport} from './islands'
import {AgentIsland, ModelPicker, KpiChart} from './pro'
import {clock, connect, send, type State, type Prompt} from './bridge'

const camera=[{label:'跟随',value:'follow'},{label:'第三人称',value:'chase'},{label:'全景',value:'fixed'}]
const drives=[
  ['TURN_L','左转','A'],['FWD','前进','W'],['TURN_R','右转','D'],
  ['UP','上浮','R','空格'],['BWD','后退','S'],['DOWN','下潜','F','Shift']
]

function Sidebar({s,logs}:{s:State,logs:()=>void}) {
  const keys=[
    [s.auv?'前进 / 停桨':'前进 / 后退','W','S'],['左转 / 右转','A','D'],
    ['上浮 / 下潜','R','F'],['停止','esc'],['回起点','home']
  ]
  return <aside data-float aria-label="全局设置与操作说明">
    <header><SymbolIcon name="waves"/><h1>小海龙</h1><Badge>仿真</Badge></header>
    <section>
      <h2>航行器</h2>
      <ModelPicker s={s}/>
    </section>
    <section>
      <h2>相机视角</h2>
      <SegmentedControl options={camera} fullWidth size="sm" aria-label="相机视角" variant="tray" value={s.camera} onChange={v=>send('camera',v)}/>
      <p>{s.camera==='chase'?'拖动环绕艇身，滚轮缩放。':'拖动旋转，滚轮缩放，中键平移。'}</p>
      <Switch id="seabed" label="水下环境" placement="end" checked={s.seabed} onChange={e=>send('seabed',e.currentTarget.checked)}/>
    </section>
    <Separator/>
    <section>
      <h2>操作快捷键</h2>
      <dl>{keys.map(([title,...codes])=><div key={title}>
        <dt>{title}</dt><dd>{codes.map(code=><Kbd key={code} size="md" keys={code}/>)}</dd>
      </div>)}</dl>
    </section>
    <section className="legend">
      <h2>画面说明</h2>
      <div><SymbolIcon name="arrow"/>橙色箭头表示推力</div>
      <div><SymbolIcon name="arrow"/>白色箭头表示水流</div>
    </section>
    <footer><Button variant="secondary" onClick={logs}><SymbolIcon name="log"/>指令日志</Button></footer>
  </aside>
}

function Controls({s,compact}:{s:State,compact:boolean}) {
  const active=s.action.split('+')
  const auto=['CRUISE','HOVER'].includes(s.action)
  function drive(code:string,id:string) {
    if(s.auv&&code==='BWD') send('stop')
    else send('press',[id,code])
  }
  function down(code:string,e:PointerEvent<HTMLButtonElement>) {
    if(e.button!==0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drive(code,'ptr'+e.pointerId)
  }
  return <Card>
    <CardHeader icon={<SymbolIcon name="pilot"/>} title="航行控制" action={<Switch label={s.auv?'巡航':'悬停'} placement="end" id="auto"
      checked={auto} disabled={s.review} onChange={e=>send('auto',e.currentTarget.checked)}/>}/>
    <CardContent>
      <div className="pad">
        {drives.map(([code,caption,key,alt])=>{
          const immediate=s.auv&&code==='BWD'
          const title=immediate?'停桨':caption
          return <Tooltip key={code} content={immediate?'停桨滑行':'按住'+title+'，松开停止'} shortcut={alt?key+' / '+alt:key}>
            <Button size={compact?'sm':'lg'} id={code} variant={active.includes(code)?'primary':'secondary'} disabled={s.review}
              onPointerDown={e=>down(code,e)} onLostPointerCapture={e=>send('release','ptr'+e.pointerId)}
              onKeyDown={e=>{if(e.key==='Enter'&&!e.repeat)drive(code,'enter')}}
              onKeyUp={e=>{if(e.key==='Enter')send('release','enter')}} onBlur={()=>send('release','enter')}>
              {title} <Kbd keys={key}/>
            </Button>
          </Tooltip>
        })}
      </div>
      <div className="pair actions">
        <Button size={compact?'sm':'md'} variant="destructive" id="stop" disabled={s.review} onPointerDown={()=>send('stop')}
          onClick={e=>{if(!e.detail)send('stop')}}>停止 <Kbd keys="esc"/></Button>
        <Button size={compact?'sm':'md'} variant="ghost" id="home" disabled={s.review} onClick={()=>send('home')}>回起点 <Kbd keys="home"/></Button>
      </div>
    </CardContent>
  </Card>
}

function Settings({s}:{s:State}){
  function field(id:'flow'|'heading'|'depth'|'targetHeading'|'speed',label:string,unit:string,min:number,max:number,step=1) {
    return <div className="field"><label htmlFor={id}>{label}</label>
      <NumberInput size="sm" id={id} aria-label={label} locale="zh-CN" min={min} max={max} unit={unit} step={step}
      formatOptions={{minimumFractionDigits:step<1?2:0}} disabled={s.review||(id==='speed'&&s.action==='HOVER')}
      value={s[id]} onValueChange={v=>{if(v!==null)send(id,v)}}/></div>
  }
  return <Card>
    <CardHeader title="航行参数" icon={<SymbolIcon name="tunings"/>}/>
    <CardContent className="settings">
      {field('speed',s.auv?'主桨油门':'指令速度','%',10,100)}
      {s.auv&&<>
        {field('targetHeading','目标航向','°',0,359)}
        {field('depth','目标深度','m',s.minDepth,s.maxDepth,.05)}
      </>}
      {field('flow','水流速度 · 艇长/s','',0,.5,.01)}
      {field('heading','流向','°',0,359)}
    </CardContent>
  </Card>
}

function MapView({s}:{s:State}) {
  return <svg id="map" viewBox="-9 -9 192 126" role="img" aria-label="俯视小地图，右为正 X，上为正 Y">
    <defs><pattern id="mesh" width="17.4" height="18" patternUnits="userSpaceOnUse">
      <path d="M17.4 0H0V18" fill="none" stroke="#dfe5ea"/></pattern></defs>
    <rect width="174" height="108" fill="#f7f9fb"/>
    <rect width="174" height="108" fill="url(#mesh)" stroke="#ced6dd"/>
    {['-X','+X','-Y','+Y'].map((wall,i)=>s.walls.includes(wall)&&<path key={wall}
      d={['M0 0V108','M174 0V108','M0 108H174','M0 0H174'][i]} stroke="#e79013" strokeWidth="3"/>)}
    <circle cx="87" cy="54" r="4" fill="none" stroke="#93a2b2" strokeWidth="1.6"/>
    <path id="position" transform={'translate('+s.x*174+' '+s.y*108+') rotate('+s.yaw+')'}
      d="M11 0 -7 -7 -4 0 -7 7Z" fill="#3384f7" stroke="white" strokeWidth="1.25"/>
  </svg>
}

function Boundary({s}:{s:State}) {
  const boundary=s.status['航行边界']
  return <Badge tone={boundary==='—'?'success':'warning'} dot>{boundary==='—'?'航区内':boundary}</Badge>
}

function Status({s,logs}:{s:State,logs:()=>void}) {
  return <Card>
    <CardHeader icon={<SymbolIcon name="telemetry"/>} title={s.review?'回放状态':'实时状态'} action={<Boundary s={s}/>}/>
    <CardContent>
      <ScrollArea className="readings" aria-label="状态读数"><dl>{Object.entries(s.status).filter(([k])=>!['航行边界','渲染帧率'].includes(k)).map(([k,v])=>
        <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></ScrollArea>
    </CardContent>
    <Separator/>
    <CardFooter>
      <div className="maprow">
        <MapView s={s}/>
        <div className="maptext">
          <span>+X →　+Y ↑</span>
          <span>{s.auv?'对水 '+s.water.toFixed(2)+' m/s':'航速 '+s.velocity.toFixed(2)+' 艇长/s'}</span>
          <Button variant="secondary" id="log" onClick={logs}>指令日志</Button>
        </div>
      </div>
    </CardFooter>
    <Separator/>
    <div className="stats-line" title="橙色箭头为仿真推力">{s.triangles} 个三角面<span>{s.status['渲染帧率']}</span></div>
  </Card>
}

function RecordButton({s,quick=false}:{s:State,quick?:boolean}) {
  return <Button id={quick?'quick-record':'record'} size={quick?'sm':'md'} variant={s.recording?'destructive':'primary'}
    disabled={s.review} onClick={()=>send('record')}>{s.recording?'结束记录':'开始记录'}</Button>
}

function Track({s}:{s:State}) {
  return <Card className="track">
    <CardHeader icon={<SymbolIcon name="voyage"/>} title="航迹" action={<Badge live={s.recording||s.playing} tone={s.recording?'danger':s.review?'info':'neutral'}>
      {s.recording?'记录中':s.review?s.playing?'回放中':'已暂停':s.dirty?'未导出':s.samples?s.samples+' 个采样点':'未记录'}</Badge>}/>
    <KpiChart s={s}/>
    <CardContent className="transport">
      <div className="line">
        <span>{clock(s.ms)} / {clock(s.end)}</span>
        <div className="events">
          <Select id="events" size="sm" aria-label="航迹事件" options={s.events} value={null}
            disabled={!s.events.length||s.recording} placeholder={s.events.length?'跳转事件':'无事件'} onChange={v=>send('seek',+v)}/>
        </div>
      </div>
      <div className="playback">
        <RecordButton s={s}/>
        <Button id="play" variant="secondary" disabled={s.samples<2||s.recording} onClick={()=>send('play')}>{s.playing?'暂停':'回放'}</Button>
        <Button id="live" variant="secondary" disabled={!s.review} onClick={()=>send('live')}>返回实时</Button>
      </div>
    </CardContent>
    <Separator/>
    <CardFooter><Button id="open" variant="ghost" disabled={s.review||s.recording} onClick={()=>send('open')}>打开 CSV</Button>
      <Button id="export" variant="ghost" disabled={!s.samples||s.recording} onClick={()=>send('export')}>导出 CSV</Button>
    </CardFooter>
  </Card>
}

function Station({s,p,answer}:{s:State,p:Prompt|null,answer:(result:string)=>void}) {
  const [logs,setLogs]=useState(false)
  const [panels,setPanels]=useState({pilot:true,tunings:false,telemetry:false})
  const [voyage,setVoyage]=useState(false)
  const [{narrow,compact},setLayout]=useState({narrow:true,compact:innerHeight<=775})
  function side(name:keyof typeof panels) {
    return {name,open:panels[name]&&!(narrow&&voyage),change:(open:boolean)=>{
      if(narrow)setVoyage(false)
      setPanels(previous=>({...previous,[name]:open}))
    }}
  }
  const showLogs=()=>setLogs(true)
  const last=useRef<Prompt|null>(null)
  if(p)last.current=p
  const question=p??last.current
  if(s.error)return <Dialog open title="无法载入模型" description={s.error} closeButton={false} closeOnBackdrop={false}/>
  return <>
    <Sidebar s={s} logs={showLogs}/>
    <main>
      <Viewport onResize={setLayout}/>
      <AgentIsland s={s} logs={showLogs}/>
      <div className="port">
        <FloatingIsland {...side('tunings')} title="航行参数" summary={<span>{s.speed}%</span>}>
          <Settings s={s} key={String(s.auv)}/>
        </FloatingIsland>
        <FloatingIsland {...side('pilot')} title="航行控制" summary={<span>{s.status['当前动作'].split(' · ')[0]}</span>}>
          <Controls s={s} compact={compact} key={String(s.auv)}/>
        </FloatingIsland>
      </div>
      <div className="starboard">
        <FloatingIsland {...side('telemetry')} title={s.review?'回放状态':'实时状态'} summary={<>
            <span>{s.velocity.toFixed(2)} 艇长/s</span>
            <Boundary s={s}/>
          </>}>
          <Status s={s} logs={showLogs}/>
        </FloatingIsland>
      </div>
      <div className="keel">
        <FloatingIsland name="voyage" title="航迹" open={voyage} change={setVoyage}
          summary={<span>{clock(s.ms||s.end)}</span>}
          quick={<RecordButton s={s} quick/>}>
          <Track s={s}/>
        </FloatingIsland>
      </div>
    </main>
    <Dialog open={logs} onOpenChange={setLogs} title="指令日志" description="虚拟回环 · 最近 600 条，最新报文在前" closeLabel="关闭">
      <CodeBlock filename="TX / RX" maxHeight="48vh" wrap code={s.log.slice().reverse().join('\n')||'操作后显示发送报文与回执'}/>
    </Dialog>
    <Dialog open={!!p} title={question?.title} description={question?.text} closeLabel="关闭" closeOnBackdrop={false}
      onOpenChange={open=>{if(!open&&p)answer('cancel')}} footer={<>
        <Button id="cancel" variant="secondary" onClick={()=>answer('cancel')}>{question?.mode==='notice'?'知道了':'取消'}</Button>
        {question?.mode==='save'&&<><Button variant="ghost" id="discard" onClick={()=>answer('discard')}>放弃保存</Button>
          <Button id="save" onClick={()=>answer('save')}>导出 CSV</Button></>}
        {question?.mode==='overwrite'&&<Button variant="destructive" id="overwrite" onClick={()=>answer('overwrite')}>覆盖</Button>}
      </>}/>
  </>
}

document.addEventListener('focusin',e=>send('editing',!!(e.target as Element).closest(
  'input,[role=slider],[role=radio],[role=option],[role=combobox]')))
document.addEventListener('focusout',()=>send('editing',false))

const root=createRoot(document.getElementById('root')!)
let state:State, prompt:Prompt|null=null
function refresh(){root.render(<Station s={state} p={prompt} answer={answer}/>)}
function answer(choice:string){prompt=null;refresh();send('answer',choice)}
connect(s=>{state=s;refresh()},p=>{prompt=p;refresh()})
