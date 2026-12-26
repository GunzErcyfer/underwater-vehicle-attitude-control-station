// UI Lab / Model Picker, Agent Island and KPI Chart, wired to station telemetry.
import {useEffect, useLayoutEffect, useRef, useState, type PointerEvent} from 'react'
import {send, clock, type State} from './bridge'

function useDisclosure() {
  const ref=useRef<HTMLDivElement>(null)
  const [open,setOpen]=useState(false)
  useEffect(()=>{
    if(!open) return
    const outside=(e:Event)=>{ if(!ref.current?.contains(e.target as Node)) setOpen(false) }
    function escape(e:KeyboardEvent) {
      if(e.key==='Escape') {
        setOpen(false)
        ref.current?.querySelector('button')?.focus()
      }
    }
    document.addEventListener('pointerdown',outside,true)
    document.addEventListener('focusin',outside)
    document.addEventListener('keydown',escape)
    return ()=>{
      document.removeEventListener('pointerdown',outside,true)
      document.removeEventListener('focusin',outside)
      document.removeEventListener('keydown',escape)
    }
  },[open])
  return {ref,open,setOpen}
}

const vehicles=[
  {id:'6',name:'小海龙（六桨）',desc:'六桨 · 定点悬停',bars:[2,4,0]},
  {id:'A',name:'回转体 AUV',desc:'单桨 · 定向定深',bars:[1,0,4]},
]
const labels=['平推桨','斜桨','舵面']
const glyph=(d:string)=><svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none"
  stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round"><path d={d}/></svg>

function VehicleName({name}:{name:string}) {
  const [shown,setShown]=useState(name)
  const leaving=shown!==name
  useEffect(()=>{
    if(!leaving)return
    const timer=setTimeout(()=>setShown(name),matchMedia('(prefers-reduced-motion: reduce)').matches?0:240)
    return ()=>clearTimeout(timer)
  },[name,leaving])
  return <span className="name"><span key={shown} className={leaving?'out':'in'}
    onAnimationEnd={e=>{if(leaving&&e.animationName==='swap-out')setShown(name)}}>{shown}</span></span>
}

function PickerSettings({s}:{s:State}) {
  const follow=s.camera!=='fixed'
  const last=useRef('follow')
  useEffect(()=>{if(follow)last.current=s.camera},[s.camera,follow])
  return <div className="prefs">
    <button className="toggle" role="switch" aria-checked={follow} onClick={()=>send('camera',follow?'fixed':last.current)}>
      {glyph('M3 6h12v12H3zM15 10l6-3v10l-6-3')}跟随航行器<span className="mini"/>
    </button>
    <div className="fold" inert={!follow}>
      <div><div className="effort">相机视角<div className="modes">
        <span className="thumb" style={{transform:s.camera==='chase'?'translateX(100%) translateX(4px)':'translateX(0)'}}/>
        <button aria-pressed={s.camera==='follow'} onClick={()=>send('camera','follow')}>位置跟随</button>
        <button aria-pressed={s.camera==='chase'} onClick={()=>send('camera','chase')}>第三人称</button>
      </div></div></div>
    </div>
    <button className="toggle" role="switch" aria-checked={s.seabed} disabled={!!s.seabedError} onClick={()=>send('seabed',!s.seabed)}>
      {glyph('M2 7q2-3 5 0t5 0 5 0 5 0M2 12q2-3 5 0t5 0 5 0 5 0M2 17q2-3 5 0t5 0 5 0 5 0')}海底场景<span className="mini"/>
    </button>
  </div>
}

export function ModelPicker({s}:{s:State}) {
  return <MetricPicker items={vehicles} headings={labels} title="航行器" index={Number(s.auv)}
    select={i=>send('vehicle',!!i)} caption={v=>v.bars.map((n,i)=>
      <span key={i}>{i>0&&' · '}{labels[i]} <b>{n}</b></span>)}>
    <PickerSettings s={s}/>
  </MetricPicker>
}

type Choice=typeof vehicles[number] & {fallback?:string}
type PickerProps={
  items:Choice[],headings:string[],title:string,index:number,select:(i:number)=>void,
  caption:(item:Choice)=>React.ReactNode,children:React.ReactNode
}

export function MetricPicker({items,headings,title,index,select,caption,children}:PickerProps) {
  const {ref,open,setOpen}=useDisclosure()
  const [over,hover]=useState(-1)
  const [keyboard,setKeyboard]=useState(false)
  const active=over<0?index:over
  function focus(i:number) {
    hover(i)
    requestAnimationFrame(()=>ref.current?.querySelectorAll<HTMLElement>('[role=option]')[i]?.focus())
  }
  function choose(i:number) {
    setOpen(false)
    ref.current?.querySelector('button')?.focus()
    if(i!==index) select(i)
  }
  return <div className="picker" ref={ref} onKeyDown={e=>{
    if((e.target as Element).closest('.prefs'))return
    if(['ArrowDown','ArrowUp','Home','End'].includes(e.key)) {
      e.preventDefault()
      setKeyboard(true)
      setOpen(true)
      const step=e.key==='ArrowUp'?-1:1
      focus(e.key==='Home'?0:e.key==='End'?items.length-1:open?(active+step+items.length)%items.length:index)
    } else if(open && ['Enter',' '].includes(e.key)){
      e.preventDefault(); choose(active)
    }
  }}>
    <div className={open?(keyboard?'picker-keyboard':''):'closed'}>
      <button className="trigger" id="vehicle" aria-haspopup="listbox" aria-controls="choices" aria-expanded={open}
        onClick={e=>{setKeyboard(!e.detail);hover(-1);setOpen(!open)}}>
        <span className="mark">{items[index].id}</span><VehicleName name={items[index].name}/>{glyph('m6 10 6 6 6-6')}
      </button>
      <div className="menu" inert={!open}>
        <div className="card">
          <div className="head">{title}<div className="stats">{headings.map(label=><b key={label}>{label}</b>)}</div></div>
          <div id="choices" className={over>=0?'fading':''} role="listbox" aria-label={title} onPointerLeave={()=>hover(-1)}>
            {items.map((v,i)=><div key={v.id} role="option" aria-selected={i===index} tabIndex={i===active?0:-1}
              className={'option'+(active===i&&open?' compare hot':'')}
              onFocus={()=>hover(i)} onPointerMove={()=>hover(i)} onClick={()=>choose(i)}>
              <span className="id"><span className="mark">{v.id}</span><span>
                <b>{v.name}{glyph('m4 12 5 5L20 6')}</b><small>{v.desc}</small></span></span>
              <span className="stats">{v.fallback?<small className="fallback">{v.fallback}</small>:v.bars.map((n,j)=><span key={j} className="bar" aria-label={headings[j]+n}>
                {[0,1,2,3,4].map(k=><i key={k} className={k<n?'lit':''} style={{'--i':k} as React.CSSProperties}/>)}
              </span>)}</span>
            </div>)}
          </div>
        </div>
        {children}
        <div className="foot"><span>{caption(items[active])}</span>
          <span className="tools"><kbd>↑↓</kbd><kbd>↵</kbd></span></div>
      </div>
    </div>
  </div>
}

export function AgentIsland({s,logs}:{s:State,logs:()=>void}) {
  const state=s.recording?'记录中':s.review?s.playing?'回放中':'回放暂停':'实时'
  const name=s.status['当前动作']
  const label=state+' · '+name.split(' · ')[0]
  const timer=s.review||s.recording?clock(s.ms).split('.')[0]:s.speed+'%'
  const running=s.recording||s.playing||(!s.review&&s.action!=='STOP')
  const rows=[['当前动作',name],['航速',s.velocity.toFixed(2)+' 艇长/s'],['水流',s.flow.toFixed(2)+' 艇长/s · '+s.heading+'°']]
  const progress=s.review&&s.end?s.ms/s.end:s.speed/100
  return <ActivityIsland {...{state,label,timer,running,rows,progress}} title="航行状态"
    actions={['指令日志',s.review?'返回实时':'停止']} onFirst={logs} onStop={()=>send(s.review?'live':'stop')}/>
}

type ActivityProps={
  title:string, state:string, label:string, timer:string, running:boolean, rows:string[][],
  progress:number, actions:[string,string], onFirst:()=>void, onStop:()=>void
}

export function ActivityIsland({title,state,label,timer,running,rows,progress,actions,onFirst,onStop}:ActivityProps){
  const {ref,open,setOpen}=useDisclosure()
  const [width,measure]=useState(152)
  const restoreFocus=useRef(false)
  useLayoutEffect(()=>{
    const root=ref.current!
    const size=()=>measure(Math.min(360,root.clientWidth,Math.round(root.querySelector('.measure')!.getBoundingClientRect().width+76)))
    const observer=new ResizeObserver(size)
    observer.observe(root)
    observer.observe(root.querySelector('.measure')!)
    size()
    return ()=>observer.disconnect()
  },[])
  useLayoutEffect(()=>{
    if(restoreFocus.current)ref.current?.querySelector('button')?.focus({preventScroll:true})
    restoreFocus.current=false
  },[open])
  const head=<button className={open?'head':'head pill'} style={open?undefined:{maxWidth:ref.current?.clientWidth}}
      aria-expanded={open} aria-controls={open?'steps':undefined}
      onClick={e=>{restoreFocus.current=e.detail===0&&e.currentTarget===document.activeElement;setOpen(!open)}}>
    <span className="avatar" aria-hidden>{Array.from({length:9},(_,i)=>
      <i key={i} style={{'--i':Math.floor(i/3)+i%3} as React.CSSProperties}/>)}</span>
    <span className="title">{open?title:label}</span>
    {open&&<span className="status">{state}</span>}
    <time>{timer}</time>
    <span className="meter"><svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9">
      <circle cx="8" cy="8" r="6" opacity=".2"/><circle pathLength="100" cx="8" cy="8" r="6" transform="rotate(-90 8 8)" strokeDasharray={progress*100+' 100'}/>
    </svg></span>
  </button>
  return <div className="island" ref={ref} onKeyDown={e=>{if(open&&e.key==='Escape')restoreFocus.current=true}}>
    <div className="wrap"><div className={'shell '+(open?'open ':'')+(running?'working':'')}
      style={{width:open?340:width,height:open?194:36}}>
      {open?<div className="panel" id="steps">
        {head}
        <div className="rows">{rows.map(([l,v],i)=><div key={l} className="row">
          <span className="kind">{running&&!i?
            <svg width="16" height="16" fill="#a651f0">{[4,8,12].map(x=><circle key={x} cx={x} cy="8" r="1.067"/>)}</svg>
            :glyph('m4 12 5 5L20 6')}</span>
          <span className={running&&!i?'running-label':''}>{l}</span>{v&&<span className="detail">{v}</span>}
        </div>)}</div>
        <div className="foot"><button onClick={()=>{setOpen(false);onFirst()}}>{actions[0]}</button>
          <button className="stop" onClick={()=>{onStop();setOpen(false)}}>{actions[1]}</button>
        </div>
      </div>:head}
    </div></div><span aria-hidden className="measure">{label}<time>{timer}</time></span>
  </div>
}

const colors=['#4fb0fe','#ee3e9e','#a651f0','#13b3a0','#a3a3a3']
const speeds=['航速','水流']
export function KpiChart({s}:{s:State}) {
  const data=s.series, range=Math.max(1,(data.at(-1)?.[0]??0)-(data[0]?.[0]??0))
  const seek=!!s.end&&!s.recording
  const limit=Math.max(.6,Math.ceil(Math.max(...data.map(row=>Math.max(row[1],row[2])))*5)/5)
  const time=(v:number)=>s.samples?clock(Math.round(v*range)):(+( (v-1)*range/1000 ).toFixed(1))+' s'
  return <MetricChart data={data} names={speeds} limit={limit} time={time}
    playhead={s.review?s.ms/range:null} seek={seek?f=>send('seek',Math.round(f*s.end)):undefined}
    title={(s.samples?'航迹速度':'实时航速')+' · 艇长/s'}
    headline={current=><>{(s.samples?current?.[1]??0:s.velocity).toFixed(2)}
      <span>水流 {((s.samples?current?.[2]:null)??s.flow).toFixed(2)}</span></>}
    label="航迹回放时间轴" footer={seek?'拖动曲线定位回放':'蓝线为航速，粉线为水流'}/>
}

type ChartProps={
  data:number[][], names:string[], limit:number, time:(v:number)=>string, playhead:number|null,
  seek?:(fraction:number)=>void, title:string, headline:(row:number[]|undefined)=>React.ReactNode,
  label:string, footer:string, tick?:(v:number)=>string, value?:(v:number)=>string, date?:(v:number)=>string
}

export function MetricChart({data,names,limit,time,playhead,seek,title,headline,label,footer,
  tick=v=>String(+v.toFixed(2)),value=v=>v.toFixed(2),date=time}:ChartProps) {
  const [hover,point]=useState<number|null>(null)
  const [width,resize]=useState(320)
  const area=useRef<HTMLDivElement>(null)
  useLayoutEffect(()=>{
    const observer=new ResizeObserver(()=>resize(area.current!.clientWidth))
    observer.observe(area.current!)
    return ()=>observer.disconnect()
  },[])
  const first=data[0]?.[0]??0, last=data.at(-1)?.[0]??first
  const range=Math.max(1,last-first)
  const fraction=(row:number[])=>(row[0]-first)/range
  const at=hover??playhead
  const previous=useRef(0)
  useLayoutEffect(()=>{if(at!==null)previous.current=at},[at])
  const x=at??previous.current
  const row=data.reduce((a,b)=>Math.abs(fraction(a)-x)<Math.abs(fraction(b)-x)?a:b,data[0])
  const current=at===null?data.at(-1):row
  function track(e:PointerEvent<HTMLDivElement>,down=false) {
    if(down)e.preventDefault()
    const rect=e.currentTarget.getBoundingClientRect()
    const f=Math.min(1,Math.max(0,(e.clientX-rect.left)/rect.width))
    point(f)
    if(seek&&(down||e.currentTarget.hasPointerCapture(e.pointerId))) seek(f)
  }
  const series=names.map((name,i)=>({name,color:colors[i],value:row?.[i+1]??0}))
  return <div className="kpi"><section className="panel">
    <header>{title}<div className="row">{headline(current)}</div></header>
    <div className={'area'+(row&&at!==null?' show':'')} ref={area} tabIndex={0} role="slider" aria-label={label}
      aria-valuemin={0} aria-valuemax={range} aria-valuenow={Math.round(x*range)} aria-valuetext={time(x)}
      onPointerDown={e=>{if(e.button===0){e.currentTarget.setPointerCapture(e.pointerId);track(e,true)}}}
      onPointerMove={e=>track(e)} onPointerLeave={()=>point(null)} onPointerCancel={()=>point(null)}
      onFocus={e=>{if(e.target.matches(':focus-visible'))point(playhead??0)}} onBlur={()=>point(null)}
      onKeyDown={e=>{
        if(e.key==='Escape'){point(null);return}
        const ms=({Home:0,End:range,ArrowLeft:x*range-100,ArrowRight:x*range+100,PageDown:x*range-1000,PageUp:x*range+1000} as Record<string,number>)[e.key]
        if(ms==null) return
        e.preventDefault()
        const v=Math.max(0,Math.min(range,Math.round(ms)))
        point(v/range)
        seek?.(v/range)
      }}>
      <div className="grid">{[limit,limit/2,0].map((n,i)=><i key={i} style={{top:i*50+'%'}}><span>{tick(n)}</span></i>)}</div>
      <svg className="plot" viewBox="0 0 600 120" preserveAspectRatio="none" fill="none" aria-hidden>
        {names.map((name,i)=><polyline key={name} points={data.map(r=>fraction(r)*600+','+(120-120*r[i+1]/limit)).join(' ')}
          stroke={colors[i]} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke"/>)}
      </svg>
      <div className="marker">
        <div className="guide" style={{left:x*100+'%'}}/>
        {series.map(r=><i key={r.name} className="dot" style={{background:r.color,left:x*100+'%',top:100-r.value/limit*100+'%'}}/>)}
      </div>
      <div className="tip" aria-hidden={!row||hover===null} data-flip={x*width+174>width&&x>.5||undefined}
        style={{left:x*100+'%'}}>
        <b>{date(x)}</b>{series.sort((a,b)=>b.value-a.value).map(r=><div key={r.name} className="row">
          <i style={{background:r.color}}/><span>{r.name}</span>{value(r.value)}</div>)}
      </div>
    </div>
    <div className="dates"><span>{time(0)}</span><span>{time(.5)}</span><span>{time(1)}</span></div>
    <footer>{footer}</footer>
  </section></div>
}
