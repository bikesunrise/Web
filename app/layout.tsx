import type { Metadata } from 'next';
import './globals.css';
import { preload } from 'react-dom';
import IconosSprite from '@/components/IconosSprite';
export const metadata:Metadata={title:{default:'Bikesunrise — El mundo en bicicleta',template:'%s | Bikesunrise'},description:'Historias reales, rutas, guías y material para viajar en bicicleta. Las expediciones de Àlex Fernandez Gines por Europa, Asia y América.',metadataBase:new URL('https://bikesunrise.com'),openGraph:{siteName:'Bikesunrise',locale:'es_ES',type:'website',images:[{url:'/images/og-bikesunrise.jpg',width:1200,height:630,alt:'Viajar en bicicleta con Bikesunrise'}]},twitter:{card:'summary_large_image'}};
export default function RootLayout({children}:{children:React.ReactNode}){
 // Letras del primer pantallazo: se piden antes de leer el CSS.
 preload('/fonts/fraunces.woff2',{as:'font',type:'font/woff2',crossOrigin:'anonymous'});
 preload('/fonts/montserrat-400.woff2',{as:'font',type:'font/woff2',crossOrigin:'anonymous'});
 return <html lang="es"><body><a className="saltar-contenido" href="#contenido">Saltar al contenido</a><IconosSprite/>{children}{/* Cloudflare Web Analytics: sin cookies ni datos personales. */}<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "20902f08d4904ef881e2f80b1f0c5f85"}'></script></body></html>}
