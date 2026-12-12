import React from 'react';
import type { ProductSystemId } from '../../data/winoraData';

export const MechanicalDiagramSvg: React.FC<{ systemId: ProductSystemId }> = ({ systemId }) => {
  switch (systemId) {
    case 'sliding':
      return (
        <svg viewBox="0 0 120 56" className="w-28 h-12 text-[#e6bd6b]" fill="none">
          <rect x="6" y="8" width="108" height="40" rx="3" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
          <line x1="10" y1="43" x2="110" y2="43" stroke="currentColor" strokeWidth="1.5" />
          <rect
            x="12"
            y="12"
            width="46"
            height="28"
            rx="2"
            fill="currentColor"
            fillOpacity="0.1"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <rect
            x="38"
            y="14"
            width="46"
            height="28"
            rx="2"
            fill="#93c5fd"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="1.5"
            className="transition-transform duration-500 group-hover:translate-x-5"
          />
          <path
            d="M89 28h14m0 0-4-4m4 4-4 4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform duration-500 group-hover:translate-x-1.5"
          />
        </svg>
      );
    case 'casement':
      return (
        <svg viewBox="0 0 120 56" className="w-28 h-12 text-[#e6bd6b]" fill="none">
          <rect x="18" y="8" width="84" height="40" rx="3" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
          <line x1="60" y1="8" x2="60" y2="48" stroke="currentColor" strokeOpacity="0.3" strokeDasharray="3 3" />
          <path
            d="M60 10 L96 4 L96 52 L60 46 Z"
            fill="currentColor"
            fillOpacity="0.14"
            stroke="currentColor"
            strokeWidth="1.5"
            className="origin-[60px_28px] transition-transform duration-500 group-hover:scale-x-75"
          />
          <path
            d="M42 28a18 18 0 0 1 18-18"
            stroke="currentColor"
            strokeOpacity="0.7"
            strokeDasharray="2.5 2.5"
            strokeWidth="1.3"
          />
        </svg>
      );
    case 'sliding-folding':
      return (
        <svg viewBox="0 0 120 56" className="w-28 h-12 text-[#e6bd6b]" fill="none">
          <rect x="8" y="8" width="104" height="40" rx="3" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.5" />
          <g className="transition-transform duration-500 group-hover:-translate-x-3">
            <polygon points="14,12 36,16 36,44 14,44" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.4" />
            <polygon points="36,16 58,12 58,44 36,44" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.4" />
            <polygon points="58,12 80,16 80,44 58,44" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.4" />
          </g>
        </svg>
      );
    case 'tilt-turn':
      return (
        <svg viewBox="0 0 120 56" className="w-28 h-12 text-[#e6bd6b]" fill="none">
          <rect x="30" y="8" width="60" height="40" rx="3" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
          <polygon
            points="34,46 86,46 80,14 40,14"
            fill="currentColor"
            fillOpacity="0.14"
            stroke="currentColor"
            strokeWidth="1.5"
            className="origin-bottom transition-transform duration-500 group-hover:-translate-y-1"
          />
          <path d="M60 22v-9m0 0-3 3m3-3 3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'handrails':
      return (
        <svg viewBox="0 0 120 56" className="w-28 h-12 text-[#e6bd6b]" fill="none">
          <rect x="12" y="42" width="96" height="6" rx="1.5" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="1.3" />
          <rect x="16" y="16" width="88" height="26" fill="#93c5fd" fillOpacity="0.12" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.2" />
          <line x1="10" y1="14" x2="110" y2="14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="transition-all duration-500 group-hover:stroke-[#f8e0ab]" />
          <rect x="26" y="16" width="4" height="26" fill="currentColor" />
          <rect x="58" y="16" width="4" height="26" fill="currentColor" />
          <rect x="90" y="16" width="4" height="26" fill="currentColor" />
        </svg>
      );
    case 'patch-fittings':
      return (
        <svg viewBox="0 0 120 56" className="w-28 h-12 text-[#e6bd6b]" fill="none">
          <rect x="24" y="8" width="34" height="40" fill="#93c5fd" fillOpacity="0.1" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.2" />
          <rect x="60" y="8" width="34" height="40" fill="#93c5fd" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.4" className="origin-right transition-transform duration-500 group-hover:scale-x-90" />
          <rect x="60" y="9" width="12" height="5" rx="1" fill="currentColor" />
          <rect x="60" y="42" width="12" height="5" rx="1" fill="currentColor" />
          <line x1="65" y1="22" x2="65" y2="34" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
};
