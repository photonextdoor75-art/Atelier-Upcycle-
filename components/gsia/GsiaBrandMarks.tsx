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
    <rect x="0.5" y="0.5" width="23" height="15" rx="2.5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="0.75" />
    <path d="M3 0.5H8V15.5H3C1.61929 15.5 0.5 14.3807 0.5 13V3C0.5 1.61929 1.61929 0.5 3 0.5Z" fill="#000091" />
    <path d="M16 0.5H21C22.3807 0.5 23.5 1.61929 23.5 3V13C23.5 14.3807 22.3807 15.5 21 15.5H16V0.5Z" fill="#E1000F" />
  </svg>
);

export const GsiaMonogram: React.FC<{ variant?: 'light' | 'dark' }> = ({ variant = 'dark' }) => {
  const frameStroke = variant === 'dark' ? '#0B192C' : '#FFFFFF';
  const accentFill = '#B8975A';
  const blueFill = variant === 'dark' ? '#000091' : '#3B82F6';

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-8 h-8 shrink-0"
      aria-hidden="true"
    >
      <rect x="1.5" y="1.5" width="33" height="33" rx="4" stroke={frameStroke} strokeWidth="1.5" />
      <rect x="5.5" y="5.5" width="25" height="25" rx="2" stroke={accentFill} strokeWidth="0.9" strokeOpacity="0.85" />
      <path d="M10.5 13.5H25.5" stroke={frameStroke} strokeWidth="1.75" strokeLinecap="square" />
      <path d="M10.5 18H21" stroke={blueFill} strokeWidth="1.75" strokeLinecap="square" />
      <path d="M10.5 22.5H25.5" stroke={frameStroke} strokeWidth="1.75" strokeLinecap="square" />
      <rect x="23" y="16.75" width="2.5" height="2.5" fill={accentFill} />
    </svg>
  );
};
