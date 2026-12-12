import type { CSSProperties } from 'react';
import {
  siMongodb, siExpress, siReact, siNodedotjs, siPython, siGooglecolab,
  siSpringboot, siSpringsecurity, siPostgresql, siPandas, siScikitlearn,
  siCplusplus, siC, siJavascript, siHtml5, siCss, siNextdotjs, siHibernate,
  siFlask, siJsonwebtokens, siMysql, siFirebase, siGit, siGithub, siHuggingface,
  siLangchain, siNvidia, siNumpy, siJupyter, siFigma,
} from 'simple-icons';

const icons = {
  'mongodb': siMongodb, 'express.js': siExpress, 'react.js': siReact,
  'node.js': siNodedotjs, 'python': siPython, 'google colab': siGooglecolab,
  'spring boot': siSpringboot, 'spring security': siSpringsecurity,
  'postgresql': siPostgresql, 'pandas': siPandas, 'scikit-learn': siScikitlearn,
  'c++': siCplusplus, 'c': siC, 'javascript': siJavascript,
  'html': siHtml5, 'css': siCss, 'next.js': siNextdotjs, 'hibernate': siHibernate,
  'flask': siFlask, 'jwt': siJsonwebtokens, 'mysql': siMysql, 'firebase': siFirebase,
  'git': siGit, 'github': siGithub, 'hugging face': siHuggingface,
  'langchain': siLangchain, 'cuda': siNvidia, 'numpy': siNumpy,
  'jupyter notebook': siJupyter, 'figma': siFigma,
} as const;

export default function TechTags({items,className='tags'}:{items:string[];className?:string}) {
  return <ul className={className}>{items.map(item=>{
    const icon=icons[item.toLowerCase() as keyof typeof icons];
    return <li key={item} className="tech-tag">
      {icon&&<svg aria-hidden="true" viewBox="0 0 24 24" className="tech-logo" style={{'--brand-color':'#'+icon.hex} as CSSProperties}><path d={icon.path}/></svg>}
      <span>{item}</span>
    </li>;
  })}</ul>;
}
