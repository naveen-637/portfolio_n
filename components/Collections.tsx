"use client";
import {useEffect,useLayoutEffect,useRef,useState} from "react";
import Link from "next/link";
import {gsap} from "gsap";

import {ArrowUpRight, X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut} from "lucide-react";
import {projects,certificates,achievements,featured,featuredLimits,ordered,type Achievement,type Certificate} from "../data/portfolio";
import TechTags from "./TechTags";

type Kind="projects"|"certifications"|"achievements";
type Item={id:string;title:string;category:string;description:string;images:string[];date?:string;issuer?:string;href?:string;verify?:string|null;repo?:string|null;demo?:string;stack?:string[];pdf?:string;location?:string};
function certificate(c:Certificate):Item{return {id:c.id,title:c.title,category:c.category,description:c.issuer,issuer:c.issuer,date:c.date,images:[c.image],verify:c.verify,pdf:c.pdf}}
function achievement(a:Achievement):Item{return {id:a.id,title:a.title,category:a.category,description:a.summary,date:a.date,images:a.photos?.length?a.photos:[a.image],verify:a.certificate,location:a.location}}
function entries(kind:Kind,onlyFeatured:boolean):Item[]{
 if(kind==="projects")return (onlyFeatured?featured(projects,featuredLimits.projects):ordered(projects)).map(p=>({id:p.slug,title:p.title,category:p.category,description:p.summary,images:p.images?.length?p.images:[p.image],href:"/projects/"+p.slug+"/",stack:p.stack,repo:p.repo,demo:p.demo,date:p.completionDate||p.year}));
 if(kind==="certifications")return (onlyFeatured?featured(certificates,featuredLimits.certificates):ordered(certificates)).map(certificate);
 return (onlyFeatured?featured(achievements,featuredLimits.achievements):ordered(achievements)).map(achievement);
}
export default function Collections({kind,onlyFeatured=false}:{kind:Kind;onlyFeatured?:boolean}){
 const [query,setQuery]=useState(""),[category,setCategory]=useState("All"),[active,setActive]=useState<Item|null>(null),[photo,setPhoto]=useState(0),[zoom,setZoom]=useState(1);
 const grid=useRef<HTMLDivElement>(null),dialog=useRef<HTMLDialogElement>(null),touch=useRef(0),trigger=useRef<HTMLElement|null>(null);
 const items=entries(kind,onlyFeatured),categories=["All",...new Set(items.map(i=>i.category))],shown=items.filter(i=>(category==="All"||category===i.category)&&[i.title,i.category,i.description,i.issuer,i.stack?.join(" ")].join(" ").toLowerCase().includes(query.toLowerCase()));
 function change(fn:()=>void){fn()}
 useLayoutEffect(()=>{if(!grid.current||onlyFeatured||matchMedia("(prefers-reduced-motion: reduce)").matches)return;const ctx=gsap.context(()=>{gsap.fromTo(".collection-image,.collection-copy",{opacity:.45,clipPath:"inset(3% 0 3% 0)"},{opacity:1,clipPath:"inset(0)",duration:.35,stagger:.025,overwrite:"auto",clearProps:"opacity,clipPath"})},grid);return()=>ctx.revert()},[query,category,onlyFeatured]);
 function open(item:Item){trigger.current=document.activeElement as HTMLElement;setActive(item);setPhoto(0);setZoom(1)}
 useEffect(()=>{if(active&&!dialog.current?.open){dialog.current?.showModal();document.dispatchEvent(new Event("portfolio:modal-scroll"))}},[active]);
 function close(){dialog.current?.close();setActive(null);trigger.current?.focus();document.dispatchEvent(new Event("portfolio:modal-scroll"))}
 function move(n:number){if(!active)return;setPhoto(p=>(p+n+active.images.length)%active.images.length);setZoom(1)}
 return <div className={"collection "+kind+(onlyFeatured?" featured-collection":"")}>
 {!onlyFeatured&&<div className="collection-tools"><label>Search <input type="search" value={query} placeholder={"Search "+kind} onChange={e=>change(()=>setQuery(e.target.value))}/></label><div className="collection-filters" aria-label="Filter category">{categories.map(c=><button key={c} aria-pressed={category===c} onClick={()=>change(()=>setCategory(c))}>{c}</button>)}</div><p role="status">{shown.length} {kind}</p></div>}
 <div className="collection-grid" ref={grid}>{shown.map((item,i)=><article className="collection-card" key={item.id} data-flip-id={item.id} style={{"--collection-order":i} as React.CSSProperties}>
 {item.href?<Link className="collection-image" href={item.href}><img src={item.images[0]} alt={item.title} loading="lazy"/></Link>:<button className="collection-image" aria-label={"Preview "+item.title} onClick={()=>open(item)}><img src={item.images[0]} alt={item.title} loading="lazy"/><span className="collection-expand"><ZoomIn size={20}/></span></button>}
 <div className="collection-copy"><p className="eyebrow">{item.category}{item.date?" / "+item.date:""}</p><h3>{item.title}</h3><p>{item.description}</p>{item.location&&<p>{item.location}</p>}{item.stack&&<TechTags items={item.stack}/>}<div className="collection-actions">{item.href&&<Link href={item.href}>Case study <ArrowUpRight size={16}/></Link>}{item.repo&&<a href={item.repo} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16}/></a>}{item.demo&&<a href={item.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={16}/></a>}{item.verify&&<a href={item.verify} target="_blank" rel="noreferrer">{kind==="achievements"?"Supporting certificate":"Verify credential"} <ArrowUpRight size={16}/></a>}{item.pdf&&<a href={item.pdf} target="_blank" rel="noreferrer">Open PDF</a>}{item.images.length>1&&<button onClick={()=>open(item)}>{item.images.length} photographs</button>}</div></div></article>)}</div>
 {!shown.length&&<p>No matching entries.</p>}
 <dialog className="collection-dialog" ref={dialog} aria-label={active?.title||"Media preview"} data-lenis-prevent onCancel={e=>{e.preventDefault();close()}} onClose={()=>{setActive(null);document.dispatchEvent(new Event("portfolio:modal-scroll"))}} onKeyDown={e=>{if(e.key==="ArrowLeft")move(-1);if(e.key==="ArrowRight")move(1)}}>{active&&<><div className="collection-dialog-bar"><strong>{active.title}</strong><button onClick={close} aria-label="Close preview"><X/></button></div><div className="collection-preview" onTouchStart={e=>{touch.current=e.touches[0].clientX}} onTouchEnd={e=>{const delta=e.changedTouches[0].clientX-touch.current;if(Math.abs(delta)>50)move(delta<0?1:-1)}}><img src={active.images[photo]} alt={active.title+" — image "+(photo+1)} style={{width:zoom*100+"%",maxWidth:"none"}}/></div><div className="collection-dialog-controls"><button onClick={()=>move(-1)} aria-label="Previous image" disabled={active.images.length<2}><ChevronLeft/></button><span>{photo+1} / {active.images.length}</span><button onClick={()=>move(1)} aria-label="Next image" disabled={active.images.length<2}><ChevronRight/></button><button onClick={()=>setZoom(z=>Math.max(1,z-.25))} aria-label="Zoom out"><ZoomOut/></button><button onClick={()=>setZoom(z=>Math.min(3,z+.25))} aria-label="Zoom in"><ZoomIn/></button><button onClick={()=>setZoom(1)}>Reset</button></div></>}</dialog>
 </div>
}
