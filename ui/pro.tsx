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
  const {ref,open,setOpen}=useDisclosure()
  const [over,hover]=useState(-1)
  const index=Number(s.auv), active=over<0?index:over
  function focus(i:number) {
    hover(i)
    requestAnimationFrame(()=>ref.current?.querySelectorAll<HTMLElement>('[role=option]')[i]?.focus())
  }
  function choose(i:number) {
    setOpen(false)
    ref.current?.querySelector('button')?.focus()
    if(i!==index) send('vehicle',!!i)
  }
  return <div className="picker" ref={ref} onKeyDown={e=>{
    if((e.target as Element).closest('.prefs'))return
    if(['ArrowDown','ArrowUp','Home','End'].includes(e.key)) {
      e.preventDefault()
      setOpen(true)
      focus(e.key==='Home'?0:e.key==='End'?1:open?1-active:index)
    } else if(open && ['Enter',' '].includes(e.key)){
      e.preventDefault(); choose(active)
    }
  }}>
    <div className={open?'':'closed'}>
      <button className="trigger" id="vehicle" aria-haspopup="listbox" aria-controls="choices" aria-expanded={open}
        onClick={()=>{hover(-1);setOpen(!open)}}>
        <span className="mark">{vehicles[index].id}</span><VehicleName name={vehicles[index].name}/>{glyph('m6 10 6 6 6-6')}
      </button>
      <div className="menu" inert={!open}>
        <div className="card">
          <div className="head">航行器<div className="stats">{labels.map(label=><b key={label}>{label}</b>)}</div></div>
          <div id="choices" className={over>=0?'fading':''} role="listbox" aria-label="航行器" onPointerLeave={()=>hover(-1)}>
            {vehicles.map((v,i)=><div key={v.id} role="option" aria-selected={i===index} tabIndex={i===active?0:-1}
              className={'option '+(active===i&&open?'compare ':'')+(active===i&&open?'hot':'')}
              onFocus={()=>hover(i)} onPointerMove={()=>hover(i)} onClick={()=>choose(i)}>
              <span className="id"><span className="mark">{v.id}</span><span>
                <b>{v.name}{glyph('m4 12 5 5L20 6')}</b><small>{v.desc}</small></span></span>
              <span className="stats">{v.bars.map((n,j)=><span key={j} className="bar" aria-label={labels[j]+n}>
                {[0,1,2,3,4].map(k=><i key={k} className={k<n?'lit':''} style={{'--i':k} as React.CSSProperties}/>)}
              </span>)}</span>
            </div>)}
          </div>
        </div>
        <PickerSettings s={s}/>
        <div className="foot"><span>{vehicles[active].bars.map((n,i)=>
          <span key={i}>{i>0&&' · '}{labels[i]} <b>{n}</b></span>)}</span>
          <span className="tools"><kbd>↑↓</kbd><kbd>↵</kbd></span></div>
      </div>
    </div>
  </div>
}

export function AgentIsland({s,logs}:{s:State,logs:()=>void}) {
  const {ref,open,setOpen}=useDisclosure()
  const [width,measure]=useState(152)
  const state=s.recording?'记录中':s.review?s.playing?'回放中':'回放暂停':'实时'
  const name=s.status['当前动作']
  const label=state+' · '+name.split(' · ')[0]
  const timer=s.review||s.recording?clock(s.ms).split('.')[0]:s.speed+'%'
  const running=s.recording||s.playing||(!s.review&&s.action!=='STOP')
  const restoreFocus=useRef(false)
  useLayoutEffect(()=>{
    const root=ref.current!
    const size=()=>measure(Math.min(360,root.clientWidth,Math.ceil(root.querySelector('.measure')!.getBoundingClientRect().width+77)))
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
  const rows=[['当前动作',name],['航速',s.velocity.toFixed(2)+' 艇长/s'],['水流',s.flow.toFixed(2)+' 艇长/s · '+s.heading+'°']]
  const progress=s.review&&s.end?s.ms/s.end:s.speed/100
  const head=<button className={open?'head':'head pill'} style={open?undefined:{width}}
      aria-expanded={open} aria-controls={open?'steps':undefined}
      onClick={()=>{restoreFocus.current=true;setOpen(!open)}}>
    <span className="avatar" aria-hidden>{Array.from({length:9},(_,i)=>
      <i key={i} style={{'--i':Math.floor(i/3)+i%3} as React.CSSProperties}/>)}</span>
    <span className="title" title={label}>{open?'航行状态':label}</span>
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
          <span className={running&&!i?'running-label':''}>{l}</span><span className="detail">{v}</span>
        </div>)}</div>
        <div className="foot"><button onClick={()=>{setOpen(false);logs()}}>指令日志</button>
          <button className="stop" onClick={()=>{send(s.review?'live':'stop');setOpen(false)}}>{s.review?'返回实时':'停止'}</button>
        </div>
      </div>:head}
    </div></div><span aria-hidden className="measure">{label}<time>{timer}</time></span>
  </div>
}

const colors=['#4fb0fe','#ee3e9e']
export function KpiChart({s}:{s:State}) {
  const [hover,point]=useState<number|null>(null)
  const [width,resize]=useState(320)
  const area=useRef<HTMLDivElement>(null)
  useLayoutEffect(()=>{
    const observer=new ResizeObserver(()=>resize(area.current!.clientWidth))
    observer.observe(area.current!)
    return ()=>observer.disconnect()
  },[])
  const data=s.series, first=data[0]?.[0]??0, last=data.at(-1)?.[0]??first
  const range=Math.max(1,last-first), seek=!!s.end&&!s.recording
  const limit=Math.max(.6,Math.ceil(Math.max(...data.map(row=>Math.max(row[1],row[2])))*5)/5)
  const fraction=(row:number[])=>(row[0]-first)/range
  const at=hover??(s.review?s.ms/range:null)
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
    if(seek&&(down||e.currentTarget.hasPointerCapture(e.pointerId))) send('seek',Math.round(f*s.end))
  }
  const time=(v:number)=>s.samples?clock(Math.round(v*range)):(+( (v-1)*range/1000 ).toFixed(1))+' s'
  const series=['航速','水流'].map((name,i)=>({name,color:colors[i],value:row?.[i+1]??0}))
  return <div className="kpi"><section className="panel">
    <header>{s.samples?'航迹速度':'实时航速'} · 艇长/s<div className="row">
      {(s.samples?current?.[1]??0:s.velocity).toFixed(2)}
      <span>水流 {((s.samples?current?.[2]:null)??s.flow).toFixed(2)}</span></div></header>
    <div className={'area'+(row&&at!==null?' show':'')} ref={area} tabIndex={0} role="slider" aria-label="航迹回放时间轴"
      aria-valuemin={0} aria-valuemax={range} aria-valuenow={Math.round(x*range)} aria-valuetext={time(x)}
      onPointerDown={e=>{if(e.button===0){e.currentTarget.setPointerCapture(e.pointerId);track(e,true)}}}
      onPointerMove={e=>track(e)} onPointerLeave={()=>point(null)} onPointerCancel={()=>point(null)}
      onFocus={e=>{if(e.target.matches(':focus-visible'))point(s.ms/range)}} onBlur={()=>point(null)}
      onKeyDown={e=>{
        if(e.key==='Escape'){point(null);return}
        const ms=({Home:0,End:range,ArrowLeft:x*range-100,ArrowRight:x*range+100,PageDown:x*range-1000,PageUp:x*range+1000} as Record<string,number>)[e.key]
        if(ms==null) return
        e.preventDefault()
        const v=Math.max(0,Math.min(range,Math.round(ms)))
        point(v/range)
        if(seek) send('seek',v)
      }}>
      <div className="grid">{[limit,limit/2,0].map((n,i)=><i key={i} style={{top:i*50+'%'}}><span>{+n.toFixed(2)}</span></i>)}</div>
      <svg className="plot" viewBox="0 0 600 120" preserveAspectRatio="none" fill="none" aria-hidden>
        {colors.map((color,i)=><polyline key={color} points={data.map(r=>fraction(r)*600+','+(120-120*r[i+1]/limit)).join(' ')}
          stroke={color} strokeWidth={1.5} strokeLinejoin="round" vectorEffect="non-scaling-stroke"/>)}
      </svg>
      <div className="marker">
        <div className="guide" style={{left:x*100+'%'}}/>
        {series.map(r=><i key={r.name} className="dot" style={{background:r.color,left:x*100+'%',top:100-r.value/limit*100+'%'}}/>)}
      </div>
      <div className="tip" aria-hidden={!row||hover===null} data-flip={x*width+174>width&&x>.5||undefined}
        style={{left:x*100+'%'}}>
        <b>{time(x)}</b>{series.sort((a,b)=>b.value-a.value).map(r=><div key={r.name} className="row">
          <i style={{background:r.color}}/><span>{r.name}</span>{r.value.toFixed(2)}</div>)}
      </div>
    </div>
    <div className="dates"><span>{time(0)}</span><span>{time(.5)}</span><span>{time(1)}</span></div>
    <footer>{seek?'拖动曲线定位回放':'蓝线为航速，粉线为水流'}</footer>
  </section></div>
}
