import type { Metadata } from 'next';
import Image from 'next/image';
import {QuickNavigationTrigger} from "../../../components/QuickNavigation";
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { profile, projects } from '../../../data/portfolio';
import Architecture from '../../../components/Architecture';
import CaseMotion from '../../../components/CaseMotion';
import TechTags from '../../../components/TechTags';
import './case.css';

type RouteProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return {
    title: { absolute: project.title + ' — ' + profile.name },
    description: project.summary,
    openGraph: { title: project.title, description: project.summary, images: [project.image] },
    ...(process.env.NEXT_PUBLIC_SITE_URL ? {alternates: { canonical: '/projects/' + slug + '/' }} : {}),
  };
}

export default async function ProjectPage({ params }: RouteProps) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  return (
    <main id="main" className="case-page min-h-screen"><CaseMotion/>
      <header className="case-bar">
        <Link href="/" className="case-identity">{profile.name}<span> / Portfolio</span></Link>
        <div className="page-nav-actions"><QuickNavigationTrigger/><Link href="/projects/" className="archive-back">All projects</Link><Link href="/#work" className="archive-back">Back to portfolio</Link></div>
      </header>
      <article>
        <div className="case-lead">
          <div className="case-heading">
            <div className="case-label"><span className="case-dot" />{project.category}</div>
            <h1>{project.title}</h1>
            <p>{project.summary}</p>
            <div className="case-index">Project {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}{project.year && <span> · {project.year}</span>}</div>
          </div>
          <Image className="case-art" priority unoptimized src={project.image} alt={project.imageAlt} width={1024} height={1024} sizes="(max-width: 760px) 95vw, 50vw" />
        </div>
        <div className="case-body">
          <aside><h2>Technology</h2><TechTags items={project.stack} className="case-tech-tags"/></aside>
          <div className="case-copy">
            <section><h2>The problem</h2><p>{project.problem}</p></section>
            <section><h2>The approach</h2><p>{project.solution}</p><p>{project.method}</p></section>
            <section><h2>What it does</h2><ul>{project.features.map((item) => <li key={item}>{item}</li>)}</ul></section>
            <Architecture slug={slug}/>
            {project.demo && <a className="archive-back" href={project.demo} target="_blank" rel="noreferrer">Live demo</a>}
            {project.repo && <a href={project.repo}>Project repository ↗</a>}
          </div>
        </div>
      </article>
      <footer className="case-footer"><Link href={'/projects/' + next.slug + '/'}><small>Next project</small><strong>{next.title} <span aria-hidden="true">↗</span></strong></Link><Link href="/#work">Back to portfolio</Link></footer>
    </main>
  );
}
