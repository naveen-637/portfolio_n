"use client";
import {useState} from "react";
import {architectures} from "../data/developer";
export default function Architecture({slug}:{slug:string}){const nodes=architectures[slug];const [active,setActive]=useState(0);if(!nodes)return null;return <section className="architecture"><h2>Technical workflow</h2><p>Based on the documented project implementation.</p><div className="architecture-nodes">{nodes.map((n,i)=><button key={n.label} aria-pressed={active===i} onClick={()=>setActive(i)}><small>{String(i+1).padStart(2,"0")}</small>{n.label}</button>)}</div><p role="status" className="architecture-detail">{nodes[active].description}</p></section>}
