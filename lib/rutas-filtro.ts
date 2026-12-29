// Datos del filtro de /rutas/ (components/RutasBrowser.tsx): tipo de ruta y días de cada guía (28/12/2026).
// Los días salen del texto de cada guía, que cita su fuente: la ficha o la respuesta «¿cuántos días…?».
// En las EuroVelo no damos días: son rutas de 3.300 a 11.200 km, así que solo entran en «Más de 10 días».
// El orden es el de clics en Search Console (oct.–dic. 2026); las guías nuevas, detrás.
export type TipoRuta = 'faciles' | 'camino' | 'bikepacking' | 'eurovelo';
export type RutaFiltro = { path: string; tipo: TipoRuta; dias?: [number, number]; diasTxt?: string; kmTxt?: string };

export const TIPOS: { id: TipoRuta; nombre: string }[] = [
  { id: 'faciles', nombre: 'Vías verdes y rutas fáciles' },
  { id: 'camino', nombre: 'Camino de Santiago' },
  { id: 'bikepacking', nombre: 'Bikepacking y BTT' },
  { id: 'eurovelo', nombre: 'EuroVelo' },
];

export const DIAS: { id: string; nombre: string; de: number; a: number }[] = [
  { id: '1', nombre: '1 día', de: 1, a: 1 },
  { id: '2-4', nombre: '2 a 4 días', de: 2, a: 4 },
  { id: '5-10', nombre: '5 a 10 días', de: 5, a: 10 },
  { id: '10+', nombre: 'Más de 10', de: 11, a: 999 },
];

export const RUTAS_FILTRO: RutaFiltro[] = [
  { path: '/rutas/transpirenaica-en-bicicleta', tipo: 'bikepacking', dias: [6, 16] },
  { path: '/rutas/ruta-montanas-vacias', tipo: 'bikepacking', dias: [4, 10] },
  { path: '/rutas/via-verde-de-la-sierra', tipo: 'faciles', dias: [1, 1] },
  { path: '/eurovelo/eurovelo-8', tipo: 'eurovelo' },
  { path: '/rutas/via-verde-santander-mediterraneo', tipo: 'faciles', dias: [10, 10] },
  { path: '/rutas/etapas-pirinexus', tipo: 'bikepacking', dias: [2, 7] },
  { path: '/rutas/via-verde-ojos-negros', tipo: 'faciles', dias: [2, 3] },
  { path: '/eurovelo/eurovelo-6', tipo: 'eurovelo' },
  { path: '/eurovelo/eurovelo-7', tipo: 'eurovelo' },
  { path: '/eurovelo/eurovelo-3', tipo: 'eurovelo' },
  { path: '/eurovelo/eurovelo-1', tipo: 'eurovelo' },
  { path: '/eurovelo/eurovelo-2', tipo: 'eurovelo' },
  { path: '/rutas/senda-del-oso-en-bicicleta', tipo: 'faciles', dias: [1, 1] },
  { path: '/rutas/via-de-la-plata-en-bicicleta', tipo: 'camino', dias: [15, 15] },
  { path: '/rutas/ruta-del-carrilet', tipo: 'faciles', dias: [2, 3] },
  { path: '/rutas/camino-del-cid-en-bicicleta', tipo: 'bikepacking', dias: [25, 25], diasTxt: '25 etapas' },
  { path: '/rutas/camino-frances-en-bicicleta', tipo: 'camino', dias: [7, 10] },
  { path: '/rutas/camino-portugues-en-bicicleta', tipo: 'camino', dias: [3, 5] },
  { path: '/rutas/camino-del-norte-en-bicicleta', tipo: 'camino', dias: [12, 14] },
  { path: '/rutas/camino-primitivo-en-bicicleta', tipo: 'camino', dias: [4, 6] },
  { path: '/rutas/camino-de-invierno-en-bicicleta', tipo: 'camino', dias: [4, 5] },
  { path: '/rutas/transnevada-en-bicicleta', tipo: 'bikepacking', dias: [8, 15] },
  { path: '/rutas/transandalus-en-bicicleta', tipo: 'bikepacking', dias: [38, 76] },
  { path: '/rutas/via-verde-del-plazaola', tipo: 'faciles', dias: [1, 2] },
  { path: '/rutas/via-verde-del-bidasoa', tipo: 'faciles', dias: [1, 1] },
  { path: '/rutas/via-verde-del-tajuna', tipo: 'faciles', dias: [1, 2] },
  { path: '/rutas/donana-en-bicicleta', tipo: 'faciles', dias: [1, 1], kmTxt: '4 carriles de 5,7 a 24,5 km' },
  { path: '/rutas/via-verde-vasco-navarro', tipo: 'faciles', dias: [2, 3] },
  { path: '/rutas/via-verde-del-eresma', tipo: 'faciles', dias: [1, 2] },
  { path: '/rutas/via-verde-sierra-de-la-demanda', tipo: 'faciles', dias: [1, 2] },
  { path: '/rutas/via-verde-del-noroeste', tipo: 'faciles', dias: [1, 2] },
  { path: '/rutas/via-verde-montes-de-hierro', tipo: 'faciles', dias: [1, 1] },
  { path: '/rutas/via-verde-del-maigmo', tipo: 'faciles', dias: [1, 1] },
  { path: '/rutas/via-verde-sierra-norte-de-sevilla', tipo: 'faciles', dias: [1, 1] },
  { path: '/rutas/via-verde-de-alcoi', tipo: 'faciles', dias: [1, 1] },
  { path: '/rutas/via-verde-del-xixarra', tipo: 'faciles', dias: [1, 1] },
  { path: '/rutas/via-verde-de-lucainena', tipo: 'faciles', dias: [1, 1] },
  { path: '/rutas/via-verde-del-eo', tipo: 'faciles', dias: [1, 1] },
  { path: '/rutas/via-verde-compostela-tambre', tipo: 'faciles', dias: [1, 1] },
  { path: '/rutas/via-verde-del-mar', tipo: 'faciles', dias: [1, 1] },
  { path: '/rutas/via-verde-de-la-camocha', tipo: 'faciles', dias: [1, 1] },
  { path: '/rutas/via-verde-de-fuso', tipo: 'faciles', dias: [1, 1] },
  { path: '/rutas/via-verde-de-denia', tipo: 'faciles', dias: [1, 1] },
  { path: '/rutas/via-xurra', tipo: 'faciles', dias: [1, 1] },
  { path: '/rutas/via-verde-manacor-arta', tipo: 'faciles', dias: [1, 1] },
  { path: '/rutas/via-verde-do-salnes', tipo: 'faciles', dias: [1, 1] },
  { path: '/rutas/ruta-del-ferro-i-del-carbo', tipo: 'faciles', dias: [1, 1] },
  { path: '/rutas/via-verde-del-guadiato', tipo: 'faciles', dias: [1, 1] },
  { path: '/rutas/via-verde-de-la-campina', tipo: 'faciles', dias: [1, 2] },
  { path: '/rutas/via-verde-del-pas', tipo: 'faciles', dias: [1, 1] },
  { path: '/rutas/via-verde-del-cidacos', tipo: 'faciles', dias: [1, 1] },
  { path: '/rutas/via-verde-del-urola', tipo: 'faciles', dias: [1, 1] },
  { path: '/rutas/via-verde-del-rio-oja', tipo: 'faciles', dias: [1, 1] },
  { path: '/rutas/via-verde-del-irati', tipo: 'faciles', dias: [1, 1] },
  { path: '/rutas/via-verde-de-torrevieja', tipo: 'faciles', dias: [1, 1] },
  { path: '/rutas/via-verde-del-chicharra-cieza', tipo: 'faciles', dias: [1, 1] },
  { path: '/rutas/via-verde-del-chicharra-yecla', tipo: 'faciles', dias: [1, 1] },
  { path: '/rutas/via-verde-de-la-safor', tipo: 'faciles', dias: [1, 1] },
  { path: '/rutas/via-verde-vegas-del-guadiana', tipo: 'faciles', dias: [1, 2] },
  { path: '/rutas/via-verde-sierra-de-alcaraz', tipo: 'faciles', dias: [1, 2] },
  { path: '/rutas/camino-de-la-lana-en-bicicleta', tipo: 'camino', dias: [9, 11] },
  { path: '/eurovelo/eurovelo-5', tipo: 'eurovelo' },
  { path: '/eurovelo/eurovelo-11', tipo: 'eurovelo' },
  { path: '/eurovelo/eurovelo-4', tipo: 'eurovelo' },
  { path: '/eurovelo/eurovelo-12', tipo: 'eurovelo' },
  { path: '/eurovelo/eurovelo-13', tipo: 'eurovelo' },
];

// Comparativas: van aparte, encima de la lista, porque cubren varias rutas
export const COMPARATIVAS = [
  '/rutas/mejores-rutas-en-espana-para-cicloturismo',
  '/rutas/vias-verdes-de-espana',
  '/rutas/rutas-de-bikepacking-en-espana',
  '/viajar/camino-de-santiago-en-bicicleta',
  '/eurovelo/mapa-eurovelo',
];
