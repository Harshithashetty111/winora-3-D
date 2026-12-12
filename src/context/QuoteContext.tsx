import React, { createContext, useContext, useState, useCallback } from 'react';
import type { FrameFinish } from '../components/3d/Winora3DWindow';

interface QuoteContextValue {
  isOpen: boolean;
  preselectedProduct: string;
  preselectedFinish: FrameFinish;
  openQuoteModal: (product?: string, finish?: FrameFinish) => void;
  closeQuoteModal: () => void;
}

const QuoteContext = createContext<QuoteContextValue | undefined>(undefined);

export const QuoteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [preselectedProduct, setPreselectedProduct] = useState('');
  const [preselectedFinish, setPreselectedFinish] = useState<FrameFinish>('obsidian');

  const openQuoteModal = useCallback((product = '', finish: FrameFinish = 'obsidian') => {
    setPreselectedProduct(product);
    setPreselectedFinish(finish);
    setIsOpen(true);
  }, []);

  const closeQuoteModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <QuoteContext.Provider
      value={{
        isOpen,
        preselectedProduct,
        preselectedFinish,
        openQuoteModal,
        closeQuoteModal,
      }}
    >
      {children}
    </QuoteContext.Provider>
  );
};

export const useQuoteModal = () => {
  const ctx = useContext(QuoteContext);
  if (!ctx) {
    throw new Error('useQuoteModal must be used inside QuoteProvider');
  }
  return ctx;
};
