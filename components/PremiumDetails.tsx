"use client";
import {useEffect,useRef,useState} from "react";
import BrandSymbol from "./BrandSymbol";
import {siPython,siReact,siNodedotjs,siMongodb,siPostgresql,siGit,siPandas,siNextdotjs} from "simple-icons";
const technologies=[
 [siPython,"Python","Data analysis, automation and AI"],[siReact,"React","Interactive user interfaces"],
 [siNodedotjs,"Node.js","Backend application development"],[siMongodb,"MongoDB","Document-oriented data"],
 [siPostgresql,"PostgreSQL","Relational databases"],[siGit,"Git","Version control"],[siPandas,"Pandas","Data processing"],[siNextdotjs,"Next.js","Full-stack web applications"]
] as const;
export function TechnologyConstellation(){
 const [selected,setSelected]=useState(0);const root=useRef<HTMLDivElement>(null);
 useEffect(()=>{const node=root.current;if(!node)return;const io=new IntersectionObserver(([e])=>node.toggleAttribute("data-visible",e.isIntersecting));io.observe(node);return()=>io.disconnect()},[]);
 return <div ref={root} className="tech-constellation"><span className="micro">Technology constellation</span><div className="constellation-orbit">
 <svg className="constellation-lines" viewBox="0 0 320 180" aria-hidden="true">{technologies.map((_,i)=>{const a=i*Math.PI/4;return <line key={i} x1="160" y1="90" x2={(160+110*Math.cos(a)).toFixed(3)} y2={(90+64*Math.sin(a)).toFixed(3)}/>})}<ellipse cx="160" cy="90" rx="110" ry="64"/></svg>
 <div className="constellation-center" aria-hidden="true"><BrandSymbol/></div>
 {technologies.map(([icon,name],i)=><button type="button" key={name} className="constellation-node" aria-label={name} aria-pressed={selected===i} onMouseEnter={()=>setSelected(i)} onFocus={()=>setSelected(i)} onClick={()=>setSelected(i)} style={{"--node-x":(50+34.4*Math.cos(i*Math.PI/4))+"%","--node-y":(50+35.6*Math.sin(i*Math.PI/4))+"%","--node-delay":i*.23+"s"} as React.CSSProperties}><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#172c65" d={icon.path}/></svg></button>)}</div>
 <div className="constellation-caption"><strong>{technologies[selected][1]}</strong><span>{technologies[selected][2]}</span></div></div>
}
export function IntroLoader(){
 const [visible,setVisible]=useState(true),[loaded,setLoaded]=useState(false);
 useEffect(()=>{let alive=true;const finish=()=>{if(!alive)return;setLoaded(true);document.dispatchEvent(new Event("portfolio:ready"))};if(document.readyState==="complete")finish();else window.addEventListener("load",finish,{once:true});const timer=window.setTimeout(finish,3500);return()=>{alive=false;window.removeEventListener("load",finish);clearTimeout(timer)}},[]);
 useEffect(()=>{if(!loaded)return;const timer=setTimeout(()=>setVisible(false),matchMedia("(prefers-reduced-motion: reduce)").matches?0:450);return()=>clearTimeout(timer)},[loaded]);
 return visible?<div className={"intro-loader"+(loaded?" is-loaded":"")} aria-hidden="true"><span className="loader-logo"><BrandSymbol/><span className="loader-name">Digital Core</span></span><span className="loader-track"><i/></span><span className="micro">{loaded?"Ready":"Loading portfolio"}</span></div>:null
}
