import React, { useEffect, useRef, useState } from 'react';
import { VolumeX, CloudRain, SunDim, GripVertical } from 'lucide-react';
import { useIsCoarsePointer } from '../../hooks/useIsCoarsePointer';

type LabMode = 'acoustic' | 'monsoon' | 'thermal';
type GlassCompare = 'winora' | 'standard';

interface LabParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

export const PhysicsLab: React.FC = () => {
  const [mode, setMode] = useState<LabMode>('acoustic');
  const [glassType, setGlassType] = useState<GlassCompare>('winora');
  const [barrierRatio, setBarrierRatio] = useState(0.5);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const isCoarse = useIsCoarsePointer();

  const stateRef = useRef({ mode, glassType, barrierRatio });
  useEffect(() => {
    stateRef.current = { mode, glassType, barrierRatio };
  }, [mode, glassType, barrierRatio]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = container.clientWidth;
    let height = container.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      if (!container || !canvas) return;
      width = container.clientWidth;
      height = container.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const count = isCoarse ? 36 : 70;
    const particles: LabParticle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: 1.8 + Math.random() * 2.4,
      vy: (Math.random() - 0.5) * 1.6,
      r: 2 + Math.random() * 2.4,
    }));

    let rafId = 0;
    let time = 0;

    const render = () => {
      rafId = requestAnimationFrame(render);
      time += 0.032;

      const { mode: currentMode, glassType: gType, barrierRatio: ratio } = stateRef.current;
      const midX = width * ratio;
      const isWinora = gType === 'winora';

      ctx.clearRect(0, 0, width, height);

      // Left chaotic storm / acoustic / solar waves
      ctx.strokeStyle = 'rgba(244, 63, 94, 0.4)';
      ctx.lineWidth = 1.6;
      for (let j = 0; j < 3; j++) {
        ctx.beginPath();
        for (let x = 0; x < midX - 18; x += 6) {
          const y = height * (0.28 + j * 0.22) + Math.sin(x * 0.05 + time * 4 + j) * 18;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Right interior waves (calm gold on WINORA, high leakage on Standard)
      ctx.strokeStyle = isWinora ? 'rgba(246, 213, 142, 0.45)' : 'rgba(244, 63, 94, 0.48)';
      for (let j = 0; j < 3; j++) {
        ctx.beginPath();
        for (let x = midX + 20; x < width; x += 6) {
          const amp = isWinora ? 3.5 : 15;
          const freq = isWinora ? 0.02 : 0.05;
          const y = height * (0.28 + j * 0.22) + Math.sin(x * freq + time * 2.2 + j) * amp;
          if (x === midX + 20) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Glass Cross-Section Barrier
      if (isWinora) {
        ctx.fillStyle = 'rgba(147, 197, 253, 0.22)';
        ctx.fillRect(midX - 18, 14, 10, height - 28);
        ctx.fillRect(midX + 8, 14, 10, height - 28);
        ctx.fillStyle = 'rgba(246, 213, 142, 0.14)';
        ctx.fillRect(midX - 8, 14, 16, height - 28);
        ctx.strokeStyle = '#f6d58e';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(midX - 18, 14, 36, height - 28);
      } else {
        ctx.fillStyle = 'rgba(148, 163, 184, 0.28)';
        ctx.fillRect(midX - 4, 14, 8, height - 28);
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 1;
        ctx.strokeRect(midX - 4, 14, 8, height - 28);
      }

      // Particles (acoustic / storm / thermal)
      for (const p of particles) {
        p.x += currentMode === 'monsoon' ? p.vx * 1.4 : p.vx;
        p.y += currentMode === 'monsoon' ? Math.abs(p.vy) + 1.8 : p.vy;

        if (p.y < 10 || p.y > height - 10) {
          if (currentMode === 'monsoon') p.y = 12;
          else p.vy *= -1;
        }

        if (p.x >= midX - 20 && p.x <= midX + 20) {
          if (isWinora && Math.random() < 0.92) {
            p.x = 6;
            p.y = 20 + Math.random() * (height - 40);
          }
        }
        if (p.x > width) {
          p.x = 0;
          p.y = 20 + Math.random() * (height - 40);
        }

        ctx.beginPath();
        if (currentMode === 'monsoon') {
          ctx.strokeStyle =
            p.x < midX ? 'rgba(147, 197, 253, 0.78)' : isWinora ? '#f6d58e' : '#fb7185';
          ctx.lineWidth = 1.6;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - 5, p.y - 7);
          ctx.stroke();
        } else {
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle =
            p.x < midX
              ? currentMode === 'thermal'
                ? '#fb923c'
                : '#fb7185'
              : isWinora
              ? '#f6d58e'
              : '#fb7185';
          ctx.fill();
        }
      }
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [isCoarse]);

  const updatePosition = (clientX: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const ratio = (clientX - rect.left) / rect.width;
    setBarrierRatio(Math.max(0.22, Math.min(0.78, ratio)));
  };

  const tabs: { id: LabMode; label: string; icon: React.ReactNode }[] = [
    { id: 'acoustic', label: 'Acoustic Shield (-42dB)', icon: <VolumeX className="w-3.5 h-3.5" /> },
    { id: 'monsoon', label: 'Monsoon Storm Seal', icon: <CloudRain className="w-3.5 h-3.5" /> },
    { id: 'thermal', label: 'Thermal UV Block', icon: <SunDim className="w-3.5 h-3.5" /> },
  ];

  const isWinora = glassType === 'winora';

  return (
    <div className="rounded-3xl bg-[#050a14] p-4 sm:p-6 shadow-[0_32px_70px_-16px_rgba(5,10,20,0.45)] border border-[#182a4d] text-white">
      {/* Header & Glass Mode Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <span className="text-[10px] font-bold tracking-[0.26em] uppercase text-[#f6d58e]">
            Live Glass Physics Lab
          </span>
          <p className="text-xs text-slate-400 mt-0.5">
            Acoustic &amp; Thermal Barrier Simulation
          </p>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-[#0a1326] border border-white/10">
          <button
            type="button"
            onClick={() => setGlassType('standard')}
            className={`px-3.5 py-1.5 rounded-lg text-xs transition-all ${
              !isWinora
                ? 'font-semibold bg-rose-400 text-[#050a14]'
                : 'font-medium text-slate-300 hover:text-white'
            }`}
          >
            Standard Single Glass
          </button>
          <button
            type="button"
            onClick={() => setGlassType('winora')}
            className={`px-3.5 py-1.5 rounded-lg text-xs transition-all ${
              isWinora
                ? 'font-semibold bg-[#e8bf63] text-[#050a14]'
                : 'font-medium text-slate-300 hover:text-white'
            }`}
          >
            WINORA Double-Glaze
          </button>
        </div>
      </div>

      {/* Simulation Condition Tabs */}
      <div className="flex flex-wrap gap-2 mb-4">
        {tabs.map((tab) => {
          const active = tab.id === mode;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMode(tab.id)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition-all ${
                active
                  ? 'bg-[#e8bf63]/20 text-[#f6d58e] border border-[#f6d58e]/50'
                  : 'bg-white/5 text-slate-300 border border-white/10 hover:text-white'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Live Canvas Stage */}
      <div
        ref={containerRef}
        onPointerDown={(e) => {
          isDraggingRef.current = true;
          updatePosition(e.clientX);
        }}
        onPointerMove={(e) => {
          if (isDraggingRef.current) updatePosition(e.clientX);
        }}
        onPointerUp={() => {
          isDraggingRef.current = false;
        }}
        onPointerLeave={() => {
          isDraggingRef.current = false;
        }}
        className="relative rounded-2xl overflow-hidden bg-[#040811] border border-white/10 h-[270px] sm:h-[300px] cursor-ew-resize select-none touch-none"
      >
        <canvas ref={canvasRef} className="w-full h-full block" />
        <div className="pointer-events-none absolute top-3 left-3 px-2.5 py-1 rounded-md bg-rose-500/20 border border-rose-400/30 text-[10px] font-mono text-rose-200">
          EXTERIOR: STORM &amp; TRAFFIC
        </div>
        <div className="pointer-events-none absolute top-3 right-3 px-2.5 py-1 rounded-md bg-emerald-500/20 border border-emerald-400/30 text-[10px] font-mono text-emerald-200">
          INTERIOR SANCTUARY
        </div>

        {/* Draggable Barrier Handle */}
        <div
          style={{ left: `${barrierRatio * 100}%` }}
          className="pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#f6d58e] bg-[#050a14] text-[#f6d58e] shadow-[0_0_18px_rgba(246,213,142,0.7)]"
        >
          <GripVertical className="w-4 h-4" />
        </div>
      </div>

      {/* Live Numeric Readouts */}
      <div className="grid grid-cols-3 gap-3 mt-4">
        <div className="p-3.5 rounded-xl bg-[#0a1326]/90 border border-white/10">
          <p className="text-[10px] uppercase tracking-wider text-slate-400">Interior Noise</p>
          <p
            className={`font-serif text-xl sm:text-2xl font-bold mt-1 ${
              isWinora ? 'text-emerald-300' : 'text-rose-400'
            }`}
          >
            {isWinora ? '28 dB' : '74 dB'}
          </p>
        </div>
        <div className="p-3.5 rounded-xl bg-[#0a1326]/90 border border-white/10">
          <p className="text-[10px] uppercase tracking-wider text-slate-400">Interior Temp</p>
          <p className="font-serif text-xl sm:text-2xl font-bold text-[#f6d58e] mt-1">
            {isWinora ? '22°C' : '38°C'}
          </p>
        </div>
        <div className="p-3.5 rounded-xl bg-[#0a1326]/90 border border-white/10">
          <p className="text-[10px] uppercase tracking-wider text-slate-400">Energy Blocked</p>
          <p className="font-serif text-xl sm:text-2xl font-bold text-white mt-1">
            {isWinora ? '92%' : '18%'}
          </p>
        </div>
      </div>
    </div>
  );
};
