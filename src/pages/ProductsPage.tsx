import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SlidersHorizontal,
  VolumeX,
  Wind,
  Layers,
  Ruler,
  Shield,
  Cog,
  X,
  ArrowRight,
  Check,
} from 'lucide-react';
import { Winora3DWindow, type FrameFinish } from '../components/3d/Winora3DWindow';
import { SpotlightCard } from '../components/ui/SpotlightCard';
import { MagneticButton } from '../components/ui/MagneticButton';
import { MechanicalDiagramSvg } from '../components/ui/MechanicalDiagramSvg';
import { useQuoteModal } from '../context/QuoteContext';
import {
  FINISH_SWATCHES,
  WINORA_PRODUCTS,
  type ProductGroupFilter,
  type ProductSystemId,
  type WinoraProduct,
} from '../data/winoraData';

const GROUP_FILTERS: ProductGroupFilter[] = [
  'all',
  'Windows',
  'Doors',
  'Architectural Hardware',
];

export const ProductsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { openQuoteModal } = useQuoteModal();

  const initialCategory = searchParams.get('category') as ProductSystemId | null;
  const [studioSystem, setStudioSystem] = useState<ProductSystemId>(
    initialCategory && WINORA_PRODUCTS.some((p) => p.id === initialCategory)
      ? initialCategory
      : 'sliding'
  );
  const [studioFinish, setStudioFinish] = useState<FrameFinish>('obsidian');
  const [activeGroup, setActiveGroup] = useState<ProductGroupFilter>('all');
  const [selectedProduct, setSelectedProduct] = useState<WinoraProduct | null>(null);

  useEffect(() => {
    if (initialCategory && WINORA_PRODUCTS.some((p) => p.id === initialCategory)) {
      setStudioSystem(initialCategory);
    }
  }, [initialCategory]);

  const filteredProducts = useMemo(() => {
    if (activeGroup === 'all') return WINORA_PRODUCTS;
    return WINORA_PRODUCTS.filter((p) => p.group.includes(activeGroup));
  }, [activeGroup]);

  const activeStudioProduct = useMemo(
    () => WINORA_PRODUCTS.find((p) => p.id === studioSystem) || WINORA_PRODUCTS[0],
    [studioSystem]
  );

  return (
    <div className="bg-[#08111f] text-slate-100">
      {/* 1. INTERACTIVE 3D PRODUCT STUDIO HEADER */}
      <section className="relative pt-28 pb-16 lg:pt-32 lg:pb-20 architectural-grid-dark overflow-hidden border-b border-white/10">
        <div className="pointer-events-none absolute -top-24 right-0 h-[440px] w-[440px] rounded-full bg-[#e6bd6b]/10 blur-[140px]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#e6bd6b]">
              Crafted For Modern Living
            </span>
            <h1 className="mt-2 font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold uppercase tracking-wide text-white">
              Our Windows &amp; Doors
            </h1>
            <div className="mx-auto mt-4 h-[2px] w-20 bg-gradient-to-r from-transparent via-[#e6bd6b] to-transparent" />
            <p className="mt-4 text-base text-slate-300">
              Explore precision-engineered designs, thermal efficiency, acoustic insulation, and
              bespoke architectural systems built to elevate your space.
            </p>
          </div>

          {/* 3D Studio Container */}
          <div className="rounded-3xl glass-panel-strong p-4 sm:p-6 shadow-luxury">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* Left Studio Controls */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e6bd6b]">
                    <SlidersHorizontal className="w-3.5 h-3.5" /> Interactive 3D Product Studio
                  </span>
                  <h2 className="mt-1.5 font-serif text-3xl text-white">
                    {activeStudioProduct.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    {activeStudioProduct.fullDescription}
                  </p>
                </div>

                {/* 6 Product System Switcher */}
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-slate-400 mb-2.5">
                    Select Architectural System
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2">
                    {WINORA_PRODUCTS.map((item) => {
                      const active = item.id === studioSystem;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setStudioSystem(item.id)}
                          className={`rounded-xl px-3 py-2.5 text-left text-xs font-medium transition-all border ${
                            active
                              ? 'border-[#e6bd6b] bg-[#e6bd6b]/15 text-[#f3d289] shadow-[0_0_16px_rgba(230,189,107,0.2)]'
                              : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
                          }`}
                        >
                          {item.shortTitle}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Frame Finish Swatches */}
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <p className="text-[11px] uppercase tracking-widest text-slate-400">
                      Anodized / Powder Finish
                    </p>
                    <span className="text-xs font-medium text-[#f3d289]">
                      {FINISH_SWATCHES.find((f) => f.id === studioFinish)?.name}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {FINISH_SWATCHES.map((swatch) => {
                      const active = studioFinish === swatch.id;
                      return (
                        <button
                          key={swatch.id}
                          type="button"
                          onClick={() => setStudioFinish(swatch.id)}
                          className={`flex items-center gap-2 rounded-full px-3 py-1.5 border text-xs transition-all ${
                            active
                              ? 'border-[#e6bd6b] bg-[#e6bd6b]/15 text-white'
                              : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/30'
                          }`}
                        >
                          <span
                            className="h-3.5 w-3.5 rounded-full border border-white/40"
                            style={{ backgroundColor: swatch.hex }}
                          />
                          <span>{swatch.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-1 flex flex-wrap gap-3">
                  <MagneticButton
                    onClick={() =>
                      openQuoteModal(activeStudioProduct.enquiryValue, studioFinish)
                    }
                    variant="gold"
                  >
                    Configure Quote for This System →
                  </MagneticButton>
                  <MagneticButton
                    onClick={() => setSelectedProduct(activeStudioProduct)}
                    variant="outline"
                  >
                    Technical Specs
                  </MagneticButton>
                </div>
              </div>

              {/* Right 3D Canvas */}
              <div className="lg:col-span-7">
                <div className="rounded-2xl border border-white/10 bg-[#050c17]/75 overflow-hidden">
                  <Winora3DWindow
                    systemType={studioSystem}
                    finish={studioFinish}
                    showControls={true}
                    className="w-full h-[380px] sm:h-[460px]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FILTERABLE ARCHITECTURAL CATALOG */}
      <section className="bg-[#f8fafc] text-[#0f172a] py-20 lg:py-24 architectural-grid-light">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-10">
            <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#b88d3e]">
              Curated Collection
            </span>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold uppercase tracking-wide text-[#0f172a]">
              Find Your Perfect Architectural Fit
            </h2>
            <div className="mx-auto mt-4 h-[2px] w-20 bg-gradient-to-r from-transparent via-[#e6bd6b] to-transparent" />
            <p className="mt-3 text-base text-slate-600">
              Filter by system type to explore product specifications and design possibilities.
            </p>
          </div>

          {/* Layout-Animated Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter products by category"
            className="flex flex-wrap items-center justify-center gap-2.5 mb-12"
          >
            {GROUP_FILTERS.map((group) => {
              const active = activeGroup === group;
              return (
                <button
                  key={group}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveGroup(group)}
                  className={`relative rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                    active
                      ? 'text-[#08111f]'
                      : 'text-slate-600 bg-white border border-slate-200 hover:border-[#e6bd6b]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="productFilterPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#e6bd6b] to-[#f3d289] shadow-gold"
                    />
                  )}
                  <span className="relative z-10">{group === 'all' ? 'All Systems' : group}</span>
                </button>
              );
            })}
          </div>

          {/* Product Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <SpotlightCard
                    variant="light"
                    onClick={() => setSelectedProduct(product)}
                    className="h-full flex flex-col cursor-pointer"
                  >
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#08111f]/75 via-transparent to-transparent" />
                      <span className="absolute top-3.5 left-3.5 rounded-full bg-[#08111f]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#f3d289] border border-[#e6bd6b]/30">
                        {product.categoryLabel}
                      </span>
                      <div className="absolute bottom-2.5 right-3 rounded-xl bg-[#08111f]/85 px-2.5 py-1.5 border border-[#e6bd6b]/30">
                        <MechanicalDiagramSvg systemId={product.id} />
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <h3 className="font-serif text-2xl font-semibold text-[#0f172a]">
                          {product.title}
                        </h3>
                        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                          {product.fullDescription}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#9a7122]">
                          Inspect Specs &amp; 3D →
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            openQuoteModal(product.enquiryValue, studioFinish);
                          }}
                          className="rounded-full bg-[#08111f] px-3.5 py-1.5 text-[11px] font-semibold text-[#f3d289] hover:bg-[#e6bd6b] hover:text-[#08111f] transition-colors"
                        >
                          Request Enquiry
                        </button>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 3. CONSULTATION CTA */}
      <section className="bg-[#08111f] py-20 border-t border-white/10">
        <div className="mx-auto max-w-4xl px-4 text-center space-y-6">
          <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#e6bd6b]">
            Expert Consultation
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold uppercase tracking-wide text-white">
            Not Sure Which Solution Fits Best?
          </h2>
          <p className="text-base text-slate-300 max-w-2xl mx-auto">
            Schedule a call with our architectural facade consultants for personalized
            recommendations and dimension guidance.
          </p>
          <MagneticButton onClick={() => openQuoteModal('', studioFinish)} variant="gold">
            <span>Talk to Our Specialists</span>
            <ArrowRight className="w-4 h-4" />
          </MagneticButton>
        </div>
      </section>

      {/* 4. GLASSMORPHIC TECHNICAL SPECS DRAWER */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 z-[85] flex justify-end bg-[#040912]/75 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="specs-drawer-title"
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: '0%' }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg h-full overflow-y-auto glass-panel-strong border-l border-[#e6bd6b]/25 p-6 sm:p-8 text-slate-100 shadow-luxury"
            >
              <button
                type="button"
                aria-label="Close technical specifications"
                onClick={() => setSelectedProduct(null)}
                className="absolute right-5 top-5 rounded-full border border-white/15 bg-white/5 p-2 text-slate-300 hover:border-[#e6bd6b] hover:text-[#f3d289]"
              >
                <X className="w-5 h-5" />
              </button>

              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e6bd6b]">
                {selectedProduct.categoryLabel}
              </span>
              <h2
                id="specs-drawer-title"
                className="mt-1 font-serif text-3xl sm:text-4xl text-white pr-8"
              >
                {selectedProduct.title}
              </h2>

              <div className="mt-5 overflow-hidden rounded-2xl border border-white/10 h-48">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-300">
                {selectedProduct.fullDescription}
              </p>

              {/* Spec Matrix */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white/5 border border-white/10 p-3.5">
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-slate-400">
                    <VolumeX className="w-3.5 h-3.5 text-[#e6bd6b]" /> Acoustic Rating
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#f3d289]">
                    {selectedProduct.specs.acousticRating}
                  </p>
                </div>

                <div className="rounded-xl bg-white/5 border border-white/10 p-3.5">
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-slate-400">
                    <Wind className="w-3.5 h-3.5 text-[#e6bd6b]" /> Wind Load Resistance
                  </div>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {selectedProduct.specs.windLoad}
                  </p>
                </div>

                <div className="rounded-xl bg-white/5 border border-white/10 p-3.5">
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-slate-400">
                    <Layers className="w-3.5 h-3.5 text-[#e6bd6b]" /> Glass Thickness
                  </div>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {selectedProduct.specs.glassThickness}
                  </p>
                </div>

                <div className="rounded-xl bg-white/5 border border-white/10 p-3.5">
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-slate-400">
                    <Ruler className="w-3.5 h-3.5 text-[#e6bd6b]" /> Profile Depth
                  </div>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {selectedProduct.specs.profileDepth}
                  </p>
                </div>

                <div className="rounded-xl bg-white/5 border border-white/10 p-3.5">
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-slate-400">
                    <Shield className="w-3.5 h-3.5 text-[#e6bd6b]" /> Sealing System
                  </div>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {selectedProduct.specs.sealingSystem}
                  </p>
                </div>

                <div className="rounded-xl bg-white/5 border border-white/10 p-3.5">
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-slate-400">
                    <Cog className="w-3.5 h-3.5 text-[#e6bd6b]" /> Hardware Origin
                  </div>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {selectedProduct.specs.hardwareOrigin}
                  </p>
                </div>
              </div>

              {/* Engineering Highlights */}
              <div className="mt-6 space-y-2.5">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-[#e6bd6b]">
                  Architectural Highlights
                </h3>
                {selectedProduct.highlights.map((hl) => (
                  <div key={hl} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <Check className="w-4 h-4 text-[#e6bd6b] shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-5 border-t border-white/10 flex flex-col gap-3">
                <MagneticButton
                  onClick={() => {
                    const enquiry = selectedProduct.enquiryValue;
                    setSelectedProduct(null);
                    openQuoteModal(enquiry, studioFinish);
                  }}
                  variant="gold"
                  className="w-full"
                >
                  Configure Quote for This System →
                </MagneticButton>
                <button
                  type="button"
                  onClick={() => {
                    setStudioSystem(selectedProduct.id);
                    setSelectedProduct(null);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full rounded-full border border-white/15 py-3 text-xs font-semibold uppercase tracking-wider text-slate-300 hover:border-[#e6bd6b]/50 hover:text-[#f3d289] transition-colors"
                >
                  Load in 3D Product Studio
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
