import Link from "next/link";
import Collections from "../../components/Collections";
import {Mark} from "../../components/PortfolioUI";
export const metadata={title:"Certifications | Digital Core"};
export default function ArchivePage(){return <main className="collection-page paper"><header className="collection-nav"><Link className="wordmark" href="/"><Mark/>Naveenkumar P.</Link><Link href="/">Back to portfolio</Link></header><div className="collection-page-heading"><p className="eyebrow">Digital Core archive</p><h1>Certifications<span className="accent">.</span></h1></div><Collections kind="certifications"/><footer className="collection-nav"><Link href="/">Back to portfolio</Link><Link href="/#contact">Contact</Link></footer></main>}
