"use client";
import {useEffect,useRef,useState} from "react";
const modes=["Flow","Orbit","Mesh"] as const;
type Mode=typeof modes[number];
const TAU=Math.PI*2;
function point(i:number,n:number,t:number,mode:number){
 const a=i*2.399963229728653, f=Math.sqrt((i+.5)/n), r=.14+.82*f;
 const x=Math.cos(a)*r,y=Math.sin(a)*r;
 if(mode===1)return [Math.cos(a+t*.18)*r,Math.sin(a+t*.18)*r*.68];
 if(mode===2)return [((i%24)/23*2-1)*.92,((Math.floor(i/24)%14)/13*2-1)*.72+.07*Math.sin(i*.23+t)];
 const theta=a+f*2.8+t*.14;
 return [Math.cos(theta)*r+.14*Math.sin(y*5+t*.5),Math.sin(theta)*r*.65+.10*Math.cos(x*6+t*.4)];
}
export default function SignalField(){
 const [mode,setMode]=useState<Mode>("Flow"),[paused,setPaused]=useState(false),canvas=useRef<HTMLCanvasElement>(null),root=useRef<HTMLDivElement>(null),modeRef=useRef(0),pausedRef=useRef(false),pointer=useRef({x:0,y:0,active:false}),wake=useRef<()=>void>(()=>{});
 useEffect(()=>{modeRef.current=modes.indexOf(mode);wake.current()},[mode]);
 useEffect(()=>{pausedRef.current=paused;wake.current()},[paused]);
 useEffect(()=>{
  const el=canvas.current,container=root.current;if(!el||!container)return;
  const ctx=el.getContext("2d");if(!ctx)return;
  const reduce=matchMedia("(prefers-reduced-motion: reduce)");let raf=0,visible=true,w=0,h=0,last=0,t=0,current=0,target=0,blend=1,disposed=false;
  const low=matchMedia("(max-width: 700px)").matches||(navigator.hardwareConcurrency||8)<=4;
  const count=low?180:336;
  function draw(now:number){
   if(disposed||!ctx||!el||!w||!h)return;
   const dt=Math.min((now-last)/1000||0,.05);last=now;
   if(!pausedRef.current&&!reduce.matches)t+=dt;
   if(target!==modeRef.current){current=target;target=modeRef.current;blend=0}
   blend=reduce.matches?1:Math.min(1,blend+dt*1.8);const eased=blend*blend*(3-2*blend);
   ctx.clearRect(0,0,w,h);
   ctx.fillStyle="#172c65";ctx.fillRect(0,0,w,h);
   const glow=ctx.createRadialGradient(w*.49,h*.46,5,w*.5,h*.5,w*.68);glow.addColorStop(0,"#5366a04a");glow.addColorStop(1,"#172c6500");ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
   ctx.strokeStyle="#f1ece11a";ctx.lineWidth=.65;const grid=Math.max(23,w/18);
   ctx.beginPath();for(let x=0;x<w;x+=grid){ctx.moveTo(x,0);ctx.lineTo(x,h)}for(let y=0;y<h;y+=grid){ctx.moveTo(0,y);ctx.lineTo(w,y)}ctx.stroke();
   const cx=w*.47,cy=h*.49,scale=Math.min(w*.43,h*.62), p=pointer.current;
   // Layered flow contours give the signal field a distinct editorial rhythm.
   for(let k=0;k<7;k++){ctx.beginPath();for(let j=0;j<=75;j++){const u=j/75;const x=w*(.08+.82*u),y=h*(.24+k*.075)+Math.sin(u*6.3+k*.47+t*.32)*h*.08+Math.cos(u*11-k*.51)*h*.025;if(j===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)}ctx.strokeStyle=k===3?"#ff603f32":"#9aafde19";ctx.lineWidth=k===3?1.1:.7;ctx.stroke()}
   const coords:number[][]=[];
   for(let i=0;i<count;i++){
    const a=point(i,count,t,current),b=point(i,count,t,target);let x=cx+(a[0]*(1-eased)+b[0]*eased)*scale,y=cy+(a[1]*(1-eased)+b[1]*eased)*scale;
    if(p.active&&!reduce.matches&&!pausedRef.current){const dx=x-p.x*w,dy=y-p.y*h,dist=Math.hypot(dx,dy),force=Math.max(0,1-dist/130)*21;x+=dx/Math.max(1,dist)*force;y+=dy/Math.max(1,dist)*force}
    coords.push([x,y]);
   }
   for(let i=0;i<count;i++){
    const [x,y]=coords[i],j=(i+13)%count,[nx,ny]=coords[j];const d=Math.hypot(x-nx,y-ny);
    if(d<scale*.32){ctx.strokeStyle=i%11===0?"#ff603f75":"#b5c4ee35";ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(nx,ny);ctx.stroke()}
    ctx.fillStyle=i%17===0?"#ff603f":i%4===0?"#f1ece1":"#a8b7d8";ctx.globalAlpha=i%4===0?.93:.54;ctx.beginPath();ctx.arc(x,y,i%17===0?1.85:1.05,0,TAU);ctx.fill();ctx.globalAlpha=1;
   }
   // A small projected sphere with rotating meridians, not a dedicated 3D canvas.
   const ox=w*.79,oy=h*.21,rr=Math.min(w,h)*.075;ctx.strokeStyle="#aebde993";ctx.lineWidth=.85;
   for(let j=0;j<6;j++){ctx.beginPath();for(let k=0;k<=48;k++){const a=k/48*TAU,b=j*Math.PI/6+t*.32;const X=Math.cos(a)*Math.cos(b),Y=Math.sin(a);const px=ox+rr*X,py=oy+rr*(Y*.88+Math.cos(a)*Math.sin(b)*.28);if(k===0)ctx.moveTo(px,py);else ctx.lineTo(px,py)}ctx.stroke()}
   ctx.fillStyle="#ff603f";ctx.beginPath();ctx.arc(ox+rr*Math.cos(t*.45),oy+rr*Math.sin(t*.45)*.45,2.7,0,TAU);ctx.fill();
   ctx.strokeStyle="#f1ece180";ctx.beginPath();ctx.moveTo(w*.08,h*.83);ctx.lineTo(w*.21,h*.83);ctx.lineTo(w*.25,h*.78);ctx.stroke();ctx.fillStyle="#f1ece1";ctx.font="10px ui-monospace, monospace";ctx.fillText("SIGNAL SPACE",w*.08,h*.89);
  }
  function loop(now:number){raf=0;if(!visible||document.hidden||disposed)return;draw(now);if(!reduce.matches&&(!pausedRef.current||blend<1))raf=requestAnimationFrame(loop)}
  function start(){if(!raf&&visible&&!document.hidden){last=performance.now();raf=requestAnimationFrame(loop)}}
  function stop(){if(raf)cancelAnimationFrame(raf);raf=0}
  function resize(){if(!el||!container||!ctx)return;const r=container.getBoundingClientRect();w=r.width;h=r.height;const dpr=Math.min(devicePixelRatio,low?1.25:1.75);el.width=Math.max(1,Math.round(w*dpr));el.height=Math.max(1,Math.round(h*dpr));ctx.setTransform(dpr,0,0,dpr,0,0);draw(performance.now());el.dataset.ready="true";start()}
  const ro=new ResizeObserver(resize);ro.observe(container);
  const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;visible?start():stop()},{rootMargin:"60px"});io.observe(container);
  const visibility=()=>document.hidden?stop():start();document.addEventListener("visibilitychange",visibility);reduce.addEventListener("change",visibility);
  wake.current=start;resize();return()=>{wake.current=()=>{};disposed=true;stop();ro.disconnect();io.disconnect();document.removeEventListener("visibilitychange",visibility);reduce.removeEventListener("change",visibility)};
 },[]);
 const move=(e:React.PointerEvent<HTMLDivElement>)=>{const r=e.currentTarget.getBoundingClientRect();pointer.current={x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height,active:true}};
 return <div className="signal-module">
  <div className="signal-head"><span><i/> GENERATIVE STUDY / 01</span><span>DATA → FORM</span></div>
  <div ref={root} className="signal-stage" onPointerMove={move} onPointerLeave={()=>{pointer.current.active=false}} onPointerUp={()=>{pointer.current.active=false}} onPointerCancel={()=>{pointer.current.active=false}}>
   <svg className="signal-fallback" viewBox="0 0 600 350" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><pattern id="signal-grid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#5366a0" strokeOpacity=".35"/></pattern></defs><rect width="600" height="350" fill="#172c65"/><rect width="600" height="350" fill="url(#signal-grid)"/>{Array.from({length:180},(_,i)=>{const [x,y]=point(i,180,0,0);return <circle key={i} cx={(282+x*210).toFixed(3)} cy={(172+y*210).toFixed(3)} r={i%17===0?2:1.2} fill={i%17===0?"#ff603f":"#b5c4ee"} opacity={i%4===0?.95:.58}/>})}<g fill="none" stroke="#aebde9" strokeWidth=".8"><circle cx="474" cy="74" r="26"/><ellipse cx="474" cy="74" rx="12" ry="26"/><ellipse cx="474" cy="74" rx="26" ry="10"/></g></svg>
   <canvas ref={canvas} className="signal-canvas" aria-hidden="true"/>
   <div className="signal-caption" aria-hidden="true"><span>FIELD / {String(modes.indexOf(mode)+1).padStart(2,"0")}</span><span>ORIGINAL PROCEDURAL ART</span></div>
  </div>
  <div className="signal-controls"><div className="signal-mode" aria-label="Artwork mode">{modes.map(m=><button key={m} type="button" aria-pressed={mode===m} onClick={()=>setMode(m)}>{m}</button>)}</div><button type="button" className="signal-pause" onClick={()=>setPaused(p=>!p)} aria-pressed={paused}>{paused?"Resume motion":"Pause motion"}</button></div>
  <div className="signal-note"><span>Move across the field to influence its form.</span><span>Interactive study</span></div>
  <div className="signal-index"><span>INPUT <b>Pointer</b></span><svg viewBox="0 0 110 18" aria-hidden="true"><path d="M0 10H18L25 4 34 14 41 7 51 11 59 2 68 15 76 7 85 10H110" fill="none" stroke="currentColor" strokeWidth="1.2"/></svg><span>OUTPUT <b>Form</b></span></div>
 </div>
}
