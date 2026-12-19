"use client";

import {useEffect,type MouseEvent} from "react";

const storageKey="portfolio:return:";
const restoreKey="portfolio:restore";
type ReturnPosition={url:string;scroll:number;destination:string};

function readPosition(key:string):ReturnPosition|null{
  try{
    const record=JSON.parse(sessionStorage.getItem(key)||"null");
    if(!record||typeof record.url!=="string"||!Number.isFinite(record.scroll)||record.scroll<0||typeof record.destination!=="string")return null;
    const origin=new URL(record.url,location.origin);
    return origin.origin===location.origin?record:null;
  }catch{return null}
}

function normalClick(event:MouseEvent<HTMLAnchorElement>|globalThis.MouseEvent){
  return event.button===0&&!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey;
}

export default function NavigationMemory(){
  useEffect(()=>{
    function capture(event:globalThis.MouseEvent){
      if(!normalClick(event)||!(event.target instanceof Element))return;
      const link=event.target.closest("a");
      if(!link||link.hasAttribute("download")||(link.target&&link.target!=="_self"))return;
      const target=new URL(link.href,location.href);
      if(target.origin!==location.origin||target.pathname===location.pathname)return;
      const isResume=target.pathname==="/resume/";
      const isHomeArchive=location.pathname==="/"&&["/projects/","/certifications/","/achievements/"].includes(target.pathname);
      if(!isResume&&!isHomeArchive)return;
      const dialogScroll=link.closest("dialog")?.dataset.returnScroll;
      const scroll=dialogScroll===undefined?window.scrollY:Number(dialogScroll);
      const position:ReturnPosition={url:location.pathname+location.search+location.hash,scroll,destination:target.pathname};
      try{sessionStorage.setItem(storageKey+target.pathname,JSON.stringify(position))}catch{}
    }
    function restore(){
      const record=readPosition(restoreKey);
      if(!record||new URL(record.url,location.origin).pathname!==location.pathname)return;
      try{sessionStorage.removeItem(restoreKey)}catch{}
      // Give the browser its native history restoration first, then correct any difference.
      requestAnimationFrame(()=>requestAnimationFrame(()=>{
        if(Math.abs(window.scrollY-record.scroll)>1)window.scrollTo({top:record.scroll,behavior:"instant"});
      }));
    }
    document.addEventListener("click",capture,true);
    window.addEventListener("pageshow",restore);
    restore();
    return()=>{
      document.removeEventListener("click",capture,true);
      window.removeEventListener("pageshow",restore);
    };
  },[]);
  return null;
}

export function ReturnLink({fallback="/",className="archive-back"}:{fallback?:string;className?:string}){
  function goBack(event:MouseEvent<HTMLAnchorElement>){
    if(!normalClick(event))return;
    const record=readPosition(storageKey+location.pathname);
    if(!record||record.destination!==location.pathname||!document.referrer)return;
    const previous=new URL(document.referrer);
    const origin=new URL(record.url,location.origin);
    if(previous.origin!==location.origin||previous.pathname!==origin.pathname)return;
    event.preventDefault();
    try{
      sessionStorage.setItem(restoreKey,JSON.stringify(record));
      sessionStorage.removeItem(storageKey+location.pathname);
    }catch{}
    history.back();
  }
  return <a className={className} href={fallback} onClick={goBack}>Back to portfolio</a>;
}
