import React, { createContext, useContext, useState, useCallback } from 'react';
import type { ProductSystemId } from '../data/winoraData';

export type HeroAnimationMode = 'slide' | 'bifold' | 'casement' | 'tilt';
export type HeroLightingMood = 'golden' | 'midnight' | 'daylight';

interface ExperienceContextValue {
  heroMode: HeroAnimationMode;
  setHeroMode: (mode: HeroAnimationMode) => void;
  lightingMood: HeroLightingMood;
  setLightingMood: (mood: HeroLightingMood) => void;
  cycleLightingMood: () => void;
  xrayMode: boolean;
  toggleXrayMode: () => void;
  preloaderKey: number;
  replayIntro: () => void;
  studioSystem: ProductSystemId | null;
  openStudioModal: (system: ProductSystemId) => void;
  closeStudioModal: () => void;
}

const ExperienceContext = createContext<ExperienceContextValue | undefined>(undefined);

export const ExperienceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [heroMode, setHeroMode] = useState<HeroAnimationMode>('slide');
  const [lightingMood, setLightingMood] = useState<HeroLightingMood>('golden');
  const [xrayMode, setXrayMode] = useState(false);
  const [preloaderKey, setPreloaderKey] = useState(0);
  const [studioSystem, setStudioSystem] = useState<ProductSystemId | null>(null);

  const cycleLightingMood = useCallback(() => {
    setLightingMood((prev) => {
      const order: HeroLightingMood[] = ['golden', 'midnight', 'daylight'];
      return order[(order.indexOf(prev) + 1) % order.length];
    });
  }, []);

  const toggleXrayMode = useCallback(() => {
    setXrayMode((prev) => !prev);
  }, []);

  const replayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setPreloaderKey((k) => k + 1);
  }, []);

  const openStudioModal = useCallback((system: ProductSystemId) => {
    setStudioSystem(system);
  }, []);

  const closeStudioModal = useCallback(() => {
    setStudioSystem(null);
  }, []);

  return (
    <ExperienceContext.Provider
      value={{
        heroMode,
        setHeroMode,
        lightingMood,
        setLightingMood,
        cycleLightingMood,
        xrayMode,
        toggleXrayMode,
        preloaderKey,
        replayIntro,
        studioSystem,
        openStudioModal,
        closeStudioModal,
      }}
    >
      {children}
    </ExperienceContext.Provider>
  );
};

export const useExperience = () => {
  const ctx = useContext(ExperienceContext);
  if (!ctx) throw new Error('useExperience must be used inside ExperienceProvider');
  return ctx;
};
