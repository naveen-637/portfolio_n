import type {Metadata} from 'next'
import './utilities.css'
import './globals.css'
import QuickNavigation from '../components/QuickNavigation'
import PageTransition from '../components/PageTransition'

const origin=process.env.NEXT_PUBLIC_SITE_URL || 'https://naveenkumar-digital-core.mukeshs20.chatgpt.site'
const description='Explore Naveenkumar P’s projects, technical skills and engineering journey in artificial intelligence, data science and full-stack development.'
export const metadata:Metadata={
  metadataBase:new URL(origin),
  title:{default:'Naveenkumar P | Digital Core',template:'%s | Naveenkumar P'},
  description, other:{'third-party-notices':'/licenses/giats-portfolio.txt'}, openGraph:{type:'website',title:'Naveenkumar P | Digital Core',description,images:['/social.png']}
}
export default function Layout({children}:{children:React.ReactNode}){
  return <html lang="en"><body>{children}<QuickNavigation/><PageTransition/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'Person',name:'Naveenkumar P',url:origin})}}/></body></html>
}
