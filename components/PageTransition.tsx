'use client'
import {usePathname,useRouter} from 'next/navigation'
import {useEffect,useRef} from 'react'
import {gsap} from 'gsap'

// Adapted from the upstream Layout.jsx slide-out / slide-in GSAP route sequence.
export default function PageTransition(){
 const router=useRouter(),path=usePathname(),curtain=useRef<HTMLDivElement>(null),busy=useRef(false),timer=useRef<ReturnType<typeof setTimeout>|null>(null)
 useEffect(()=>{
  const overlay=curtain.current
  if(!overlay)return
  if(timer.current)clearTimeout(timer.current)
  if(busy.current){
   gsap.timeline({onComplete:()=>{busy.current=false}})
    .to(overlay,{xPercent:100,duration:.6,ease:'power3.inOut'})
    .set(overlay,{visibility:'hidden',xPercent:-100})
  }
 },[path])
 useEffect(()=>{
  const onClick=(event:MouseEvent)=>{
   if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.altKey||event.shiftKey||matchMedia('(prefers-reduced-motion: reduce)').matches)return
   const anchor=(event.target as Element|null)?.closest<HTMLAnchorElement>('a[href]')
   if(!anchor||anchor.target||anchor.hasAttribute('download')||!curtain.current)return
   const url=new URL(anchor.href,location.href)
   if(url.origin!==location.origin||url.pathname===location.pathname||!(url.pathname==='/'||['/projects','/certifications','/achievements','/playground'].some(p=>url.pathname===p||url.pathname.startsWith(p+'/'))))return
   event.preventDefault();event.stopPropagation()
   const modal=anchor.closest('dialog');if(modal?.open){modal.close();document.dispatchEvent(new Event('portfolio:modal-scroll'))}
   if(busy.current)return
   busy.current=true
   const overlay=curtain.current
   const main=document.querySelector('main')
   gsap.set(overlay,{visibility:'visible',x:0,xPercent:-100})
   const tl=gsap.timeline({onComplete:()=>{
    if(main)gsap.set(main,{clearProps:'transform'})
    router.push(url.pathname+url.search+url.hash)
    timer.current=setTimeout(()=>{busy.current=false;gsap.set(overlay,{visibility:'hidden',xPercent:-100})},3500)
   }})
   if(main)tl.to(main,{scale:.97,xPercent:2,duration:.42,ease:'power2.inOut'},0)
   tl.to(overlay,{xPercent:0,duration:.5,ease:'power3.inOut'},0)
  }
  document.addEventListener('click',onClick,true)
  return()=>{document.removeEventListener('click',onClick,true);if(timer.current)clearTimeout(timer.current)}
 },[router])
 return <div ref={curtain} aria-hidden="true" className="route-curtain"><span>Naveenkumar<span className="accent">.</span></span></div>
}
