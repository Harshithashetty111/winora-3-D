import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sun, VolumeX, Compass, ShieldCheck, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Hero3DFacade } from '../components/3d/Hero3DFacade';
import { MagneticButton } from '../components/ui/MagneticButton';
import { SpotlightCard } from '../components/ui/SpotlightCard';
import { MechanicalDiagramSvg } from '../components/ui/MechanicalDiagramSvg';
import { PhysicsLab } from '../components/ui/PhysicsLab';
import {
  useExperience,
  type HeroAnimationMode,
  type HeroLightingMood,
} from '../context/ExperienceContext';
import { useQuoteModal } from '../context/QuoteContext';
import { TRUSTED_PARTNERS, WINORA_PRODUCTS } from '../data/winoraData';

const HERO_MODES: { id: HeroAnimationMode; label: string }[] = [
  { id: 'slide', label: 'Slide Open' },
  { id: 'bifold', label: 'Bi-Fold' },
  { id: 'casement', label: 'Casement 90°' },
  { id: 'tilt', label: 'Tilt & Turn' },
];

const HERO_MOODS: { id: HeroLightingMood; label: string }[] = [
  { id: 'golden', label: 'Golden Hour' },
  { id: 'midnight', label: 'Midnight' },
  { id: 'daylight', label: 'Daylight' },
];

const VALUE_STRIP = [
  {
    icon: Sun,
    title: 'Energy Efficiency',
    subtitle: 'Thermal-break engineering',
  },
  {
    icon: VolumeX,
    title: 'Noise Reduction',
    subtitle: 'Up to 42dB acoustic seal',
  },
  {
    icon: Compass,
    title: 'Architectural Styles',
    subtitle: 'Ultra-slim sightlines',
  },
  {
    icon: ShieldCheck,
    title: 'Built to Last',
    subtitle: 'Monsoon & UV fortified',
  },
];

const MARQUEE_ITEMS = [
  '42dB Acoustic Seal',
  'German Engineering',
  'Monsoon-Proof',
  'Marine-Grade SS',
  'Architectural Precision',
  'Thermal-Break Profiles',
];

const INSPIRATION_ITEMS = [
  {
    title: 'Modern Residences',
    subtitle: 'Contemporary residential inspiration',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80',
    alt: 'Contemporary luxury residence',
  },
  {
    title: 'Elegant Interiors',
    subtitle: 'Light-filled living sanctuaries',
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80',
    alt: 'Bright apartment interior with expansive windows',
  },
  {
    title: 'Architectural Spaces',
    subtitle: 'Clean lines and bespoke finishes',
    image:
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=80',
    alt: 'Modern architectural design facade',
  },
];

export const HomePage: React.FC = () => {
  const { openQuoteModal } = useQuoteModal();
  const {
    heroMode,
    setHeroMode,
    lightingMood,
    setLightingMood,
    xrayMode,
    toggleXrayMode,
    openStudioModal,
  } = useExperience();

  const [partnerIndex, setPartnerIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPartnerIndex((prev) => (prev + 1) % TRUSTED_PARTNERS.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="bg-[#050a14] text-[#f8f9fc]">
      {/* 1. FULL-VIEWPORT LIVE THREE.JS 3D HERO STAGE */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-[#050a14] pt-20">
        <Hero3DFacade />

        {/* Left Vignette for Editorial Legibility */}
        <div className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-r from-[#050a14]/92 via-[#050a14]/55 to-transparent" />
        <div className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-t from-[#050a14] via-transparent to-[#050a14]/40" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pointer-events-none">
          {/* Left: Kinetic Split-Line Editorial Headline */}
          <div className="lg:col-span-7 pointer-events-auto">
            <div className="overflow-hidden mb-5">
              <motion.div
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-[#0a1326]/75 border border-[#e8bf63]/30 backdrop-blur-md"
              >
                <span className="w-2 h-2 rounded-full bg-[#f6d58e] shadow-[0_0_12px_#f6d58e] animate-pulse" />
                <span className="text-[11px] sm:text-xs font-semibold tracking-[0.26em] uppercase text-[#f6d58e]">
                  DESIGNED FOR BETTER LIVING
                </span>
              </motion.div>
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl lg:text-[4.15rem] font-medium leading-[1.06] tracking-tight mb-6">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: '115%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.9, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                  className="block text-[#f8f9fc]"
                >
                  MODERN WINDOWS
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: '115%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.9, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="block text-[#f8f9fc]"
                >
                  &amp; DOORS
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: '115%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.9, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
                  className="block gold-text-gradient"
                >
                  FOR A BETTER
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: '115%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.9, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
                  className="block gold-text-gradient"
                >
                  TOMORROW
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.56 }}
              className="text-slate-300 text-sm sm:text-base lg:text-lg leading-relaxed font-light max-w-xl mb-9"
            >
              Bring expansive natural light, acoustic tranquility, and timeless elegance to your
              architectural spaces with premium uPVC and aluminium window and door engineering.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.68 }}
              className="flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                onClick={() => openQuoteModal()}
                variant="gold"
                className="rounded-xl px-7 py-4 text-sm sm:text-base"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>

              <Link to="/products">
                <MagneticButton
                  variant="outline"
                  className="rounded-xl px-7 py-4 text-sm sm:text-base"
                >
                  Explore Products
                </MagneticButton>
              </Link>
            </motion.div>
          </div>

          {/* Right: Floating Live 3D Facade Mechanism Controls */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="lg:col-span-5 flex lg:justify-end pointer-events-auto"
          >
            <div className="w-full max-w-xs rounded-2xl bg-[#0a1326]/75 backdrop-blur-xl border border-[#f6d58e]/25 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
              <div className="flex items-center justify-between mb-3.5 pb-2.5 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                  <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#f6d58e]">
                    Live 3D Facade
                  </span>
                </div>
                <span className="text-[10px] font-mono text-slate-300 bg-white/5 px-2 py-0.5 rounded uppercase">
                  {heroMode}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 mb-3.5">
                {HERO_MODES.map((m) => {
                  const active = heroMode === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setHeroMode(m.id)}
                      className={`px-3 py-2.5 rounded-xl text-xs transition-all ${
                        active
                          ? 'font-semibold bg-[#e8bf63] text-[#050a14] shadow-[0_0_16px_rgba(232,191,99,0.4)]'
                          : 'font-medium bg-white/5 text-slate-200 hover:bg-white/10 border border-white/10'
                      }`}
                    >
                      {m.label}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-2.5 pt-2.5 border-t border-white/10">
                <button
                  type="button"
                  onClick={toggleXrayMode}
                  className="w-full px-3 py-2 rounded-xl text-xs font-medium bg-white/5 hover:bg-[#e8bf63]/15 border border-[#f6d58e]/25 text-[#fdf0d1] flex items-center justify-between transition-all"
                >
                  <span>Blueprint X-Ray Wireframe</span>
                  <span className="font-mono text-[10px] text-[#f6d58e]">
                    {xrayMode ? 'ON' : 'OFF'}
                  </span>
                </button>

                <div className="grid grid-cols-3 gap-1.5 bg-[#050a14]/70 p-1 rounded-xl border border-white/10">
                  {HERO_MOODS.map((m) => {
                    const active = lightingMood === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setLightingMood(m.id)}
                        className={`py-1.5 rounded-lg text-[10px] transition-all ${
                          active
                            ? 'font-semibold bg-[#e8bf63] text-[#050a14]'
                            : 'font-medium text-slate-300 hover:text-white'
                        }`}
                      >
                        {m.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. LUXURY FEATURE STRIP & GOLD MARQUEE */}
      <section className="relative z-10 bg-[#0a1326]/95 border-y border-[#f6d58e]/15 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {VALUE_STRIP.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group flex items-center gap-3.5 p-3.5 rounded-2xl bg-white/[0.02] hover:bg-[#e8bf63]/10 border border-white/5 hover:border-[#f6d58e]/35 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#e8bf63]/10 border border-[#e8bf63]/30 flex items-center justify-center text-[#f6d58e] group-hover:shadow-[0_0_20px_rgba(246,213,142,0.4)] transition-all">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white group-hover:text-[#fdf0d1] transition-colors">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-slate-400 hidden sm:block">{item.subtitle}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Rotating Gold Architectural Marquee */}
        <div className="border-t border-[#e8bf63]/20 bg-[#050a14]/90 py-2.5 overflow-hidden">
          <div className="marquee-track text-[11px] font-semibold tracking-[0.28em] uppercase text-[#f6d58e]/90">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-10 pr-10" aria-hidden={dup === 1}>
                {MARQUEE_ITEMS.map((text) => (
                  <React.Fragment key={`${dup}-${text}`}>
                    <span>{text}</span>
                    <span className="text-[#d4a13e]">&bull;</span>
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. OUR COLLECTION ("DESIGNED AROUND YOUR SPACE") - 3x2 3D-TILT CARDS */}
      <section className="py-24 sm:py-28 bg-[#050a14] relative overflow-hidden">
        <div className="pointer-events-none absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-[#d4a13e]/10 blur-[130px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold tracking-[0.34em] uppercase text-[#e8bf63] block mb-3">
              OUR COLLECTION
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#f8f9fc] tracking-tight mb-5">
              DESIGNED AROUND YOUR SPACE
            </h2>
            <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-[#e8bf63] to-transparent mx-auto mb-6" />
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Discover precision-engineered windows and sliding doors crafted for contemporary
              residences and luxury commercial spaces.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8">
            {WINORA_PRODUCTS.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
              >
                <SpotlightCard
                  onClick={() => openStudioModal(product.id)}
                  className="h-full flex flex-col cursor-pointer"
                >
                  <div className="relative h-56 bg-gradient-to-br from-[#101d38] via-[#0a1326] to-[#050a14] p-5 flex items-center justify-center overflow-hidden border-b border-white/10">
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-500"
                    />
                    <span className="absolute top-3.5 right-3.5 z-10 px-3 py-1 rounded-full bg-[#e8bf63]/15 border border-[#f6d58e]/45 text-[10px] font-bold tracking-wider uppercase text-[#fdf0d1] backdrop-blur-md group-hover:bg-[#e8bf63] group-hover:text-[#050a14] transition-all">
                      Launch 3D Studio
                    </span>

                    <div className="relative z-10 scale-125">
                      <MechanicalDiagramSvg systemId={product.id} />
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-[#f8f9fc] mb-2.5 group-hover:text-[#f6d58e] transition-colors uppercase">
                        {product.title}
                      </h3>
                      <p className="text-slate-400 text-sm leading-relaxed mb-6">
                        {product.shortDescription}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-white/10">
                      <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#f6d58e] group-hover:text-white transition-colors">
                        <span>{product.ctaLabel.replace(' →', '')}</span>
                        <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                          →
                        </span>
                      </span>
                      <Link
                        to={`/products?category=${product.id}`}
                        onClick={(e) => e.stopPropagation()}
                        className="text-xs text-slate-400 hover:text-[#f6d58e] transition-colors"
                      >
                        Specs
                      </Link>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. THE WINORA DIFFERENCE — LIVE ACOUSTIC & THERMAL GLASS LAB */}
      <section className="py-24 sm:py-28 bg-[#f8f9fc] text-[#050a14] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <PhysicsLab />
            </div>

            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-semibold tracking-[0.32em] uppercase text-[#9e701c] block">
                THE WINORA DIFFERENCE
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#050a14] leading-[1.1] tracking-tight">
                EVERY DETAIL MAKES A DIFFERENCE
              </h2>
              <div className="w-16 h-[2px] bg-[#d4a13e]" />
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                At WINORA, we believe windows and doors should do more than close a structure. They
                should unite architectural geometry, daylight, soundproofing, and intuitive
                ergonomics.
              </p>
              <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
                Each system is tested against extreme weather conditions, high wind pressures, and
                prolonged UV exposure to maintain flawless operation for decades.
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <MagneticButton onClick={() => openQuoteModal()} variant="gold">
                  <span>Get a Free Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full border border-[#050a14]/20 px-6 py-3.5 text-sm font-semibold text-[#050a14] hover:border-[#9e701c] hover:text-[#9e701c] transition-colors"
                >
                  Learn More About Us →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. OUR TRUSTED PARTNERS */}
      <section className="bg-[#0a1326] text-slate-100 py-20 border-y border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#e8bf63]">
              Collaborative Excellence
            </span>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-medium uppercase tracking-wide text-white">
              Our Trusted Partners
            </h2>
            <div className="mx-auto mt-4 h-[2px] w-20 bg-gradient-to-r from-transparent via-[#e8bf63] to-transparent" />
            <p className="mt-3 text-base text-slate-400">
              Collaborating with industry leaders to deliver quality window and door solutions.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {TRUSTED_PARTNERS.map((partner, idx) => {
              const isActive = idx === partnerIndex;
              return (
                <button
                  key={partner.name}
                  type="button"
                  onClick={() => setPartnerIndex(idx)}
                  className={`flex flex-col items-center justify-center rounded-2xl p-5 bg-white transition-all duration-300 border ${
                    isActive
                      ? 'border-[#f6d58e] shadow-[0_12px_30px_rgba(246,213,142,0.3)] scale-[1.03]'
                      : 'border-white/10 opacity-85 hover:opacity-100'
                  }`}
                >
                  <div className="h-14 w-full flex items-center justify-center mb-3">
                    <img
                      src={partner.image}
                      alt={partner.name}
                      loading="lazy"
                      className="max-h-12 max-w-[110px] object-contain"
                    />
                  </div>
                  <span className="text-xs font-semibold text-[#050a14]">{partner.name}</span>
                  <span className="text-[10px] text-slate-500 mt-0.5">{partner.subtitle}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              aria-label="Previous partner"
              onClick={() =>
                setPartnerIndex(
                  (prev) => (prev - 1 + TRUSTED_PARTNERS.length) % TRUSTED_PARTNERS.length
                )
              }
              className="rounded-full border border-white/15 bg-white/5 p-2 text-slate-200 hover:border-[#f6d58e] hover:text-[#f6d58e] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex gap-1.5">
              {TRUSTED_PARTNERS.map((p, idx) => (
                <button
                  key={p.name}
                  type="button"
                  aria-label={`Select ${p.name}`}
                  onClick={() => setPartnerIndex(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === partnerIndex ? 'w-6 bg-[#f6d58e]' : 'w-2 bg-white/25'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label="Next partner"
              onClick={() => setPartnerIndex((prev) => (prev + 1) % TRUSTED_PARTNERS.length)}
              className="rounded-full border border-white/15 bg-white/5 p-2 text-slate-200 hover:border-[#f6d58e] hover:text-[#f6d58e] transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 6. INSPIRATION GALLERY */}
      <section className="bg-[#050a14] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-14">
            <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#e8bf63]">
              Inspiration Gallery
            </span>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-medium uppercase tracking-wide text-white">
              Ideas for Your Next Space
            </h2>
            <div className="mx-auto mt-4 h-[2px] w-20 bg-gradient-to-r from-transparent via-[#e8bf63] to-transparent" />
            <p className="mt-4 text-base text-slate-400">
              Explore architectural inspiration for private residences, luxury apartments, and
              commercial sanctuaries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {INSPIRATION_ITEMS.map((item) => (
              <Link key={item.title} to="/projects" className="block">
                <SpotlightCard className="h-[360px]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050a14] via-[#050a14]/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="font-serif text-2xl font-semibold text-white">{item.title}</h3>
                    <p className="mt-1 text-sm text-[#f6d58e]">{item.subtitle}</p>
                  </div>
                </SpotlightCard>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CALL TO ACTION BANNER */}
      <section className="relative bg-[#0a1326] py-20 border-t border-white/10 overflow-hidden architectural-grid-dark">
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 text-center space-y-6">
          <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#e8bf63]">
            Let&apos;s Plan Your Space
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-medium uppercase tracking-wide text-white">
            Bring Your Architectural Vision to Life
          </h2>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
            Have a window or door project in mind? Contact our specialist team for a free
            consultation and customized quote.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <MagneticButton onClick={() => openQuoteModal()} variant="gold">
              <span>Enquire About Our Products</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
};
