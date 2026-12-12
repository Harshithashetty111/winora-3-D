import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useExperience } from '../../context/ExperienceContext';

export const Preloader: React.FC = () => {
  const { preloaderKey } = useExperience();
  const [visible, setVisible] = useState(true);
  const [drawing, setDrawing] = useState(false);
  const [burst, setBurst] = useState(false);
  const [doorsOpen, setDoorsOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setVisible(true);
    setDrawing(false);
    setBurst(false);
    setDoorsOpen(false);
    setProgress(0);

    const drawTimer = window.setTimeout(() => setDrawing(true), 60);
    let count = 0;
    let openTimer = 0;
    let hideTimer = 0;

    const interval = window.setInterval(() => {
      count += 4;
      if (count >= 100) {
        count = 100;
        window.clearInterval(interval);
        setBurst(true);
        openTimer = window.setTimeout(() => setDoorsOpen(true), 300);
        hideTimer = window.setTimeout(() => setVisible(false), 1450);
      }
      setProgress(count);
    }, 26);

    return () => {
      window.clearTimeout(drawTimer);
      window.clearInterval(interval);
      window.clearTimeout(openTimer);
      window.clearTimeout(hideTimer);
    };
  }, [preloaderKey]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key={`preloader-${preloaderKey}`}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.3 } }}
          style={{ perspective: '1400px' }}
          className={`fixed inset-0 z-[9990] overflow-hidden ${
            doorsOpen ? 'pointer-events-none' : 'pointer-events-all'
          }`}
          aria-hidden="true"
        >
          {/* Left 3D Glass Door */}
          <div
            style={{
              transformOrigin: 'left center',
              transform: doorsOpen ? 'translateX(-104%) rotateY(14deg)' : 'translateX(0)',
              transition:
                'transform 1.25s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.6s ease 0.7s',
            }}
            className="absolute top-0 bottom-0 left-0 w-[50.2%] bg-gradient-to-br from-[#0a1326]/97 to-[#050a14]/99 backdrop-blur-2xl border-r border-[#f6d58e]/55"
          >
            <div className="absolute inset-5 border border-[#f6d58e]/20 pointer-events-none" />
          </div>

          {/* Right 3D Glass Door */}
          <div
            style={{
              transformOrigin: 'right center',
              transform: doorsOpen ? 'translateX(104%) rotateY(-14deg)' : 'translateX(0)',
              transition:
                'transform 1.25s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.6s ease 0.7s',
            }}
            className="absolute top-0 bottom-0 right-0 w-[50.2%] bg-gradient-to-bl from-[#0a1326]/97 to-[#050a14]/99 backdrop-blur-2xl border-l border-[#f6d58e]/55"
          >
            <div className="absolute inset-5 border border-[#f6d58e]/20 pointer-events-none" />
          </div>

          {/* Vertical Gold Laser Burst */}
          <div
            style={{
              height: burst ? '100%' : '0%',
              width: doorsOpen ? '140px' : '4px',
              opacity: doorsOpen ? 0 : burst ? 1 : 0,
              transition:
                'height 0.6s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease, width 0.5s ease',
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[5] bg-gradient-to-b from-transparent via-[#fff6db] to-transparent shadow-[0_0_40px_10px_rgba(246,213,142,0.85)]"
          />

          {/* Center Blueprint SVG + Wordmark + Counter */}
          <div
            style={{
              opacity: doorsOpen ? 0 : 1,
              transform: doorsOpen ? 'scale(1.14)' : 'scale(1)',
              transition: 'opacity 0.45s ease, transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
            className="absolute inset-0 z-10 flex flex-col items-center justify-center"
          >
            <svg
              className="w-24 h-24 text-[#f6d58e] mb-5 drop-shadow-[0_0_24px_rgba(246,213,142,0.55)]"
              viewBox="0 0 100 100"
              fill="none"
            >
              {[
                <rect
                  key="r"
                  x="14"
                  y="12"
                  width="72"
                  height="76"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  style={{
                    strokeDasharray: 420,
                    strokeDashoffset: drawing ? 0 : 420,
                    transition: 'stroke-dashoffset 1.2s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                />,
                <line
                  key="l1"
                  x1="50"
                  y1="12"
                  x2="50"
                  y2="88"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  style={{
                    strokeDasharray: 420,
                    strokeDashoffset: drawing ? 0 : 420,
                    transition: 'stroke-dashoffset 1.2s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                />,
                <line
                  key="l2"
                  x1="14"
                  y1="50"
                  x2="86"
                  y2="50"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeOpacity="0.5"
                  style={{
                    strokeDasharray: 420,
                    strokeDashoffset: drawing ? 0 : 420,
                    transition: 'stroke-dashoffset 1.2s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                />,
                <path
                  key="p"
                  d="M26 76V30L50 18L74 30V76"
                  stroke="#fff6db"
                  strokeWidth="1.8"
                  style={{
                    strokeDasharray: 420,
                    strokeDashoffset: drawing ? 0 : 420,
                    transition: 'stroke-dashoffset 1.2s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                />,
              ]}
            </svg>

            <span className="font-serif text-3xl sm:text-4xl tracking-[0.42em] text-white font-semibold">
              WINORA
            </span>
            <div className="mt-4 flex items-center gap-3">
              <span className="text-[10px] tracking-[0.35em] text-[#f6d58e]/80 uppercase">
                Initializing 3D Facade
              </span>
              <span className="font-mono text-xs font-bold text-[#f6d58e] w-10 text-right tabular-nums">
                {progress}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
