"use client";
import {useRef,useState,type FormEvent} from "react";
import {ArrowUpRight} from "lucide-react";
const endpoint=process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT||"";
const configured=/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(endpoint);
export default function ContactForm(){
 const [status,setStatus]=useState<"idle"|"sending"|"success"|"error">("idle");
 const [notice,setNotice]=useState("");const busy=useRef(false);
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();if(busy.current)return;const form=e.currentTarget;
  if(!form.reportValidity())return;
  if(!configured){setStatus("error");setNotice("Online delivery is not configured yet. Please use the email link to contact me directly.");return;}
  const data=new FormData(form);if(data.get("_gotcha")){setStatus("error");setNotice("Submission could not be accepted.");return;}
  busy.current=true;setStatus("sending");setNotice("Sending your message…");
  try{const reply=await fetch(endpoint,{method:"POST",body:data,headers:{Accept:"application/json"},signal:AbortSignal.timeout(15000)});if(!reply.ok)throw Error("Delivery failed");const result=await reply.json();if(result.ok!==true)throw Error("Confirmation missing");form.reset();setStatus("success");setNotice("Your message was accepted by the delivery service. Thank you!");}
  catch{setStatus("error");setNotice("Message could not be sent. Your draft is saved here; please retry or use the email link.");}
  finally{busy.current=false;}
 }
 return <form className="contact-form" onSubmit={submit}><p className="eyebrow">Direct message</p><h3>Start a conversation.</h3><div className="contact-fields"><label>Full name<input name="name" autoComplete="name" required maxLength={100}/></label><label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254}/></label><label className="contact-wide">Subject<input name="subject" required maxLength={160}/></label><label className="contact-wide">Message<textarea name="message" required minLength={5} maxLength={5000} rows={5}/></label></div><div className="contact-trap" aria-hidden="true"><label>Leave blank<input name="_gotcha" tabIndex={-1} autoComplete="off"/></label></div><button className="contact-submit" type="submit" disabled={status==="sending"}>{status==="sending"?"Sending…":"Send message"}<ArrowUpRight size={18}/></button><p className="form-notice" role="status" aria-live="polite">{notice||(!configured?"Online delivery awaiting activation. Direct email is available.":"Your message is sent privately via the delivery service.")}</p></form>
}
