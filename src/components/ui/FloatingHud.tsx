import React from 'react';
import { useExperience } from '../../context/ExperienceContext';

const MOOD_LABELS = {
  golden: 'Golden Hour',
  midnight: 'Midnight',
  daylight: 'Daylight',
};

export const FloatingHud: React.FC = () => {
  const { lightingMood, cycleLightingMood, xrayMode, toggleXrayMode, replayIntro } =
    useExperience();

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-1 p-1.5 rounded-full bg-[#0a1326]/88 backdrop-blur-xl border border-[#f6d58e]/35 shadow-[0_14px_40px_rgba(0,0,0,0.55)]">
      <button
        type="button"
        onClick={cycleLightingMood}
        title="Cycle Lighting Mood"
        className="px-3.5 py-2 rounded-full text-xs font-medium text-[#fdf0d1] hover:bg-white/10 transition-all flex items-center gap-1.5"
      >
        <span className="w-2 h-2 rounded-full bg-[#f6d58e] shadow-[0_0_8px_#f6d58e]" />
        <span>{MOOD_LABELS[lightingMood]}</span>
      </button>
      <div className="w-px h-4 bg-white/15" />
      <button
        type="button"
        onClick={toggleXrayMode}
        className={`px-3.5 py-2 rounded-full text-xs font-medium transition-all ${
          xrayMode
            ? 'bg-[#e8bf63]/20 text-[#f6d58e]'
            : 'text-slate-200 hover:bg-white/10'
        }`}
      >
        X-Ray
      </button>
      <div className="w-px h-4 bg-white/15 hidden sm:block" />
      <button
        type="button"
        onClick={replayIntro}
        className="hidden sm:inline-flex px-3.5 py-2 rounded-full text-xs font-semibold bg-[#e8bf63]/20 text-[#fdf0d1] hover:bg-[#e8bf63] hover:text-[#050a14] transition-all"
      >
        Replay Intro
      </button>
    </div>
  );
};
