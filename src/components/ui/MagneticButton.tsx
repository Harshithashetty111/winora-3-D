import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useIsCoarsePointer } from '../../hooks/useIsCoarsePointer';

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'gold' | 'outline' | 'glass';
  className?: string;
  disabled?: boolean;
  ariaLabel?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  onClick,
  href,
  type = 'button',
  variant = 'gold',
  className = '',
  disabled = false,
  ariaLabel,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isCoarse = useIsCoarsePointer();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isCoarse || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    setOffset({
      x: Math.max(-10, Math.min(10, relX * 0.24)),
      y: Math.max(-8, Math.min(8, relY * 0.24)),
    });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const baseStyles =
    'relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide transition-colors duration-300 cursor-pointer select-none disabled:opacity-60 disabled:cursor-not-allowed';

  const variantStyles = {
    gold: 'bg-gradient-to-r from-[#e6bd6b] via-[#f3d289] to-[#e6bd6b] text-[#08111f] shadow-[0_10px_28px_rgba(230,189,107,0.28)] hover:shadow-[0_14px_36px_rgba(230,189,107,0.45)] btn-sheen-sweep',
    outline:
      'border border-[#e6bd6b]/45 bg-[#08111f]/40 text-[#f3d289] backdrop-blur-md hover:border-[#e6bd6b] hover:bg-[#e6bd6b]/15 btn-sheen-sweep',
    glass:
      'glass-panel text-slate-100 hover:border-[#e6bd6b]/50 hover:text-[#f3d289] btn-sheen-sweep',
  }[variant];

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 260, damping: 18, mass: 0.5 }}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          onClick={onClick}
          aria-label={ariaLabel}
          className={`${baseStyles} ${variantStyles} ${className}`}
        >
          {children}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          aria-label={ariaLabel}
          className={`${baseStyles} ${variantStyles} ${className}`}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
};
