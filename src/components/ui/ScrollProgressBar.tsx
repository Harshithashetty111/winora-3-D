import React, { useEffect, useState } from 'react';

export const ScrollProgressBar: React.FC = () => {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setPct(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{ width: `${pct}%` }}
      className="fixed top-0 left-0 h-[2.5px] z-[120] pointer-events-none bg-gradient-to-r from-[#9e701c] via-[#f6d58e] to-[#fff6db] shadow-[0_0_14px_rgba(246,213,142,0.9)]"
    />
  );
};
