import React, { useRef, useState } from 'react';
import { GripVertical, Sun, Sparkles } from 'lucide-react';

export const DaylightComparisonSlider: React.FC = () => {
  const [split, setSplit] = useState(52);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const handleMove = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.max(12, Math.min(88, pct)));
  };

  return (
    <div className="space-y-4">
      <div
        ref={containerRef}
        onPointerDown={(e) => {
          draggingRef.current = true;
          handleMove(e.clientX);
        }}
        onPointerMove={(e) => {
          if (draggingRef.current) handleMove(e.clientX);
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        onPointerLeave={() => {
          draggingRef.current = false;
        }}
        className="relative h-[340px] sm:h-[440px] w-full overflow-hidden rounded-3xl border border-white/15 shadow-luxury cursor-ew-resize select-none touch-none"
      >
        {/* AFTER: WINORA Slimline Frame (Full Layer Underneath) */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85"
            alt="WINORA slimline architectural glazing maximizing daylight"
            className="h-full w-full object-cover brightness-105 contrast-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08111f]/75 via-transparent to-transparent" />
          <div className="absolute bottom-5 right-5 rounded-2xl glass-panel-strong px-4 py-3 text-right max-w-xs">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#e6bd6b]">
              <Sparkles className="w-3.5 h-3.5" /> WINORA Slimline 22mm
            </span>
            <p className="mt-1 text-sm font-semibold text-white">
              +38% More Natural Daylight &amp; -42dB Silence
            </p>
          </div>
        </div>

        {/* BEFORE: Bulky Traditional Frame (Clipped Overlay) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        >
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85"
            alt="Traditional bulky window frames blocking natural daylight"
            className="h-full w-full object-cover brightness-[0.68] saturate-[0.65] contrast-95"
          />
          {/* Simulated Heavy Traditional Mullions */}
          <div className="pointer-events-none absolute inset-0 grid grid-cols-3">
            <div className="border-r-[18px] border-[#1e293b]/85 h-full" />
            <div className="border-r-[18px] border-[#1e293b]/85 h-full" />
            <div />
          </div>
          <div className="pointer-events-none absolute inset-x-0 top-1/2 h-[16px] bg-[#1e293b]/85" />

          <div className="absolute inset-0 bg-gradient-to-t from-[#08111f]/80 via-transparent to-transparent" />
          <div className="absolute bottom-5 left-5 rounded-2xl bg-[#0f172a]/85 border border-white/15 px-4 py-3 max-w-xs backdrop-blur-md">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
              <Sun className="w-3.5 h-3.5" /> Traditional Heavy Frames
            </span>
            <p className="mt-1 text-sm font-semibold text-slate-200">
              Obstructed Views &amp; Acoustic Leakage
            </p>
          </div>
        </div>

        {/* Vertical Gold Divider */}
        <div
          style={{ left: `${split}%` }}
          className="pointer-events-none absolute inset-y-0 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#f3d289] via-[#e6bd6b] to-[#f3d289] shadow-[0_0_20px_rgba(230,189,107,0.9)]"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#f3d289] bg-[#08111f] text-[#e6bd6b] shadow-gold-strong">
            <GripVertical className="w-5 h-5" />
          </div>
        </div>
      </div>

      <p className="text-center text-xs text-slate-400">
        Slide left or right to compare traditional heavy mullions against WINORA ultra-slim
        architectural sightlines.
      </p>
    </div>
  );
};
