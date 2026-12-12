import type {MetadataRoute} from 'next'
import {projects} from '../data/portfolio'
export const dynamic='force-static'
export default function sitemap():MetadataRoute.Sitemap {
  const origin=process.env.NEXT_PUBLIC_SITE_URL || 'https://naveenkumar-digital-core.mukeshs20.chatgpt.site'
  return ['/','/projects/','/certifications/','/achievements/','/playground/',...projects.map(p=>'/projects/'+p.slug+'/')].map(path=>({url:origin+path}))
}
