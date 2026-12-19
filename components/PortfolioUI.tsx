"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, X, ZoomIn } from "lucide-react";
import Image from "next/image";
import BrandSymbol from "./BrandSymbol";
import {QuickNavigationTrigger} from "./QuickNavigation";
import { certificates, profile } from "../data/portfolio";

const modalScrollChanged = () => document.dispatchEvent(new Event("portfolio:modal-scroll"))

const chapters = [
  ["about", "About"], ["journey", "Journey"], ["work", "Work"],
  ["skills", "Skills"], ["coding", "Coding profiles"], ["certifications", "Certifications"], ["achievements", "Achievements"], ["contact", "Contact"]
] as const;

export function Mark() {
  return <BrandSymbol/>;
}

export function Navigation() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open,setOpen]=useState(false);
  const openMenu=()=>{
    const menu=dialog.current;
    if(!menu||menu.open)return;
    menu.dataset.returnScroll=String(window.scrollY);
    menu.showModal();
    const list=menu.querySelector("nav");
    if(list)list.scrollTop=0;
    modalScrollChanged();
    setOpen(true);
  };
  const closeMenu=()=>{
    dialog.current?.close();
    modalScrollChanged();
    setOpen(false);
  };
  const scrollMenu=(event:KeyboardEvent<HTMLDialogElement>)=>{
    const menu=event.currentTarget.querySelector("nav");
    if(!menu)return;
    const amount={ArrowDown:48,ArrowUp:-48,PageDown:menu.clientHeight*.8,PageUp:-menu.clientHeight*.8}[event.key];
    if(amount!==undefined){event.preventDefault();menu.scrollBy({top:amount,behavior:"instant"});}
    else if(event.key==="Home"||event.key==="End"){event.preventDefault();menu.scrollTo({top:event.key==="Home"?0:menu.scrollHeight,behavior:"instant"});}
  };
  return <header className="mast"><div className="mast-inner">
    <a href="#home" className="wordmark" aria-label="Naveenkumar P, back to top"><Mark/><span>Naveenkumar P<span className="brand-period">.</span></span></a>
    <nav className="mast-links" aria-label="Primary navigation"><a href="#work">Projects</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
    <div className="mast-actions"><QuickNavigationTrigger/><a className="mast-resume" href="/resume/">Résumé <ArrowUpRight size={14}/></a><button className="menu-toggle" onClick={openMenu} aria-label="Open navigation" aria-haspopup="dialog" aria-expanded={open}><span>Menu</span><span className="menu-mark"><i/><i/></span></button></div>
    <dialog ref={dialog} className="menu-drawer" aria-label="Portfolio navigation" data-lenis-prevent="" onKeyDown={scrollMenu} onClick={event=>{if(event.target===event.currentTarget){const r=event.currentTarget.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)closeMenu()}}} onClose={()=>{setOpen(false);modalScrollChanged()}}><div className="drawer-top"><span className="wordmark"><Mark/>{profile.name}</span><button aria-label="Close navigation" onClick={closeMenu}>Close <X size={19}/></button></div>
    <nav aria-label="Portfolio chapters" data-lenis-prevent="">{chapters.map(([id,label],i)=><a href={'#'+id} key={id} style={{"--menu-index":i} as React.CSSProperties} onClick={closeMenu}><small style={{"--menu-index":i} as React.CSSProperties}>0{i+1}</small><span>{label}</span><ArrowUpRight/></a>)}<a href="/resume/" onClick={closeMenu}><small>PDF</small><span>Résumé</span><ArrowUpRight/></a></nav></dialog>
  </div></header>;
}

export function CredentialArchive() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const item = certificates[index];
  const touchStart=useRef<number|null>(null);
  const step = (direction: number) => setIndex(i => (i + direction + certificates.length) % certificates.length);
  return <>
    <div className="credential-list">{certificates.map((entry,i) => <button className="credential-row" key={entry.title} onClick={() => { setIndex(i); dialog.current?.showModal(); modalScrollChanged(); }}><span className="credential-thumb"><Image unoptimized src={entry.image} alt="" width={54} height={40} loading="lazy"/></span><span><strong>{entry.title}</strong><small>{entry.issuer} · {entry.date}</small></span><ZoomIn size={19}/></button>)}</div>
    <dialog className="preview" aria-labelledby="certificate-title" ref={dialog} data-lenis-prevent="" onClose={modalScrollChanged} onClick={event => {if (event.target === dialog.current) dialog.current?.close();}} onKeyDown={event => {if (event.key === "ArrowLeft") step(-1); if (event.key === "ArrowRight") step(1);}}>
      <div className="preview-body" onTouchStart={e=>{touchStart.current=e.touches[0].clientX}} onTouchEnd={e=>{if(touchStart.current===null)return;const d=e.changedTouches[0].clientX-touchStart.current;touchStart.current=null;if(Math.abs(d)>45)step(d<0?1:-1)}}><div className="preview-bar"><span className="micro">Credential {index+1} / {certificates.length}</span><button aria-label="Close certificate preview" onClick={() => dialog.current?.close()}><X/></button></div>
      {dialog && <img key={item.image} src={item.image} alt={item.title + " certificate"} loading="lazy"/>}<h3 id="certificate-title">{item.title}</h3><p>{item.issuer} · {item.date}</p>
      <div className="preview-controls"><button onClick={() => step(-1)} aria-label="Previous certificate"><ArrowLeft/></button><button onClick={() => step(1)} aria-label="Next certificate"><ArrowRight/></button>{item.verify && <a href={item.verify} target="_blank" rel="noreferrer">Verify credential <ArrowUpRight size={16}/></a>}</div></div>
    </dialog>
  </>;
}

export function EntranceMotion() {
  useEffect(()=>{
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
    let disposed=false,cleanup:(()=>void)|undefined
    Promise.all([import('gsap'),import('gsap/ScrollTrigger'),import('lenis')]).then(([{gsap},{ScrollTrigger},{default:Lenis}])=>{
      if(disposed)return
      gsap.registerPlugin(ScrollTrigger)
      const lenis=new Lenis({smoothWheel:true,duration:1.05,anchors:true})
      const syncModal=()=>{
        if(document.querySelector("dialog[open]"))lenis.stop()
        else lenis.start()
      }
      document.addEventListener("portfolio:modal-scroll",syncModal)
      const observer=new MutationObserver((records)=>{if(records.some(record=>record.target instanceof HTMLDialogElement))syncModal()})
      observer.observe(document.body,{subtree:true,attributes:true,attributeFilter:["open"]})
      syncModal()
      const raf=(time:number)=>lenis.raf(time*1000)
      lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(raf);gsap.ticker.lagSmoothing(0)
      const mm=gsap.matchMedia();
      const context=gsap.context(()=>{
        gsap.timeline({defaults:{ease:'power4.out'}}).from('.intro-top h1 > span',{yPercent:9,opacity:.65,duration:.28})
          .from('.intro-description',{y:8,opacity:.7,duration:.25},.04)
          .from('.hero-portrait-stage',{opacity:.65,y:8,scale:.985,duration:.3},.04)
          .from('.hero-role',{opacity:.7,y:6,duration:.25},.03)
        for(const heading of document.querySelectorAll<HTMLElement>('.section h2')){
          gsap.from(heading,{clipPath:'inset(0 0 100% 0)',opacity:.25,duration:.85,ease:'power3.out',scrollTrigger:{trigger:heading,start:'top 96%',once:true}})
        }
        for(const project of document.querySelectorAll<HTMLElement>('.project-card')){
          const image=project.querySelector('.project-art img')
          if(image)gsap.fromTo(image,{scale:1.12},{scale:1,ease:'none',scrollTrigger:{trigger:project,start:'top bottom',end:'bottom top',scrub:.7}})
        }
        for(const group of document.querySelectorAll('.about-copy,.timeline,.events,.credentials,.contact-section')){
          const parts=group.querySelectorAll(':scope > p,:scope > .pill,:scope > article,:scope > .credential-list,:scope > .contact-email-row,:scope > .contact-profiles');
          if(parts.length)gsap.from(parts,{opacity:.25,duration:.65,stagger:.09,ease:'power2.out',scrollTrigger:{trigger:group,start:'top 93%',once:true}});
        }
        for(const el of document.querySelectorAll('.project-number,.section .eyebrow')){
          gsap.from(el,{opacity:0,clipPath:'inset(0 100% 0 0)',duration:.6,scrollTrigger:{trigger:el,start:'top 96%',once:true}});
        }
        gsap.from('.portrait',{clipPath:'inset(0 0 100% 0)',duration:1,scrollTrigger:{trigger:'.portrait',start:'top 92%',once:true}});
        mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)',()=>{
          for(const card of document.querySelectorAll<HTMLElement>('.project-card')){
            gsap.fromTo(card,{rotateX:4,scale:.97},{rotateX:0,scale:1,transformPerspective:1100,ease:'none',scrollTrigger:{trigger:card,start:'top bottom',end:'top 25%',scrub:.7}});
          }
        });
        for(const el of document.querySelectorAll<HTMLElement>('.skill-list details,.resume-strip,.site-footer,.contact-form,.case-copy section,.case-body aside,.case-footer')){
          gsap.from(el,{y:16,opacity:.5,duration:.65,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 96%',once:true}});
        }
        for (const link of document.querySelectorAll<HTMLElement>(".archive-cta")) {
          gsap.fromTo(link, {"--archive-highlight": 0}, {
            "--archive-highlight": .35,
            yoyo: true,
            repeat: 1,
            duration: .35,
            scrollTrigger: {trigger: link, start: "top 90%", once: true},
          });
        }
        // Additional scroll accents: use paint and small offsets without altering layout.
        for(const el of document.querySelectorAll<HTMLElement>(".project-copy .tags,.work-note,.constellation-caption,.contact-profiles,.dock-intro,.archive-achievements>.group-heading")){
          gsap.fromTo(el,{opacity:.55,y:12},{opacity:1,y:0,duration:.65,ease:"power2.out",scrollTrigger:{trigger:el,start:"top 94%",once:true}});
        }
        for(const card of document.querySelectorAll<HTMLElement>(".featured-collection .collection-copy")){
          gsap.fromTo(card,{opacity:.5,y:14},{opacity:1,y:0,duration:.6,ease:"power2.out",scrollTrigger:{trigger:card,start:"top 96%",once:true}});
        }
        for(const section of document.querySelectorAll<HTMLElement>("main>.section")){
          gsap.fromTo(section,{"--chapter-progress":0},{"--chapter-progress":1,ease:"none",scrollTrigger:{trigger:section,start:"top 95%",end:"top 35%",scrub:.5}});
        }
        // Separate visual choreography: scrubbed hero, project artwork and photographic masks.
        gsap.to('.hero-portrait-scene',{yPercent:4,scale:.98,ease:'none',scrollTrigger:{trigger:'#home',start:'top top',end:'bottom top',scrub:.8}});
        for(const el of document.querySelectorAll<HTMLElement>('.featured-collection.achievements .collection-image')){
          gsap.from(el,{clipPath:'inset(0 0 100% 0)',duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 90%',once:true}});
          gsap.fromTo(el.querySelector('img'),{scale:1.12},{scale:1,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:.7}});
        }
        for(const el of document.querySelectorAll<HTMLElement>('.featured-collection.certifications .collection-card')){
          gsap.from(el,{rotateX:9,transformPerspective:900,opacity:.4,duration:.7,scrollTrigger:{trigger:el,start:'top 94%',once:true}});
        }
        for(const el of document.querySelectorAll<HTMLElement>('.timeline article>div')){
          gsap.from(el,{clipPath:'inset(0 100% 0 0)',duration:.65,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 93%',once:true}});
        }
        gsap.to('.timeline',{'--timeline-progress':1,ease:'none',scrollTrigger:{trigger:'.timeline',start:'top 85%',end:'bottom 55%',scrub:.5}});
        for(const entry of document.querySelectorAll('.timeline article'))ScrollTrigger.create({trigger:entry,start:'top 85%',onEnter:()=>entry.classList.add('milestone-active'),onLeaveBack:()=>entry.classList.remove('milestone-active')});
        gsap.to('.portrait img',{yPercent:-7,ease:'none',scrollTrigger:{trigger:'.portrait',start:'top bottom',end:'bottom top',scrub:.7}})
      })
      const magnetic=Array.from(document.querySelectorAll<HTMLElement>('.hero-actions a,.magnetic-link,.project-link,.resume-strip .pill,.contact-submit,.collection-cta .pill:not(.archive-cta)'));
      const listeners=magnetic.map(el=>{
        const move=(e:PointerEvent)=>{if(e.pointerType!=='mouse')return;const r=el.getBoundingClientRect();gsap.to(el,{x:(e.clientX-r.left-r.width/2)*.13,y:(e.clientY-r.top-r.height/2)*.2,duration:.25,overwrite:'auto'})};
        const leave=()=>gsap.to(el,{x:0,y:0,duration:.4,ease:'power3.out',overwrite:'auto'});
        el.addEventListener('pointermove',move);el.addEventListener('pointerleave',leave);
        return()=>{el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',leave);gsap.killTweensOf(el);};
      });
      const depthTargets=Array.from(document.querySelectorAll<HTMLElement>('.project-art,.portrait,.events article,.credential-row'));
      const depthCleanup=depthTargets.map(el=>{const move=(e:PointerEvent)=>{if(e.pointerType!=='mouse'||innerWidth<901)return;const r=el.getBoundingClientRect();el.style.setProperty('--tilt-x',((e.clientY-r.top)/r.height-.5)*-3+'deg');el.style.setProperty('--tilt-y',((e.clientX-r.left)/r.width-.5)*4+'deg')};const leave=()=>{el.style.setProperty('--tilt-x','0deg');el.style.setProperty('--tilt-y','0deg')};el.addEventListener('pointermove',move);el.addEventListener('pointerleave',leave);return()=>{el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',leave);leave()}});
      const contact=document.querySelector<HTMLElement>('.contact-section');const light=(e:PointerEvent)=>{if(!contact||e.pointerType!=='mouse')return;const r=contact.getBoundingClientRect();contact.style.setProperty('--light-x',((e.clientX-r.left)/r.width*100)+'%');contact.style.setProperty('--light-y',((e.clientY-r.top)/r.height*100)+'%')};contact?.addEventListener('pointermove',light);
      let refreshFrame=0;const resize=new ResizeObserver(()=>{cancelAnimationFrame(refreshFrame);refreshFrame=requestAnimationFrame(()=>ScrollTrigger.refresh())}); const journey=document.querySelector('.journey-content');if(journey)resize.observe(journey);
      const progress=()=>{document.documentElement.style.setProperty('--scroll-progress',String(window.scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)));document.documentElement.style.setProperty('--hero-scroll',String(Math.min(1,window.scrollY/Math.max(1,innerHeight))))}
      window.addEventListener('scroll',progress,{passive:true});progress()
      cleanup=()=>{contact?.removeEventListener('pointermove',light);depthCleanup.forEach(fn=>fn());resize.disconnect();cancelAnimationFrame(refreshFrame);listeners.forEach(fn=>fn());mm.revert();context.revert();observer.disconnect();document.removeEventListener("portfolio:modal-scroll",syncModal);lenis.destroy();gsap.ticker.remove(raf);window.removeEventListener('scroll',progress)}
    }).catch(()=>{})
    return()=>{disposed=true;cleanup?.()}
  },[])
  return null
}

export function ScrollLink(){return <a className="scroll-link" href="#work"><span><ArrowDown size={14}/></span>Scroll to work</a>;}
