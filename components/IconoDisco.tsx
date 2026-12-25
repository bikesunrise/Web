import { ICONOS } from '@/lib/iconos';
/** Icono con disco de lib/iconos.ts para usar en JSX. Los dibujos van en <IconosSprite/> (app/layout.tsx). */
export default function IconoDisco({ n, size, className }: { n: string; size?: number; className?: string }) {
  return <span className={'bs-ico ' + (className ?? '')} style={size ? { width: size, height: size } : undefined} aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONOS[n] ?? '' }} />;
}
