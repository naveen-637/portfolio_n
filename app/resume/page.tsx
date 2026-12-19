import Image from "next/image";
import Link from "next/link";
import {ReturnLink} from "../../components/NavigationMemory";
import {ArrowDownToLine} from "lucide-react";
import {Mark} from "../../components/PortfolioUI";
import {profile} from "../../data/portfolio";

export const metadata={title:"Résumé"};
export default function ResumePage(){
 return <main className="collection-page paper resume-page">
   <header className="collection-nav"><Link className="wordmark" href="/"><Mark/>{profile.name}</Link><div className="page-nav-actions"><a className="archive-back" href={profile.resume} download><ArrowDownToLine size={16}/> Download PDF</a><ReturnLink/></div></header>
   <div className="collection-page-heading"><h1>Résumé<span className="accent">.</span></h1></div>
   <figure className="resume-document"><Image src="/media/resume-preview.webp" alt="Naveenkumar P résumé" width={1655} height={2340} unoptimized priority/><figcaption><a href={profile.resume} className="archive-back" download><ArrowDownToLine size={16}/> Download original PDF</a> <a href={profile.resume} target="_blank" rel="noreferrer">Open accessible PDF</a></figcaption></figure>
 </main>
}
