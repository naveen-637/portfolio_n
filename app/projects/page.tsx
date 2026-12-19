import Link from "next/link";
import {ReturnLink} from "../../components/NavigationMemory";
import {QuickNavigationTrigger} from "../../components/QuickNavigation";
import Collections from "../../components/Collections";
import {Mark} from "../../components/PortfolioUI";
export const metadata={title:"Projects"};
export default function ArchivePage(){return <main className="collection-page paper"><header className="collection-nav"><Link className="wordmark" href="/"><Mark/>Naveenkumar P.</Link><div className="page-nav-actions"><QuickNavigationTrigger/><ReturnLink fallback="/#work"/></div></header><div className="collection-page-heading"><p className="eyebrow">Portfolio archive</p><h1>Projects<span className="accent">.</span></h1></div><Collections kind="projects"/><footer className="collection-nav"><ReturnLink fallback="/#work" className="archive-back"/><Link href="/#contact">Contact</Link></footer></main>}
