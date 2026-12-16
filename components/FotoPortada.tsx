// Foto de portada a sangre como <img> real (no fondo CSS): el navegador la descubre en el HTML,
// elige la versión según la pantalla (srcset) y la pide con prioridad alta.
import { aMedida, srcsetDe, medidas } from '@/lib/imagenes';

export default function FotoPortada({ src, alt = '', className = 'foto-portada', sizes = '100vw', prioridad = true }: { src: string; alt?: string; className?: string; sizes?: string; prioridad?: boolean }) {
  const m = medidas(src);
  return (
    <img
      className={className}
      src={aMedida(src, 1400)}
      srcSet={srcsetDe(src)}
      sizes={sizes}
      alt={alt}
      width={m?.width}
      height={m?.height}
      fetchPriority={prioridad ? 'high' : undefined}
      loading={prioridad ? 'eager' : 'lazy'}
      decoding="async"
    />
  );
}
