import { useId, type CSSProperties, type SVGProps } from 'react';

/**
 * SurakshaAI — AEGIS FLOW mark.
 * A bold split-S: the cobalt upper arc (detection) and aqua lower arc
 * (protection) flow around a white core point — the person being protected.
 * Two thick strokes only, so it stays clear from hero size down to 16px favicon.
 */
export function Logo(props: SVGProps<SVGSVGElement>) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const bg = `aegis-bg-${uid}`;
  const top = `aegis-top-${uid}`;
  const bottom = `aegis-bottom-${uid}`;
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="SurakshaAI logo" {...props}>
      <defs>
        <linearGradient id={bg} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1D3659" />
          <stop offset="100%" stopColor="#0C1B30" />
        </linearGradient>
        <linearGradient id={top} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5B8CFF" />
          <stop offset="100%" stopColor="#326BFF" />
        </linearGradient>
        <linearGradient id={bottom} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#28C6B7" />
          <stop offset="100%" stopColor="#17A99B" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill={`url(#${bg})`} />
      <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="14.25" fill="none" stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="1.5" />
      <path
        d="M45.5 21.5c-2.4-5.4-7.4-8.5-13.5-8.5-7.8 0-13.2 4.5-13.2 10.8 0 5 3.5 8 8.8 9.8"
        fill="none"
        stroke={`url(#${top})`}
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M18.5 42.5c2.4 5.4 7.4 8.5 13.5 8.5 7.8 0 13.2-4.5 13.2-10.8 0-5-3.5-8-8.8-9.8"
        fill="none"
        stroke={`url(#${bottom})`}
        strokeWidth="9"
        strokeLinecap="round"
      />
      <circle cx="32" cy="32" r="2.6" fill="#F7FAFC" />
    </svg>
  );
}

/** SurakshaAI wordmark: Manrope ExtraBold, tight tracking, gradient "AI". */
export function Wordmark({
  dark = false,
  size = 21,
  style,
}: {
  dark?: boolean;
  size?: number;
  style?: CSSProperties;
}) {
  return (
    <span
      style={{
        fontFamily: 'Manrope, sans-serif',
        fontWeight: 800,
        fontSize: size,
        letterSpacing: '-0.035em',
        lineHeight: 1,
        color: dark ? '#FFFFFF' : '#14243A',
        ...style,
      }}
    >
      Suraksha
      <span
        style={{
          background: 'linear-gradient(100deg, #326BFF 10%, #28C6B7 95%)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          color: 'transparent',
        }}
      >
        AI
      </span>
    </span>
  );
}
