import {useId, useLayoutEffect, useRef, type ReactNode} from 'react'
import {Button} from './affectui/button-clean'
import {send} from './bridge'

const paths={
  waves:'M2 6q2.5-3 5 0t5 0 5 0 5 0M2 12q2.5-3 5 0t5 0 5 0 5 0M2 18q2.5-3 5 0t5 0 5 0 5 0',
  log:'M4 4h16v16H4zM8 9l3 3-3 3m5 0h3',
  arrow:'M3 12h17m-6-6 6 6-6 6',
  pilot:'M12 2 21 21 12 17 3 21Z',
  tunings:'M4 7h8m4 0h4M4 17h3m4 0h9M16 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M11 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  telemetry:'M2 12h5l3-8 4 16 3-8h5',
  voyage:'M4 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0M8 17h9a3 3 0 0 0 0-6H7a3 3 0 0 1 0-6h9M16 5a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
  up:'m6 15 6-6 6 6',down:'m6 9 6 6 6-6'
}

export function SymbolIcon({name}:{name:keyof typeof paths}){
  return <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>
}

type Props={
  name:'pilot'|'tunings'|'telemetry'|'voyage'
  title:string, summary:ReactNode, children:ReactNode, quick?:ReactNode
  open:boolean, change:(open:boolean)=>void
}

// Both faces stay mounted so the chart, input drafts and scroll position survive folding.
export function FloatingIsland({name,title,summary,children,quick,open,change}:Props){
  const id=useId()
  const root=useRef<HTMLElement>(null)
  const face=useRef<HTMLDivElement>(null)
  const body=useRef<HTMLDivElement>(null)
  useLayoutEffect(()=>{
    const shell=root.current!, current=(open?body:face).current!
    const resize=()=>{
      shell.style.width=current.offsetWidth+'px'
      shell.style.height=current.offsetHeight+'px'
    }
    resize()
    const observer=new ResizeObserver(resize)
    observer.observe(current)
    return ()=>observer.disconnect()
  },[open])
  function toggle(){
    const keyboard=root.current?.contains(document.activeElement)&&document.activeElement?.matches(':focus-visible')
    change(!open)
    if(keyboard)requestAnimationFrame(()=>root.current?.querySelector<HTMLButtonElement>(open?'.unfold':'.fold-back')?.focus({preventScroll:true}))
  }
  return <section data-float ref={root} aria-label={title} className={'floating '+name+(open?' expanded':'')}
    onKeyDown={e=>{
      if(open&&e.key==='Escape'&&!e.defaultPrevented&&!document.querySelector(':popover-open')){
        e.stopPropagation()
        toggle()
      }
    }}>
    <div className="face" ref={face} inert={open}>
      <button className="unfold" aria-label={'展开'+title} aria-expanded={open} aria-controls={id} onClick={toggle}>
        <SymbolIcon name={name}/><b>{title}</b>{summary}<SymbolIcon name="up"/>
      </button>
      {quick}
    </div>
    <div className="inside" ref={body} id={id} inert={!open}>
      <Button className="fold-back" size="sm" variant="ghost" aria-label={'收起'+title} aria-expanded={open}
        aria-controls={id} onClick={toggle}><SymbolIcon name="down"/></Button>
      {children}
    </div>
  </section>
}

export function Viewport({onResize}:{onResize:(layout:{narrow:boolean,compact:boolean})=>void}){
  useLayoutEffect(()=>{
    const scene=document.querySelector('#scene')!
    const floating=[...document.querySelectorAll<HTMLElement>('[data-float],.island .shell')]
    let covered=false,release:number|undefined,frame=0,previous=''
    function bounds(){
      frame=0
      const areas=[...floating,...document.querySelectorAll<HTMLElement>('.ui-tipc')]
        .filter(el=>getComputedStyle(el).visibility!=='hidden').map(el=>{
        const r=el.getBoundingClientRect()
        if(el.tagName==='ASIDE')return [0,0,r.width,r.height].map(Math.round)
        return [Math.floor(r.left)-12,Math.floor(r.top)-12,Math.ceil(r.width)+25,Math.ceil(r.height)+25]
      })
      const key=JSON.stringify(areas)
      if(key!==previous){send('islands',areas);previous=key}
    }
    function schedule(){if(!frame)frame=requestAnimationFrame(bounds)}
    function position(){
      const {x,y,width,height}=scene.getBoundingClientRect()
      onResize({narrow:width<1500,compact:height<=775})
      send('viewport',[x,y,width,height].map(Math.round))
      bounds()
    }
    function overlay(){
      const next=!!document.querySelector('dialog[open],.island .open,#vehicle[aria-expanded=true],[role=listbox]:not(#choices):popover-open')
      if(next){
        window.clearTimeout(release)
        release=undefined
        if(!covered){covered=true;send('overlay',true)}
      }else if(covered&&release===undefined){
        const moving=document.querySelector('.island .shell')?.getAnimations().some(a=>a instanceof CSSTransition&&a.transitionProperty==='height')
        release=window.setTimeout(()=>{release=undefined;covered=false;bounds();send('overlay',false)},moving?560:220)
      }
      schedule()
    }
    const observer=new MutationObserver(overlay)
    observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['open','class','aria-expanded']})
    const size=new ResizeObserver(schedule)
    floating.forEach(el=>size.observe(el))
    document.addEventListener('toggle',overlay,true)
    window.addEventListener('resize',position)
    position()
    return ()=>{
      window.clearTimeout(release)
      cancelAnimationFrame(frame)
      size.disconnect()
      observer.disconnect()
      document.removeEventListener('toggle',overlay,true)
      window.removeEventListener('resize',position)
    }
  },[onResize])
  return <div id="scene"/>
}
