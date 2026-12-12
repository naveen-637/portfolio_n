"use client";
import {useEffect} from "react";
export default function CaseMotion(){
 useEffect(()=>{let disposed=false,clean:()=>void=()=>{};if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 Promise.all([import("gsap"),import("gsap/ScrollTrigger")]).then(([{gsap},{ScrollTrigger}])=>{if(disposed)return;gsap.registerPlugin(ScrollTrigger);const ctx=gsap.context(()=>{for(const el of document.querySelectorAll(".case-copy section,.case-body aside,.case-footer"))gsap.from(el,{opacity:.4,y:20,duration:.7,ease:"power2.out",scrollTrigger:{trigger:el,start:"top 92%",once:true}})});clean=()=>ctx.revert()}).catch(()=>{});return()=>{disposed=true;clean()}
 },[]);return null;
}
