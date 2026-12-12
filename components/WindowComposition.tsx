'use client'
import dynamic from 'next/dynamic'
import {useEffect,useRef,useState} from 'react'
import {performMoves, type Tile} from '../reference/movingWindows'
const FloatingWindow=dynamic(()=>import('./ReferenceLayers').then(m=>m.FloatingWindow),{ssr:false,loading:()=> <div className="reference-window-field"><div className="window-still"/></div>})
export const Backdrop=dynamic(()=>import('./ReferenceLayers').then(m=>m.Backdrop),{ssr:false})
export const FluidLayer=dynamic(()=>import('./ReferenceLayers').then(m=>m.FluidLayer),{ssr:false})
const layouts={
 desktop:{cols:8,rows:3,positions:[[0,1],[1,1],[2,0],[3,0],[3,1],[4,1],[5,2],[6,1],[6,2],[7,0]]},
 mobile:{cols:4,rows:4,positions:[[0,0],[1,1],[2,0],[2,2],[3,1],[0,2],[1,3],[3,3]]}
}
export default function WindowComposition(){
 const [mobile,setMobile]=useState(false), root=useRef<HTMLDivElement>(null), mask=useRef<SVGSVGElement>(null), tiles=useRef<(SVGRectElement|null)[]>([])
 useEffect(()=>{const m=matchMedia('(max-width:700px)');const update=()=>setMobile(m.matches);update();m.addEventListener('change',update);return()=>m.removeEventListener('change',update)},[])
 const layout=mobile?layouts.mobile:layouts.desktop
 const w=100/layout.cols,h=100/layout.rows
 useEffect(()=>{
   if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
   let stopped=false,kill:(()=>void)|undefined, timer:ReturnType<typeof setTimeout>;
   const state:Tile[]=layout.positions.map(([x,y],index)=>({index,x:x*w,y:y*h}))
   import('gsap').then(({gsap})=>{
     if(stopped)return
     let timeline:gsap.core.Timeline|null=null, visible=true
     const advance=()=>{
       if(stopped)return
       if(!visible||document.hidden){timer=setTimeout(advance,1000);return}
       timeline=gsap.timeline({onComplete:()=>{timer=setTimeout(advance,700)}})
       for(const {index,x,y} of performMoves(state,w,h,layout.cols,layout.rows)){
         timeline.to(tiles.current[index],{attr:{x,y},duration:1.05,ease:'power2.inOut'},0)
       }
       if(!timeline.duration())timer=setTimeout(advance,400)
     }
     timer=setTimeout(advance,1300)
     const enter=()=>{gsap.to(mask.current,{opacity:0,duration:.75,ease:'power2.inOut'})}
     const leave=()=>{gsap.to(mask.current,{opacity:1,duration:.65,ease:'power2.inOut'})}
     const element=root.current;const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting});if(element)io.observe(element);element?.addEventListener('pointerenter',enter);element?.addEventListener('pointerleave',leave)
     kill=()=>{io.disconnect();timeline?.kill();gsap.killTweensOf(mask.current);element?.removeEventListener('pointerenter',enter);element?.removeEventListener('pointerleave',leave)}
   })
   return()=>{stopped=true;clearTimeout(timer);kill?.()}
 },[layout,w,h])
 return <div className="window-composition" ref={root} aria-hidden="true">
  <FloatingWindow/>
  <svg ref={mask} className="window-mask" viewBox="0 0 100 100" preserveAspectRatio="none">
   <defs><mask id="np-windows"><rect width="100" height="100" fill="white"/><rect x={mobile?3:17} y={mobile?12:1} width={mobile?94:66} height={mobile?76:98} fill="black"/>{layout.positions.map(([x,y],i)=><rect key={i} ref={el=>{tiles.current[i]=el}} x={x*w} y={y*h} width={w+.05} height={h+.05} fill="black"/>)}</mask></defs>
   <rect width="100" height="100" fill="var(--paper)" mask="url(#np-windows)"/>
  </svg>
 </div>
}
