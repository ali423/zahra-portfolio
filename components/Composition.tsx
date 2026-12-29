import type { CSSProperties } from 'react';
import type { Composition as Comp, Project } from '@/lib/content';

const CUT_DIMS: Record<string, [number, number]> = {
  power: [1300, 807],
  flow: [1024, 1013],
  plant: [815, 1050],
  form: [814, 1050],
  grid: [1100, 842],
  cycle: [840, 1000],
  stock: [1050, 947],
};

function layerVars(prefix: string, layer: { w: number; x: number; b: number; rot?: number } | null | undefined): Record<string, string> {
  if (!layer) return {};
  return {
    [`--${prefix}w`]: `${layer.w}%`,
    [`--${prefix}x`]: `${layer.x}%`,
    [`--${prefix}b`]: `${layer.b}%`,
    [`--${prefix}rot`]: `${layer.rot ?? 0}deg`,
  };
}

function vars(comp: Comp): CSSProperties {
  const out: Record<string, string> = {
    '--c-bg': comp.bg,
    '--word-color': comp.wordColor,
    '--word-size': String(comp.wordSize),
    '--word-x': `${comp.wordX}%`,
    '--word-y': `${comp.wordY}%`,
    '--word-track': `${comp.wordTracking ?? -0.04}em`,
    '--word-weight': String(comp.wordWeight ?? 700),
    '--aspect': comp.aspect,
    '--m-aspect': comp.mobile.aspect,
    '--m-word-size': String(comp.mobile.wordSize),
    '--m-word-x': `${comp.mobile.wordX}%`,
    '--m-word-y': `${comp.mobile.wordY}%`,
    ...layerVars('cut-', comp.cutout),
    ...layerVars('m-cut-', comp.mobile.cutout),
    ...layerVars('ph-', comp.photo),
    ...layerVars('m-ph-', comp.mobile.photo),
  };
  return out as CSSProperties;
}

export default function Composition({ project, variant = 'card' }: { project: Project; variant?: 'card' | 'banner' }) {
  const comp = project.composition;
  const dims = CUT_DIMS[project.id];
  const photo = comp.photo ? project.gallery[0] : null;

  return (
    <div className={`comp comp--${variant}`} style={vars(comp)} aria-hidden="true">
      <div className="comp-frame">
        <div className="comp-word">
          <span>{comp.word}</span>
        </div>

        {comp.cutout && dims && (
          <img
            className="comp-cutout"
            src={`/images/models/${project.id}.webp`}
            width={dims[0]}
            height={dims[1]}
            alt=""
            loading="lazy"
            decoding="async"
            draggable={false}
          />
        )}

        {comp.photo && photo && (
          <div className="comp-photo">
            <img src={photo.src} width={photo.w} height={photo.h} alt="" loading="lazy" decoding="async" draggable={false} />
          </div>
        )}
      </div>
    </div>
  );
}
