"use client";
import {useState, useRef, useEffect} from "react";
import {ArrowUpRight, Copy, Check} from "lucide-react";
import Image from "next/image";
import {profile} from "../data/portfolio";
import {socialProfiles as links} from "../data/developer";
export default function ContactLinks(){
 const [copied,setCopied]=useState(false),[failed,setFailed]=useState(false);
 const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
 useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current)},[]);
 async function copy(){
  try {await navigator.clipboard.writeText(profile.email);setCopied(true);setFailed(false);}
  catch {setFailed(true);setCopied(false);}
  if(timer.current)clearTimeout(timer.current);
  timer.current=setTimeout(()=>{setCopied(false);setFailed(false)},2600);
 }
 return <>
 <div className="contact-email-row"><a className="email-link" href={'mailto:'+profile.email}>{profile.email}<ArrowUpRight size={22}/></a><button type="button" className="copy-email" onClick={copy} aria-label={copied?"Email copied":"Copy email address"}>{copied?<Check size={19}/>:<Copy size={19}/>}<span>{copied?"Copied":"Copy"}</span></button></div>
 <span className="copy-feedback" role="status">{failed?"Copy unavailable. Select the email address manually.":copied?"Email copied to clipboard.":""}</span>
 <div className="contact-profiles">{links.map(([name,url,brand])=><a className={"social-link magnetic-link social-"+brand} key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name+" profile"} title={name}><span className="social-icon"><Image unoptimized className="contact-brand" src={'/brands/'+brand+'.svg'} alt="" width={24} height={24}/></span><span className="social-label">{name}</span></a>)}</div>
 </>;
}
