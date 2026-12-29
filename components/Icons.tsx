import type { SVGProps } from 'react';

type P = SVGProps<SVGSVGElement> & { size?: number };

const base = (size = 18) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
});

export function ArrowUpRight({ size = 18, ...rest }: P) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function ArrowDown({ size = 18, ...rest }: P) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M12 4v15m-6-6 6 6 6-6" />
    </svg>
  );
}

export function ArrowUp({ size = 18, ...rest }: P) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M12 20V5m-6 6 6-6 6 6" />
    </svg>
  );
}

export function ArrowLeft({ size = 18, ...rest }: P) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M19 12H5m6-6-6 6 6 6" />
    </svg>
  );
}

export function ArrowRight({ size = 18, ...rest }: P) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

export function Plus({ size = 18, ...rest }: P) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M12 4v16M4 12h16" />
    </svg>
  );
}

export function Close({ size = 18, ...rest }: P) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="m5 5 14 14M19 5 5 19" />
    </svg>
  );
}

export function Sun({ size = 18, ...rest }: P) {
  return (
    <svg {...base(size)} {...rest}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
    </svg>
  );
}

export function Moon({ size = 18, ...rest }: P) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M20 14.2A8.2 8.2 0 0 1 9.8 4 8.4 8.4 0 1 0 20 14.2Z" />
    </svg>
  );
}

/* Pixel-style marks used in the process list — a nod to the small squares of a model base. */
export function ProcessIcon({ kind }: { kind: 'draw' | 'cut' | 'pipe' | 'light' }) {
  const common = {
    width: 44,
    height: 44,
    viewBox: '0 0 44 44',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };
  if (kind === 'draw') {
    return (
      <svg {...common}>
        <rect x="6" y="6" width="16" height="16" />
        <rect x="22" y="22" width="16" height="16" />
        <path d="M22 6h16v16M6 22v16h16" strokeDasharray="3 4" />
        <path d="M30 30h8v8" />
      </svg>
    );
  }
  if (kind === 'cut') {
    return (
      <svg {...common}>
        <path d="M8 8h28M8 36h28" />
        <path d="m14 14 16 16M30 14 14 30" />
        <rect x="19" y="19" width="6" height="6" />
        <path d="M8 12v-4h4M36 12v-4h-4M8 32v4h4M36 32v4h-4" />
      </svg>
    );
  }
  if (kind === 'pipe') {
    return (
      <svg {...common}>
        <path d="M6 14h14a4 4 0 0 1 4 4v8a4 4 0 0 0 4 4h10" />
        <path d="M6 22h8a4 4 0 0 0 4-4v-4a4 4 0 0 1 4-4h16" />
        <path d="M10 10v8M34 10v8M34 26v8" />
        <rect x="17" y="20" width="6" height="6" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <rect x="8" y="8" width="28" height="28" strokeDasharray="3 4" />
      <rect x="15" y="15" width="14" height="14" />
      <path d="M22 4v4M22 36v4M4 22h4M36 22h4" />
      <path d="m9 9 5 5M35 9l-5 5M9 35l5-5M35 35l-5-5" />
    </svg>
  );
}
