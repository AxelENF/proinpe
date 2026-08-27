import React from 'react';

export const PigIcon = ({ size = 20, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="5" y="7" width="14" height="11" rx="4" />
    <rect x="10" y="11" width="4" height="3" rx="1.5" />
    <path d="M8 7c-.5-1.5-1.5-2-2.5-1.5" />
    <path d="M16 7c.5-1.5 1.5-2 2.5-1.5" />
    <circle cx="9" cy="9.5" r="0.75" fill="currentColor" />
    <circle cx="15" cy="9.5" r="0.75" fill="currentColor" />
    <path d="M7 18v3M10 18v3M14 18v3M17 18v3" />
  </svg>
);

export const ChickenIcon = ({ size = 20, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 10a3 3 0 0 1 6 0v2a5 5 0 0 1-10 0v-2z" />
    <path d="M15 11l4-1-1 2" />
    <path d="M12 4c.5-1 1.5-1 2 0s0 2-2 2" />
    <circle cx="11.5" cy="9" r="0.5" fill="currentColor" />
    <path d="M7 16v4M11 16v4" />
  </svg>
);

export const CowIcon = ({ size = 20, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="6" y="9" width="12" height="10" rx="3" />
    <rect x="8" y="14" width="8" height="4" rx="2" />
    <circle cx="10" cy="16" r="0.5" fill="currentColor" />
    <circle cx="14" cy="16" r="0.5" fill="currentColor" />
    <circle cx="9" cy="11.5" r="0.75" fill="currentColor" />
    <circle cx="15" cy="11.5" r="0.75" fill="currentColor" />
    <path d="M5 9c-.5-1.5-1.5-2-3-1.5" />
    <path d="M19 9c.5-1.5 1.5-2 3-1.5" />
    <path d="M6 10a1.5 1.5 0 0 0-2 2" />
    <path d="M18 10a1.5 1.5 0 0 1 2 2" />
  </svg>
);

export const SheepIcon = ({ size = 20, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="6" y="8" width="12" height="10" rx="3" />
    <path d="M5 7c-.8 0-1.5.7-1.5 1.5S4.2 10 5 10" />
    <path d="M19 7c.8 0 1.5.7 1.5 1.5S19.8 10 19 10" />
    <circle cx="9" cy="11" r="0.75" fill="currentColor" />
    <circle cx="15" cy="11" r="0.75" fill="currentColor" />
    <path d="M10 14c0 1 2 1 2 0" />
    <path d="M7 18v3M11 18v3M13 18v3M17 18v3" />
  </svg>
);
