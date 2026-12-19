import type {Metadata} from 'next'
import './utilities.css'
import './globals.css'
import QuickNavigation from '../components/QuickNavigation'
import NavigationMemory from '../components/NavigationMemory'
import {Analytics} from '@vercel/analytics/next'
import {SpeedInsights} from '@vercel/speed-insights/next'

const origin=process.env.NEXT_PUBLIC_SITE_URL || 'https://naveenkumar-digital-core.mukeshs20.chatgpt.site'
const description='Explore Naveenkumar P’s projects, technical skills and engineering journey in artificial intelligence, data science and full-stack development.'
export const metadata:Metadata={
  metadataBase:new URL(origin),
  title:{default:'Naveenkumar P | Portfolio',template:'%s | Naveenkumar P'},
  description, other:{'third-party-notices':'/licenses/giats-portfolio.txt'}, openGraph:{type:'website',title:'Naveenkumar P | Portfolio',description,images:['/social.png']}
}
export default function Layout({children}:{children:React.ReactNode}){
  return <html lang="en"><body>{children}<QuickNavigation/><NavigationMemory/><Analytics/><SpeedInsights/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'Person',name:'Naveenkumar P',url:origin})}}/></body></html>
}
