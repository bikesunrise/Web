'use client';
// El catálogo de material (700 productos) solo se descarga en /material-para-bikepacking/,
// no en el resto de páginas que comparten la misma plantilla.
import dynamic from 'next/dynamic';
const GearBrowser = dynamic(() => import('@/components/GearBrowser'));
export default function GearBrowserLazy() { return <GearBrowser />; }
