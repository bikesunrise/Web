import Header from '@/components/Header';
import PortadaV2 from '@/components/PortadaV2';
import './portada-v2.css';
import './portada-mapa-cartel.css';
import type { Metadata } from 'next';
import DatosEstructurados from '@/components/DatosEstructurados';
import { EDITOR, SITIO } from '@/lib/seo';

export const metadata: Metadata = { alternates: { canonical: '/' }, openGraph: { url: '/' } };

export default function Home() {
  return (
    <>
      <Header overlay />
      <main id="contenido">
        <PortadaV2 />
        <DatosEstructurados datos={[{ '@type': 'WebSite', name: 'Bikesunrise', url: SITIO + '/', inLanguage: 'es', publisher: EDITOR }, EDITOR]} />
      </main>
    </>
  );
}
