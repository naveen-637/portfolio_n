"use client";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";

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
 const dialog=useRef<HTMLDialogElement>(null),touch=useRef(0),trigger=useRef<HTMLElement|null>(null),stage=useRef<HTMLDivElement>(null),grid=useRef<HTMLDivElement>(null);
 const items=entries(kind,onlyFeatured),categories=["All",...new Set(items.map(i=>i.category))],shown=items.filter(i=>(category==="All"||category===i.category)&&[i.title,i.category,i.description,i.issuer,i.stack?.join(" ")].join(" ").toLowerCase().includes(query.toLowerCase()));
 function open(item:Item){trigger.current=document.activeElement as HTMLElement;setActive(item);setPhoto(0);setZoom(1)}
 useEffect(()=>{if(active&&!dialog.current?.open){dialog.current?.showModal();document.dispatchEvent(new Event("portfolio:modal-scroll"))}},[active]);
 function close(){dialog.current?.close();setActive(null);trigger.current?.focus();document.dispatchEvent(new Event("portfolio:modal-scroll"))}
 const gallerySize=kind==="certifications"?shown.length:active?.images.length||0;
 const galleryIndex=kind==="certifications"?shown.findIndex(item=>item.id===active?.id):photo;
 function move(n:number){
   if(!active||gallerySize<2)return;
   if(kind==="certifications"){setActive(shown[(galleryIndex+n+gallerySize)%gallerySize]);setPhoto(0)}
   else setPhoto(p=>(p+n+gallerySize)%gallerySize);
   setZoom(1);
   stage.current?.scrollTo(0,0);
 }
 useEffect(()=>{
   if(onlyFeatured||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
   const observer=new IntersectionObserver(entries=>{
     for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add("archive-card-enter");observer.unobserve(entry.target)}}
   },{threshold:.08});
   const cards=grid.current?.querySelectorAll(".collection-card");
   cards?.forEach(card=>{card.classList.remove("archive-card-enter");observer.observe(card)});
   return()=>observer.disconnect();
 },[category,query,onlyFeatured]);
 const CardTitle=onlyFeatured?"h3":"h2";
 return <div className={"collection "+kind+(onlyFeatured?" featured-collection":"")}>
 {!onlyFeatured&&<div className="collection-tools"><label>Search <input type="search" value={query} placeholder={"Search "+kind} onChange={e=>setQuery(e.target.value)}/></label><div className="collection-filters" aria-label="Filter category">{categories.map(c=><button key={c} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}</div><p role="status">{shown.length} {kind}</p></div>}
 <div className="collection-grid" ref={grid}>{shown.map(item=><article className="collection-card" key={item.id}>
 {item.href?<Link className="collection-image" href={item.href}><img src={item.images[0]} alt={item.title} loading="lazy"/></Link>:<button className="collection-image" aria-label={"Preview "+item.title} onClick={()=>open(item)}><img src={item.images[0]} alt={item.title} loading="lazy"/><span className="collection-expand"><ZoomIn size={20}/></span></button>}
 <div className="collection-copy"><p className="eyebrow">{item.category}{item.date?" / "+item.date:""}</p><CardTitle>{item.title}</CardTitle><p>{item.description}</p>{item.location&&<p>{item.location}</p>}{item.stack&&<TechTags items={item.stack}/>}<div className="collection-actions">{item.href&&<Link href={item.href}>Case study <ArrowUpRight size={16}/></Link>}{item.repo&&<a href={item.repo} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16}/></a>}{item.demo&&<a href={item.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={16}/></a>}{item.verify&&<a href={item.verify} target="_blank" rel="noreferrer">{kind==="achievements"?"Supporting certificate":"Verify credential"} <ArrowUpRight size={16}/></a>}{item.pdf&&<a href={item.pdf} target="_blank" rel="noreferrer">Open PDF</a>}{item.images.length>1&&<button onClick={()=>open(item)}>{item.images.length} photographs</button>}</div></div></article>)}</div>
 {!shown.length&&<p>No matching entries.</p>}
 <dialog className="collection-dialog" ref={dialog} aria-label={active?.title||"Media preview"} data-lenis-prevent onClick={e=>{if(e.target===dialog.current)close()}} onCancel={e=>{e.preventDefault();close()}} onClose={()=>{setActive(null);document.dispatchEvent(new Event("portfolio:modal-scroll"))}} onKeyDown={e=>{if(zoom===1&&e.key==="ArrowLeft"){e.preventDefault();move(-1)}if(zoom===1&&e.key==="ArrowRight"){e.preventDefault();move(1)}}}>{active&&<>
 <div className="collection-dialog-bar">
   <strong>{active.title}</strong>
   <button className="viewer-close" onClick={close} aria-label="Close preview"><X size={20}/> Back</button>
 </div>
 <div className={"collection-preview"+(zoom>1?" is-zoomed":"")} ref={stage} tabIndex={zoom>1?0:-1} aria-label={zoom>1?"Zoomed image, scroll to pan":"Full image preview"}
   onTouchStart={e=>{touch.current=e.touches[0].clientX}}
   onTouchEnd={e=>{if(zoom!==1)return;const delta=e.changedTouches[0].clientX-touch.current;if(Math.abs(delta)>50)move(delta<0?1:-1)}}>
   <img key={active.images[photo]} src={active.images[photo]} alt={active.title} style={{width:zoom*100+"%",height:zoom*100+"%"}}/>
 </div>
 <div className="collection-dialog-controls">
   <div className="viewer-control-group"><button onClick={()=>move(-1)} aria-label={kind==="certifications"?"Previous certificate":"Previous image"} disabled={gallerySize<2}><ChevronLeft/></button><span>{galleryIndex+1} / {gallerySize}</span><button onClick={()=>move(1)} aria-label={kind==="certifications"?"Next certificate":"Next image"} disabled={gallerySize<2}><ChevronRight/></button></div>
   <div className="viewer-control-group"><button onClick={()=>setZoom(z=>Math.max(1,z-.25))} aria-label="Zoom out" disabled={zoom===1}><ZoomOut/></button><span>{Math.round(zoom*100)}%</span><button onClick={()=>setZoom(z=>Math.min(3,z+.25))} aria-label="Zoom in" disabled={zoom===3}><ZoomIn/></button><button onClick={()=>{setZoom(1);stage.current?.scrollTo(0,0)}}>Fit</button></div>
 </div>
 </>}</dialog>
 </div>
}
