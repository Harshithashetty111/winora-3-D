import React, { useEffect, useRef } from 'react';
import { useIsCoarsePointer } from '../../hooks/useIsCoarsePointer';

export const ArchitecturalCursor: React.FC = () => {
  const isCoarse = useIsCoarsePointer();
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isCoarse) return;
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.left = `${mx}px`;
      dot.style.top = `${my}px`;

      const target = e.target as HTMLElement | null;
      const inDragZone = Boolean(target?.closest('.drag-3d-zone'));
      const inInteractive = Boolean(target?.closest('a, button, .interactive'));

      ring.classList.toggle('drag-mode', inDragZone);
      dot.classList.toggle('hidden-dot', inDragZone);
      ring.classList.toggle('expanded', !inDragZone && inInteractive);
    };

    const tick = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.left = `${rx}px`;
      ring.style.top = `${ry}px`;
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [isCoarse]);

  if (isCoarse) return null;

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true">
        <span className="cursor-ring-label">DRAG 3D</span>
      </div>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  );
};
