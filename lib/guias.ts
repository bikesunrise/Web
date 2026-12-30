// Guías de ruta con mapa, perfil y pestañas (components/GuiaRuta.tsx). Una entrada por ruta.
// Lo reescribe contenido/guias/generar.py: no editar a mano.
import rutaDelCarrilet from '@/data/guias/ruta-del-carrilet.json';
import viaVerdeOjosNegros from '@/data/guias/via-verde-ojos-negros.json';
import etapasPirinexus from '@/data/guias/etapas-pirinexus.json';
import caminoDelCidEnBicicleta from '@/data/guias/camino-del-cid-en-bicicleta.json';
import transpirenaicaEnBicicleta from '@/data/guias/transpirenaica-en-bicicleta.json';
import sendaDelOsoEnBicicleta from '@/data/guias/senda-del-oso-en-bicicleta.json';
import viaVerdeDeLaSierra from '@/data/guias/via-verde-de-la-sierra.json';
import viaDeLaPlataEnBicicleta from '@/data/guias/via-de-la-plata-en-bicicleta.json';
import viaVerdeSantanderMediterraneo from '@/data/guias/via-verde-santander-mediterraneo.json';
import transnevadaEnBicicleta from '@/data/guias/transnevada-en-bicicleta.json';
import transandalusEnBicicleta from '@/data/guias/transandalus-en-bicicleta.json';
import viaVerdeDelPlazaola from '@/data/guias/via-verde-del-plazaola.json';
import viaVerdeDelBidasoa from '@/data/guias/via-verde-del-bidasoa.json';
import viaVerdeDelTajuna from '@/data/guias/via-verde-del-tajuna.json';
import viaVerdeDelAceite from '@/data/guias/via-verde-del-aceite.json';
import viaVerdeValDeZafan from '@/data/guias/via-verde-val-de-zafan.json';
import viaVerdeVascoNavarro from '@/data/guias/via-verde-vasco-navarro.json';
import anilloVerdeCiclistaDeMadrid from '@/data/guias/anillo-verde-ciclista-de-madrid.json';
import viaVerdeDelEresma from '@/data/guias/via-verde-del-eresma.json';
import viaVerdeSierraDeLaDemanda from '@/data/guias/via-verde-sierra-de-la-demanda.json';
import viaVerdeDelNoroeste from '@/data/guias/via-verde-del-noroeste.json';
import caminoDeLaLanaEnBicicleta from '@/data/guias/camino-de-la-lana-en-bicicleta.json';
import viaVerdeMontesDeHierro from '@/data/guias/via-verde-montes-de-hierro.json';
import viaVerdeDelMaigmo from '@/data/guias/via-verde-del-maigmo.json';
import viaVerdeSierraNorteDeSevilla from '@/data/guias/via-verde-sierra-norte-de-sevilla.json';
import viaVerdeDeAlcoi from '@/data/guias/via-verde-de-alcoi.json';
import viaVerdeVegasDelGuadiana from '@/data/guias/via-verde-vegas-del-guadiana.json';
import viaVerdeSierraDeAlcaraz from '@/data/guias/via-verde-sierra-de-alcaraz.json';
import viaVerdeDelXixarra from '@/data/guias/via-verde-del-xixarra.json';
import viaVerdeDeLucainena from '@/data/guias/via-verde-de-lucainena.json';
import viaVerdeDelEo from '@/data/guias/via-verde-del-eo.json';
import viaVerdeCompostelaTambre from '@/data/guias/via-verde-compostela-tambre.json';
import viaVerdeDelMar from '@/data/guias/via-verde-del-mar.json';
import viaVerdeDeLaCamocha from '@/data/guias/via-verde-de-la-camocha.json';
import viaVerdeDeFuso from '@/data/guias/via-verde-de-fuso.json';
import viaVerdeDeDenia from '@/data/guias/via-verde-de-denia.json';
import viaVerdeDelPas from '@/data/guias/via-verde-del-pas.json';
import viaVerdeDelCidacos from '@/data/guias/via-verde-del-cidacos.json';
import viaVerdeDelUrola from '@/data/guias/via-verde-del-urola.json';
import viaVerdeDelRioOja from '@/data/guias/via-verde-del-rio-oja.json';
import viaVerdeDelIrati from '@/data/guias/via-verde-del-irati.json';
import viaVerdeDeTorrevieja from '@/data/guias/via-verde-de-torrevieja.json';
import viaVerdeDelChicharraCieza from '@/data/guias/via-verde-del-chicharra-cieza.json';
import viaVerdeDelChicharraYecla from '@/data/guias/via-verde-del-chicharra-yecla.json';
import viaVerdeDeLaSafor from '@/data/guias/via-verde-de-la-safor.json';
import viaXurra from '@/data/guias/via-xurra.json';
import viaVerdeManacorArta from '@/data/guias/via-verde-manacor-arta.json';
import viaVerdeDoSalnes from '@/data/guias/via-verde-do-salnes.json';
import rutaDelFerroIDelCarbo from '@/data/guias/ruta-del-ferro-i-del-carbo.json';
import viaVerdeDelGuadiato from '@/data/guias/via-verde-del-guadiato.json';
import viaVerdeDeLaCampina from '@/data/guias/via-verde-de-la-campina.json';
import canalDeCastillaEnBicicleta from '@/data/guias/canal-de-castilla-en-bicicleta.json';
import caminoFrancesEnBicicleta from '@/data/guias/camino-frances-en-bicicleta.json';
import caminoPortuguesEnBicicleta from '@/data/guias/camino-portugues-en-bicicleta.json';
import caminoDelNorteEnBicicleta from '@/data/guias/camino-del-norte-en-bicicleta.json';
import caminoPrimitivoEnBicicleta from '@/data/guias/camino-primitivo-en-bicicleta.json';
import caminoDeInviernoEnBicicleta from '@/data/guias/camino-de-invierno-en-bicicleta.json';
import caminoLebaniegoEnBicicleta from '@/data/guias/camino-lebaniego-en-bicicleta.json';
import caminoInglesEnBicicleta from '@/data/guias/camino-ingles-en-bicicleta.json';
import caminoMozarabeEnBicicleta from '@/data/guias/camino-mozarabe-en-bicicleta.json';
import caminoSanabresEnBicicleta from '@/data/guias/camino-sanabres-en-bicicleta.json';
import caminoDeFisterraYMuxiaEnBicicleta from '@/data/guias/camino-de-fisterra-y-muxia-en-bicicleta.json';
import caminoDelSalvadorEnBicicleta from '@/data/guias/camino-del-salvador-en-bicicleta.json';
import sendaDelDueroEnBicicleta from '@/data/guias/senda-del-duero-en-bicicleta.json';
import caminoNaturalDelTajo from '@/data/guias/camino-natural-del-tajo.json';
import caminoNaturalDelGuadiana from '@/data/guias/camino-natural-del-guadiana.json';
import donanaEnBicicleta from '@/data/guias/donana-en-bicicleta.json';
import rutaMontanasVacias from '@/data/guias/ruta-montanas-vacias.json';
import type { Guia } from '@/components/GuiaRuta';

export const GUIAS: Record<string, Guia> = {
  '/rutas/ruta-del-carrilet': rutaDelCarrilet as unknown as Guia,
  '/rutas/via-verde-ojos-negros': viaVerdeOjosNegros as unknown as Guia,
  '/rutas/etapas-pirinexus': etapasPirinexus as unknown as Guia,
  '/rutas/camino-del-cid-en-bicicleta': caminoDelCidEnBicicleta as unknown as Guia,
  '/rutas/transpirenaica-en-bicicleta': transpirenaicaEnBicicleta as unknown as Guia,
  '/rutas/senda-del-oso-en-bicicleta': sendaDelOsoEnBicicleta as unknown as Guia,
  '/rutas/via-verde-de-la-sierra': viaVerdeDeLaSierra as unknown as Guia,
  '/rutas/via-de-la-plata-en-bicicleta': viaDeLaPlataEnBicicleta as unknown as Guia,
  '/rutas/via-verde-santander-mediterraneo': viaVerdeSantanderMediterraneo as unknown as Guia,
  '/rutas/transnevada-en-bicicleta': transnevadaEnBicicleta as unknown as Guia,
  '/rutas/transandalus-en-bicicleta': transandalusEnBicicleta as unknown as Guia,
  '/rutas/via-verde-del-plazaola': viaVerdeDelPlazaola as unknown as Guia,
  '/rutas/via-verde-del-bidasoa': viaVerdeDelBidasoa as unknown as Guia,
  '/rutas/via-verde-del-tajuna': viaVerdeDelTajuna as unknown as Guia,
  '/rutas/via-verde-del-aceite': viaVerdeDelAceite as unknown as Guia,
  '/rutas/via-verde-val-de-zafan': viaVerdeValDeZafan as unknown as Guia,
  '/rutas/via-verde-vasco-navarro': viaVerdeVascoNavarro as unknown as Guia,
  '/rutas/anillo-verde-ciclista-de-madrid': anilloVerdeCiclistaDeMadrid as unknown as Guia,
  '/rutas/via-verde-del-eresma': viaVerdeDelEresma as unknown as Guia,
  '/rutas/via-verde-sierra-de-la-demanda': viaVerdeSierraDeLaDemanda as unknown as Guia,
  '/rutas/via-verde-del-noroeste': viaVerdeDelNoroeste as unknown as Guia,
  '/rutas/camino-de-la-lana-en-bicicleta': caminoDeLaLanaEnBicicleta as unknown as Guia,
  '/rutas/via-verde-montes-de-hierro': viaVerdeMontesDeHierro as unknown as Guia,
  '/rutas/via-verde-del-maigmo': viaVerdeDelMaigmo as unknown as Guia,
  '/rutas/via-verde-sierra-norte-de-sevilla': viaVerdeSierraNorteDeSevilla as unknown as Guia,
  '/rutas/via-verde-de-alcoi': viaVerdeDeAlcoi as unknown as Guia,
  '/rutas/via-verde-vegas-del-guadiana': viaVerdeVegasDelGuadiana as unknown as Guia,
  '/rutas/via-verde-sierra-de-alcaraz': viaVerdeSierraDeAlcaraz as unknown as Guia,
  '/rutas/via-verde-del-xixarra': viaVerdeDelXixarra as unknown as Guia,
  '/rutas/via-verde-de-lucainena': viaVerdeDeLucainena as unknown as Guia,
  '/rutas/via-verde-del-eo': viaVerdeDelEo as unknown as Guia,
  '/rutas/via-verde-compostela-tambre': viaVerdeCompostelaTambre as unknown as Guia,
  '/rutas/via-verde-del-mar': viaVerdeDelMar as unknown as Guia,
  '/rutas/via-verde-de-la-camocha': viaVerdeDeLaCamocha as unknown as Guia,
  '/rutas/via-verde-de-fuso': viaVerdeDeFuso as unknown as Guia,
  '/rutas/via-verde-de-denia': viaVerdeDeDenia as unknown as Guia,
  '/rutas/via-verde-del-pas': viaVerdeDelPas as unknown as Guia,
  '/rutas/via-verde-del-cidacos': viaVerdeDelCidacos as unknown as Guia,
  '/rutas/via-verde-del-urola': viaVerdeDelUrola as unknown as Guia,
  '/rutas/via-verde-del-rio-oja': viaVerdeDelRioOja as unknown as Guia,
  '/rutas/via-verde-del-irati': viaVerdeDelIrati as unknown as Guia,
  '/rutas/via-verde-de-torrevieja': viaVerdeDeTorrevieja as unknown as Guia,
  '/rutas/via-verde-del-chicharra-cieza': viaVerdeDelChicharraCieza as unknown as Guia,
  '/rutas/via-verde-del-chicharra-yecla': viaVerdeDelChicharraYecla as unknown as Guia,
  '/rutas/via-verde-de-la-safor': viaVerdeDeLaSafor as unknown as Guia,
  '/rutas/via-xurra': viaXurra as unknown as Guia,
  '/rutas/via-verde-manacor-arta': viaVerdeManacorArta as unknown as Guia,
  '/rutas/via-verde-do-salnes': viaVerdeDoSalnes as unknown as Guia,
  '/rutas/ruta-del-ferro-i-del-carbo': rutaDelFerroIDelCarbo as unknown as Guia,
  '/rutas/via-verde-del-guadiato': viaVerdeDelGuadiato as unknown as Guia,
  '/rutas/via-verde-de-la-campina': viaVerdeDeLaCampina as unknown as Guia,
  '/rutas/canal-de-castilla-en-bicicleta': canalDeCastillaEnBicicleta as unknown as Guia,
  '/rutas/camino-frances-en-bicicleta': caminoFrancesEnBicicleta as unknown as Guia,
  '/rutas/camino-portugues-en-bicicleta': caminoPortuguesEnBicicleta as unknown as Guia,
  '/rutas/camino-del-norte-en-bicicleta': caminoDelNorteEnBicicleta as unknown as Guia,
  '/rutas/camino-primitivo-en-bicicleta': caminoPrimitivoEnBicicleta as unknown as Guia,
  '/rutas/camino-de-invierno-en-bicicleta': caminoDeInviernoEnBicicleta as unknown as Guia,
  '/rutas/camino-lebaniego-en-bicicleta': caminoLebaniegoEnBicicleta as unknown as Guia,
  '/rutas/camino-ingles-en-bicicleta': caminoInglesEnBicicleta as unknown as Guia,
  '/rutas/camino-mozarabe-en-bicicleta': caminoMozarabeEnBicicleta as unknown as Guia,
  '/rutas/camino-sanabres-en-bicicleta': caminoSanabresEnBicicleta as unknown as Guia,
  '/rutas/camino-de-fisterra-y-muxia-en-bicicleta': caminoDeFisterraYMuxiaEnBicicleta as unknown as Guia,
  '/rutas/camino-del-salvador-en-bicicleta': caminoDelSalvadorEnBicicleta as unknown as Guia,
  '/rutas/senda-del-duero-en-bicicleta': sendaDelDueroEnBicicleta as unknown as Guia,
  '/rutas/camino-natural-del-tajo': caminoNaturalDelTajo as unknown as Guia,
  '/rutas/camino-natural-del-guadiana': caminoNaturalDelGuadiana as unknown as Guia,
  '/rutas/donana-en-bicicleta': donanaEnBicicleta as unknown as Guia,
  '/rutas/ruta-montanas-vacias': rutaMontanasVacias as unknown as Guia,
};
