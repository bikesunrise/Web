import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Página no encontrada', description: 'Esta página no existe en Bikesunrise. Vuelve al inicio para ver rutas, guías e historias de viaje en bicicleta.', robots: { index: false, follow: true } };
import Link from 'next/link';import Header from '@/components/Header';import Footer from '@/components/Footer';
export default function NotFound(){return <><Header/><main id="contenido" className="not-found"><p>CAMINO NO ENCONTRADO</p><h1>Esta ruta no aparece en el mapa.</h1><Link href="/">VOLVER A BIKESUNRISE ↗</Link></main><Footer/></>}
