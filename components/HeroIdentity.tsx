"use client";

import Image from "next/image";
import {useEffect,useRef,type PointerEvent} from "react";
import {siPython,siReact,siPostgresql,siGit} from "simple-icons";
import {profile} from "../data/portfolio";
import {heroPortrait} from "../data/developer";

const technologies=[
  {name:"Python",icon:siPython,position:"python"},
  {name:"React",icon:siReact,position:"react"},
  {name:"PostgreSQL",icon:siPostgresql,position:"sql"},
  {name:"Git",icon:siGit,position:"git"},
] as const;

export default function HeroIdentity(){
  const root=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const element=root.current;
    if(!element)return;
    const observer=new IntersectionObserver(([entry])=>{element.toggleAttribute("data-visible",entry.isIntersecting)});
    observer.observe(element);
    return()=>observer.disconnect();
  },[]);
  function reset(){
    root.current?.style.setProperty("--scene-x","0px");
    root.current?.style.setProperty("--scene-y","0px");
  }
  function move(event:PointerEvent<HTMLDivElement>){
    if(event.pointerType!=="mouse"||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    const rect=event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--scene-x",((event.clientX-rect.left)/rect.width-.5)*18+"px");
    event.currentTarget.style.setProperty("--scene-y",((event.clientY-rect.top)/rect.height-.5)*18+"px");
  }
  return <div className="hero-portrait-scene" ref={root} onPointerMove={move} onPointerLeave={reset}>
    <div className="hero-portrait-stage">
      <div className="identity-orbit" aria-hidden="true">
        <svg viewBox="0 0 500 440" preserveAspectRatio="none">
          <ellipse cx="250" cy="220" rx="196" ry="158" transform="rotate(-24 250 220)"/>
          <ellipse cx="250" cy="220" rx="177" ry="193" transform="rotate(36 250 220)"/>
          <path d="M70 95H145L198 155 M422 101H361L313 161 M80 338H133L200 290 M422 330H369L311 279" className="identity-links"/>
          <g className="identity-points"><circle cx="70" cy="95" r="3"/><circle cx="422" cy="101" r="3"/><circle cx="80" cy="338" r="3"/><circle cx="422" cy="330" r="3"/></g>
        </svg>
      </div>
      <div className="identity-portrait-halo" aria-hidden="true"/>
      <figure className="identity-portrait">
        <div className="identity-photo">
          <Image src={heroPortrait.src} alt={profile.name} width={heroPortrait.width} height={heroPortrait.height} preload unoptimized/>
        </div>
        <figcaption><span>{profile.name}</span><span>AI &amp; Data Science</span></figcaption>
      </figure>
      {technologies.map(({name,icon,position},index)=><div className={"identity-tech identity-tech-"+position} key={name} style={{"--identity-delay":index*-.65+"s"} as React.CSSProperties}>
        <div className="identity-tech-content"><svg viewBox="0 0 24 24" aria-hidden="true" fill={"#"+icon.hex}><path d={icon.path}/></svg><span>{name}</span></div>
      </div>)}
      <div className="identity-code" aria-hidden="true"><span className="code-symbol">&lt;/&gt;</span><code><span>def</span> build(idea):<br/> &nbsp;<span>return</span> learn(idea)</code></div>
      <span className="identity-coordinate" aria-hidden="true">+</span>
    </div>
  </div>
}
