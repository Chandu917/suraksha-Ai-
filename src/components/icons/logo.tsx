import type { SVGProps } from 'react';

/** AEGIS FLOW mark: two curved protection paths around a central point. No shield cliché. */
export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="SurakshaAI logo" {...props}>
      <defs>
        <linearGradient id="aegis-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#326BFF" />
          <stop offset="100%" stopColor="#28C6B7" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="#14243A" />
      <path d="M32 10c7 6 14 8 22 8-1 14-7 26-22 36C17 44 11 32 10 18c8 0 15-2 22-8Z" fill="none" stroke="url(#aegis-g)" strokeWidth="4" strokeLinejoin="round" />
      <path d="M32 20c4 3.4 8 4.8 13 5-.7 8.4-4.4 15.4-13 21-8.6-5.6-12.3-12.6-13-21 5-.2 9-1.6 13-5Z" fill="none" stroke="#28C6B7" strokeWidth="3" strokeLinejoin="round" opacity="0.75" />
      <circle cx="32" cy="33" r="4.5" fill="#F7FAFC" />
    </svg>
  );
}
