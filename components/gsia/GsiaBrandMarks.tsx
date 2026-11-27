import React from 'react';

export const FrenchFlagSvg: React.FC<{ className?: string }> = ({ className = 'w-5 h-3.5' }) => (
  <svg
    viewBox="0 0 24 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`shrink-0 ${className}`}
    role="img"
    aria-label="Drapeau français"
  >
    <rect x="0.5" y="0.5" width="23" height="15" rx="2.5" fill="#FFFFFF" stroke="#94A3B8" strokeOpacity="0.4" strokeWidth="0.75" />
    <path d="M3 0.5H8V15.5H3C1.61929 15.5 0.5 14.3807 0.5 13V3C0.5 1.61929 1.61929 0.5 3 0.5Z" fill="#000091" />
    <path d="M16 0.5H21C22.3807 0.5 23.5 1.61929 23.5 3V13C23.5 14.3807 22.3807 15.5 21 15.5H16V0.5Z" fill="#E1000F" />
  </svg>
);

export const GsiaMonogram: React.FC<{ variant?: 'light' | 'dark' }> = ({ variant = 'dark' }) => {
  const outerStroke = variant === 'dark' ? '#FFFFFF' : '#060913';
  const cobalt = '#3B82F6';
  const champagne = '#C8A86B';

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-8 h-8 shrink-0"
      aria-hidden="true"
    >
      <rect x="1.5" y="1.5" width="33" height="33" rx="6" stroke={outerStroke} strokeOpacity="0.22" strokeWidth="1.25" />
      <path d="M18 6.5L27.5 12V24L18 29.5L8.5 24V12L18 6.5Z" stroke={cobalt} strokeWidth="1.5" />
      <path d="M18 11.5L23.5 14.7V21.3L18 24.5L12.5 21.3V14.7L18 11.5Z" stroke={champagne} strokeWidth="1.25" />
      <circle cx="18" cy="18" r="2" fill={outerStroke} />
    </svg>
  );
};
