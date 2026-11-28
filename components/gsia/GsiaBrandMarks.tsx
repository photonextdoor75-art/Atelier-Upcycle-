import React from 'react';

export const FrenchFlagMicroBadge: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    width="18"
    height="12"
    viewBox="0 0 18 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`shrink-0 ${className}`}
    role="img"
    aria-label="France"
  >
    <rect x="0.25" y="0.25" width="17.5" height="11.5" rx="2" fill="#FFFFFF" stroke="#94A3B8" strokeOpacity="0.35" strokeWidth="0.5" />
    <path d="M2 0.25H6V11.75H2C1.0335 11.75 0.25 10.9665 0.25 10V2C0.25 1.0335 1.0335 0.25 2 0.25Z" fill="#000091" />
    <path d="M12 0.25H16C16.9665 0.25 17.75 1.0335 17.75 2V10C17.75 10.9665 16.9665 11.75 16 11.75H12V0.25Z" fill="#E1000F" />
  </svg>
);

export const GsiaMonogram: React.FC = () => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-7 h-7 shrink-0"
    aria-hidden="true"
  >
    <rect x="1" y="1" width="30" height="30" rx="6" fill="#0C111D" stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="1" />
    <path d="M16 7L24 11.5V20.5L16 25L8 20.5V11.5L16 7Z" stroke="#3B82F6" strokeWidth="1.4" />
    <circle cx="16" cy="16" r="2.25" fill="#C8A86B" />
  </svg>
);
