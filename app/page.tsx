import Link from "next/link";
import { ArrowDownToLine, ArrowDown, ArrowUp, ArrowUpRight, ChevronDown, FileText } from "lucide-react";
import {TechnologyConstellation} from "../components/PremiumDetails";
import HeroIdentity from "../components/HeroIdentity";
import ContactForm from "../components/ContactForm";
import ContactLinks from "../components/ContactLinks";
import TechTags from "../components/TechTags";
import {Backdrop, FluidLayer} from "../components/WindowComposition";
import {CodingProfiles} from "../components/DeveloperSections";
import Collections from "../components/Collections";
import { EntranceMotion, Mark, Navigation } from "../components/PortfolioUI";
import { profile, projects, featured, featuredLimits, education, experience, skills } from "../data/portfolio";

export default function Home() {
  const selected=featured(projects,featuredLimits.projects);
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Backdrop/><FluidLayer/>
    <Navigation/>
    <main id="main">
      <section className="intro paper immersive-hero" id="home" aria-labelledby="hero-title">

        <div className="hero-composition">
          <div className="intro-top hero-editorial">
            <div className="hero-identity"><p className="eyebrow">AI &amp; DATA SCIENCE / FULL-STACK DEVELOPMENT</p><h1 id="hero-title" aria-label={profile.name}><span className="hero-full-name">Naveenkumar&nbsp;P<span className="accent">.</span></span></h1></div>
            <div className="hero-role">Exploring intelligence<br/><em>through design &amp; code.</em></div>
            <div className="intro-description"><p>Building at the intersection of intelligent systems, software and real-world problems.</p><div className="hero-actions"><a href="#work">Explore work <ArrowUpRight size={17}/></a><a href="/resume/">Résumé <ArrowUpRight size={17}/></a></div></div>
          </div>
          <HeroIdentity/>
        </div>
        <div className="hero-bottomline"><a href="#about" className="scroll-cue"><ArrowDown size={16}/> Scroll to explore</a><span><i/> SOFTWARE · DATA · INTELLIGENCE</span></div>
      </section>

      <section className="section about-section paper" id="about">
        <div className="about-layout"><div className="about-copy"><p className="eyebrow">About me</p><h2>Curiosity meets<br/><em>engineering.</em></h2><p>{profile.summary}</p><a className="pill" href="#journey">Education &amp; experience <ArrowUpRight size={16}/></a></div><figure className="portrait"><img src={profile.image} alt={profile.name} loading="lazy"/><figcaption>{profile.name}</figcaption></figure></div>
      </section>

      <section className="section journey-section paper" id="journey">
        <div className="journey-content">
        <div className="section-heading"><p className="eyebrow">Journey</p><h2>Learning<br/><em>by doing.</em></h2></div>
        <div className="timeline">{experience.map(e=><article key={e.role}><div><div className="timeline-entry-header"><p className="eyebrow">{e.company}</p><span className="timeline-meta">{e.period}</span></div><h3>{e.role}</h3><p>{e.summary}</p><TechTags items={e.stack}/></div></article>)}
        {education.map(e=><article key={e.degree}><div><div className="timeline-entry-header"><p className="eyebrow">{e.school}</p><span className="timeline-meta">{e.period}</span></div><h3>{e.degree}</h3><p>{e.detail}</p></div></article>)}</div>
        </div>
        <div className="resume-strip"><FileText size={28}/><h3>Résumé</h3><a className="pill" href="/resume/">Preview résumé <ArrowUpRight size={15}/></a><a className="pill" href={profile.resume} download>Download <ArrowDownToLine size={15}/></a></div>
      </section>

      <section className="section work-section" id="work">
        <div className="section-heading paper"><p className="eyebrow">Projects</p><h2>Selected<br/><em>work.</em></h2><p className="work-note">Featured projects exploring AI, full-stack systems and data analytics.</p></div>
        <div className="project-stack">{selected.map((project,i)=><article className="project" key={project.slug} style={{"--project-index":i} as React.CSSProperties}>
          <div className="project-card" data-index={i}><div className="project-copy"><div className="project-number" aria-hidden="true">{String(i+1).padStart(2,"0")}<span> / {String(selected.length).padStart(2,"0")}</span></div><span className="eyebrow">{project.category} / {project.year || "Project"}</span><h3>{project.title}</h3><p>{project.summary}</p><TechTags items={project.stack.slice(0,4)}/><Link className="project-link" href={'/projects/'+project.slug+'/'}>Read case study <ArrowUpRight size={20}/></Link>{project.demo&&<a className="project-live" href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={18}/></a>}</div>
            <Link className="project-art" href={'/projects/'+project.slug+'/'} aria-label={'Open '+project.title+' case study'}><img src={project.image} alt={project.imageAlt} loading="lazy"/></Link></div>
        </article>)}</div>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Open the static archive without waiting for a client-side route transition. */}
        <div className="collection-cta paper"><a className="pill archive-cta" href="/projects/">View all projects <ArrowUpRight size={18} aria-hidden="true"/></a></div>
      </section>

      <section className="section skills-section paper" id="skills">
        <div className="skills-heading"><p className="eyebrow">Technical skills</p><h2>Tools for<br/><em>building.</em></h2><p>Explore the languages, frameworks and platforms in my toolkit.</p><TechnologyConstellation/></div>
        <div className="skill-list">{skills.map((group,i)=><details key={group.category} open={i===0}><summary>{group.category}<ChevronDown size={20}/></summary><TechTags items={group.items}/></details>)}</div>
      </section>

      <CodingProfiles/>
      <section className="section archive-section paper" id="archive">
        <div className="section-heading"><p className="eyebrow">Archive</p><h2>Milestones<br/><em>in motion.</em></h2></div>
        <div className="credentials v6-credentials" id="certifications"><div><p className="eyebrow">Credentials</p><h3>Certifications.</h3></div><Collections kind="certifications" onlyFeatured/><div className="collection-cta"><a className="pill archive-cta" href="/certifications/">View all certifications <ArrowUpRight size={18} aria-hidden="true"/></a></div></div>
        <div id="achievements" className="archive-achievements"><h3 className="group-heading">Hackathons &amp; problem solving</h3><Collections kind="achievements" onlyFeatured/><div className="collection-cta"><a className="pill archive-cta" href="/achievements/">View all achievements <ArrowUpRight size={18} aria-hidden="true"/></a></div></div>
      </section>

      <section className="section contact-section" id="contact">
        <div className="contact-layout"><div className="contact-intro"><p className="eyebrow">Have something in mind?</p><h2>Let’s<br/>connect<span className="accent">.</span></h2><ContactLinks/></div><ContactForm/></div>
      </section>
    </main>
    <footer className="site-footer paper"><a className="wordmark" href="#home"><Mark/>{profile.name}</a><a href="/resume/">Résumé <ArrowUpRight size={13}/></a><a href="#home">Back to top <ArrowUp size={14}/></a></footer>
    <EntranceMotion/>
  </>;
}
