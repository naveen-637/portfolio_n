import Link from "next/link";
import Playground from "../../components/Playground";
export const metadata={title:"Digital Playground"};
export default function Page(){return <main className="section paper playground-page"><Link href="/">← Back to portfolio</Link><p className="eyebrow">Creative coding</p><h1>Digital <em>playground.</em></h1><p>Explore interactive experiments in motion, form and computation.</p><Playground/></main>}
