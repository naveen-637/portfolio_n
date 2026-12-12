"use client";

import {useEffect,useRef} from "react";
import Image from "next/image";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {codingProfiles} from "../data/developer";

export function CodingProfiles(){
  const root=useRef<HTMLElement>(null);
  useEffect(()=>{
    const element=root.current;
    if(!element)return;
    const observer=new IntersectionObserver(([entry])=>{element.toggleAttribute("data-visible",entry.isIntersecting)});
    observer.observe(element);
    if(matchMedia("(prefers-reduced-motion: reduce)").matches)return()=>observer.disconnect();
    gsap.registerPlugin(ScrollTrigger);
    const ctx=gsap.context(()=>{
      gsap.from(".dock-item",{opacity:.25,y:14,stagger:.06,duration:.52,ease:"power2.out",scrollTrigger:{trigger:element,start:"top 90%",once:true}});
    },element);
    return()=>{ctx.revert();observer.disconnect()};
  },[]);
  return <section ref={root} className="section coding-dock-section paper" id="coding" aria-labelledby="coding-title">
    <div className="dock-intro">
      <h2 id="coding-title">Beyond <em>the code.</em></h2>
      <p>Problem solving &amp; competitive programming</p>
    </div>
    <ul className="coding-dock" aria-label="Coding profiles">
      {codingProfiles.map((platform,index)=><li className="dock-item" key={platform.name} style={{"--platform-color":platform.color,"--dock-delay":index*-.45+"s"} as React.CSSProperties}>
        <a className="dock-link magnetic-link" href={platform.url} target="_blank" rel="noopener noreferrer" aria-label={"View "+platform.name+" profile"} title={"View "+platform.name+" profile"}>
          <span className={"dock-icon"+(platform.name==="GitHub"?" dock-icon-dark":"")}>
            <Image unoptimized src={"/brands/"+(platform.icon.endsWith(".png")?platform.icon:platform.icon+".svg")} alt="" width={44} height={44}/>
          </span>
          <span className="dock-name">{platform.name}</span>
        </a>
      </li>)}
    </ul>
  </section>
}
