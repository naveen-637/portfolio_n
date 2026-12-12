'use client'
import { Canvas } from '@react-three/fiber'
import { Component, Suspense, useEffect, useRef, useState } from 'react'
import Background from '../reference/canvas/background/Background'
import Fluid from '../reference/canvas/fluid/Fluid'
import FloatField from '../reference/canvas/FloatField'
import { useFrame } from '@react-three/fiber'

class Guard extends Component {
 state={failed:false}
 static getDerivedStateFromError(){return {failed:true}}
 componentDidCatch(error){console.warn("Portfolio WebGL layer unavailable",error);this.props.onFail?.()}
 render(){return this.state.failed?null:this.props.children}
}
function Ready({onReady}){const done=useRef(false);useFrame(()=>{if(!done.current){done.current=true;onReady()}});return null}
function useVisible(selector){
 const [visible,setVisible]=useState(true);
 useEffect(()=>{const node=document.querySelector(selector);if(!node)return;let intersect=true;
 const sync=()=>setVisible(intersect&&!document.hidden);
 const io=new IntersectionObserver(([entry])=>{intersect=entry.isIntersecting;sync()},{rootMargin:'120px'});io.observe(node);
 document.addEventListener('visibilitychange',sync);return()=>{io.disconnect();document.removeEventListener('visibilitychange',sync)}
 },[selector]);return visible
}
function useGPU(needsFloat=false){
 const [enabled,setEnabled]=useState(false)
 useEffect(()=>{
  const media=matchMedia('(prefers-reduced-motion: reduce)')
  const probe=document.createElement('canvas');let gpu=false
  try{const ctx=probe.getContext('webgl2');gpu=Boolean(ctx&&(!needsFloat||ctx.getExtension('EXT_color_buffer_float')));ctx?.getExtension('WEBGL_lose_context')?.loseContext()}catch{}
  const update=()=>setEnabled(gpu&&!media.matches)
  update();media.addEventListener('change',update);return()=>media.removeEventListener('change',update)
 },[needsFloat])
 return enabled
}
export function Backdrop(){
 const enabled=useGPU(),visible=useVisible('#contact')
 return <div aria-hidden="true" className="reference-backdrop">{enabled&&<Guard><Canvas frameloop={visible?"always":"never"} dpr={[.65,1]} flat linear gl={{antialias:false,depth:false,stencil:false}}><Background/></Canvas></Guard>}</div>
}
export function FluidLayer(){
 const enabled=useGPU(true), mainRef=useRef(null), [ready,setReady]=useState(false),visible=useVisible('body')
 useEffect(()=>{mainRef.current=document.body},[])
 return <div aria-hidden="true" className="reference-fluid" data-fluid={ready&&enabled?'active':'off'}>{enabled&&<Guard onFail={()=>setReady(false)}><Canvas frameloop={visible?"always":"never"} dpr={[.5,.75]} flat linear gl={{alpha:true,antialias:false,depth:false,stencil:false}}><Fluid mainRef={mainRef}/><Ready onReady={()=>setReady(true)}/></Canvas></Guard>}</div>
}
export function FloatingWindow(){
 const enabled=useGPU(), [ready,setReady]=useState(false),visible=useVisible('#home')
 return <div className="reference-window-field" data-renderer={enabled&&ready?'webgl':'poster'}>
  <div className="window-still" aria-hidden="true" style={{opacity:enabled&&ready?0:1}}/>
  {enabled&&<Guard onFail={()=>setReady(false)}><Canvas frameloop={visible?"always":"never"} dpr={[.7,1.35]} camera={{position:[0,0,12],fov:35}} gl={{alpha:true,antialias:true}}><Background/><Suspense fallback={null}><FloatField/><Ready onReady={()=>setReady(true)}/></Suspense></Canvas></Guard>}
 </div>
}
