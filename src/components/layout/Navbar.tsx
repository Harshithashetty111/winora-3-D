import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import { MagneticButton } from '../ui/MagneticButton';
import { useQuoteModal } from '../../context/QuoteContext';

const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'Products', path: '/products' },
  { label: 'About Us', path: '/about' },
  { label: 'Projects', path: '/projects' },
  { label: 'Contact', path: '/contact' },
];

export const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  const { openQuoteModal } = useQuoteModal();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#08111f]/85 backdrop-blur-xl border-b border-white/10 shadow-[0_12px_40px_rgba(3,8,18,0.55)] py-3'
          : 'bg-gradient-to-b from-[#08111f]/80 via-[#08111f]/35 to-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          to="/"
          aria-label="WINORA Home"
          className="group flex h-10 sm:h-11 w-[95px] md:w-[125px] items-center focus:outline-none"
        >
          <img
            src="/images/NewLogo.png"
            alt="WINORA - Designed for Spaces. Built for Life."
            className="pointer-events-none relative -top-[7px] md:-top-[9px] w-full h-auto max-w-none object-contain transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </Link>

        {/* Desktop Nav Links */}
        <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.path === '/'
                ? pathname === '/' || pathname === '/index.html'
                : pathname.startsWith(item.path);

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative py-2 text-sm font-medium tracking-wider uppercase transition-colors duration-200 ${
                  isActive
                    ? 'text-[#f3d289]'
                    : 'text-slate-200/85 hover:text-[#f3d289]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="winoraNavUnderline"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#c89e4b] via-[#f3d289] to-[#c89e4b] shadow-[0_0_12px_rgba(230,189,107,0.8)]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Persistent CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <MagneticButton
            onClick={() => openQuoteModal()}
            variant="gold"
            className="!px-5 !py-2.5 text-xs uppercase tracking-wider"
          >
            <span>Get a Free Quote</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </MagneticButton>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="lg:hidden inline-flex items-center justify-center rounded-xl border border-white/15 bg-[#0b1628]/80 p-2.5 text-slate-200 backdrop-blur-md hover:border-[#e6bd6b]/50 hover:text-[#f3d289] transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-white/10 bg-[#08111f]/95 backdrop-blur-2xl"
          >
            <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col gap-3">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.path === '/'
                    ? pathname === '/' || pathname === '/index.html'
                    : pathname.startsWith(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium uppercase tracking-wider transition-colors ${
                      isActive
                        ? 'bg-[#e6bd6b]/15 text-[#f3d289] border border-[#e6bd6b]/30'
                        : 'text-slate-200 hover:bg-white/5 hover:text-[#f3d289]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#e6bd6b] shadow-[0_0_8px_#e6bd6b]" />
                    )}
                  </Link>
                );
              })}

              <div className="pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openQuoteModal();
                  }}
                  className="w-full flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#e6bd6b] to-[#f3d289] px-5 py-3.5 text-sm font-semibold text-[#08111f] shadow-gold"
                >
                  Get a Free Quote <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
