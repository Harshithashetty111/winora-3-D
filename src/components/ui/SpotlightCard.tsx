import React, { useRef, useState } from 'react';
import { useIsCoarsePointer } from '../../hooks/useIsCoarsePointer';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: 'dark' | 'light';
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  onClick,
  variant = 'dark',
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const isCoarse = useIsCoarsePointer();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;

    setSpot({ x: xPct, y: yPct, active: true });

    if (!isCoarse) {
      const rx = ((yPct - 50) / 50) * -6.5;
      const ry = ((xPct - 50) / 50) * 6.5;
      setTilt({ rx, ry });
    }
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
    setSpot((prev) => ({ ...prev, active: false }));
  };

  const surfaceClass =
    variant === 'dark'
      ? 'bg-[#0b1628]/75 border border-white/10 text-slate-100'
      : 'bg-white border border-slate-200/80 text-slate-900 shadow-lg';

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: isCoarse
          ? undefined
          : `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(0)`,
        transition: spot.active
          ? 'transform 120ms cubic-bezier(0.22, 1, 0.36, 1), border-color 250ms ease'
          : 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1), border-color 250ms ease',
      }}
      className={`group relative overflow-hidden rounded-2xl ${surfaceClass} ${
        spot.active ? 'border-[#e6bd6b]/55' : ''
      } ${className}`}
    >
      {/* Cursor-tracking gold radial spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${spot.x}% ${spot.y}%, rgba(230, 189, 107, ${
            variant === 'dark' ? '0.16' : '0.14'
          }), transparent 65%)`,
        }}
      />
      {/* Top hairline gold highlight */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0.25,
          background:
            'linear-gradient(90deg, transparent, rgba(230, 189, 107, 0.75), transparent)',
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};
