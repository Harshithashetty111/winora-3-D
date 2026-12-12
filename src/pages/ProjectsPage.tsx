import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Layers, VolumeX, X, ArrowUpRight, Sparkles } from 'lucide-react';
import { SpotlightCard } from '../components/ui/SpotlightCard';
import { MagneticButton } from '../components/ui/MagneticButton';
import { DaylightComparisonSlider } from '../components/ui/DaylightComparisonSlider';
import { useQuoteModal } from '../context/QuoteContext';
import {
  WINORA_PROJECTS,
  type ProjectFilter,
  type WinoraProject,
} from '../data/winoraData';

const PROJECT_FILTERS: ProjectFilter[] = [
  'All',
  'Luxury Residences',
  'Commercial Spaces',
  'Villas & Penthouses',
];

export const ProjectsPage: React.FC = () => {
  const { openQuoteModal } = useQuoteModal();
  const [filter, setFilter] = useState<ProjectFilter>('All');
  const [activeProject, setActiveProject] = useState<WinoraProject | null>(null);

  const filteredProjects = useMemo(() => {
    if (filter === 'All') return WINORA_PROJECTS;
    return WINORA_PROJECTS.filter((p) => p.filterGroup === filter);
  }, [filter]);

  return (
    <div className="bg-[#08111f] text-slate-100">
      {/* 1. HERO BANNER */}
      <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-20 architectural-grid-dark border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e6bd6b]/35 bg-[#e6bd6b]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#f3d289]">
              Architectural Excellence
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold uppercase tracking-wide text-white">
              Spaces That Inspire
            </h1>
            <div className="h-[2px] w-20 bg-gradient-to-r from-[#e6bd6b] to-transparent" />
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              A curated showcase of residential estates, contemporary penthouses, and commercial
              developments enhanced with WINORA window and door engineering.
            </p>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE PORTFOLIO GRID */}
      <section className="bg-[#f8fafc] text-[#0f172a] py-20 lg:py-24 architectural-grid-light">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#b88d3e]">
              Our Portfolio
            </span>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold uppercase tracking-wide">
              Featured Installations
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Discover how modern glazing, slim aluminium profiles, and high-performance uPVC frame
              light and views.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-12">
            {PROJECT_FILTERS.map((item) => {
              const active = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={`relative rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                    active
                      ? 'text-[#08111f]'
                      : 'text-slate-600 bg-white border border-slate-200 hover:border-[#e6bd6b]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#e6bd6b] to-[#f3d289] shadow-gold"
                    />
                  )}
                  <span className="relative z-10">{item}</span>
                </button>
              );
            })}
          </div>

          {/* Gallery Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <SpotlightCard
                    variant="light"
                    onClick={() => setActiveProject(project)}
                    className="h-full flex flex-col cursor-pointer"
                  >
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#08111f]/85 via-transparent to-transparent" />
                      <span className="absolute top-3.5 left-3.5 rounded-full bg-[#08111f]/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#f3d289] border border-[#e6bd6b]/30">
                        {project.categoryLabel}
                      </span>
                      <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between text-xs text-slate-200">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#e6bd6b]" />
                          {project.location}
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#f3d289]">
                          Case Study <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-serif text-2xl font-semibold text-[#0f172a]">
                          {project.title}
                        </h3>
                        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap gap-2">
                        <span className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-700">
                          {project.systemUsed}
                        </span>
                        <span className="rounded-md bg-[#e6bd6b]/15 px-2.5 py-1 text-[11px] font-semibold text-[#8c6419]">
                          {project.glazingType}
                        </span>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 3. BEFORE / AFTER DAYLIGHT & ACOUSTIC COMPARISON */}
      <section className="bg-[#0b1628] py-20 lg:py-24 border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#e6bd6b]">
              Sightline &amp; Daylight Engineering
            </span>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold uppercase tracking-wide text-white">
              Before &amp; After Transformation
            </h2>
            <p className="mt-3 text-base text-slate-300">
              See how WINORA slimline profiles expand visible glass area and flood living spaces
              with natural daylight.
            </p>
          </div>

          <DaylightComparisonSlider />
        </div>
      </section>

      {/* 4. CTA BANNER */}
      <section className="bg-[#08111f] py-20 border-t border-white/10">
        <div className="mx-auto max-w-4xl px-4 text-center space-y-6">
          <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#e6bd6b]">
            Have A Project In Mind?
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold uppercase tracking-wide text-white">
            Let&apos;s Bring Your Vision To Life
          </h2>
          <p className="text-base text-slate-300 max-w-2xl mx-auto">
            Discuss your blueprints and architectural requirements with our technical specialists
            for expert specification advice.
          </p>
          <MagneticButton onClick={() => openQuoteModal()} variant="gold">
            Discuss Your Project →
          </MagneticButton>
        </div>
      </section>

      {/* 5. CASE STUDY LIGHTBOX MODAL */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-[#040912]/85 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-3xl glass-panel-strong shadow-luxury text-slate-100"
            >
              <button
                type="button"
                aria-label="Close case study"
                onClick={() => setActiveProject(null)}
                className="absolute right-4 top-4 z-20 rounded-full bg-[#08111f]/80 border border-white/20 p-2 text-slate-200 hover:border-[#e6bd6b] hover:text-[#f3d289]"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative h-64 sm:h-80 overflow-hidden">
                <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08111f] via-[#08111f]/25 to-transparent" />
                <div className="absolute bottom-5 left-6 right-6">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e6bd6b]">
                    <Sparkles className="w-3.5 h-3.5" /> {activeProject.categoryLabel}
                  </span>
                  <h2 id="case-study-title" className="mt-1 font-serif text-3xl sm:text-4xl text-white">
                    {activeProject.title}
                  </h2>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="rounded-xl bg-white/5 border border-white/10 p-3.5">
                    <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-slate-400">
                      <MapPin className="w-3.5 h-3.5 text-[#e6bd6b]" /> Location
                    </div>
                    <p className="mt-1 text-sm font-semibold text-white">
                      {activeProject.location}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white/5 border border-white/10 p-3.5">
                    <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-slate-400">
                      <Layers className="w-3.5 h-3.5 text-[#e6bd6b]" /> Glazing Spec
                    </div>
                    <p className="mt-1 text-sm font-semibold text-[#f3d289]">
                      {activeProject.glazingType}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white/5 border border-white/10 p-3.5">
                    <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-slate-400">
                      <VolumeX className="w-3.5 h-3.5 text-[#e6bd6b]" /> Acoustic Rating
                    </div>
                    <p className="mt-1 text-sm font-semibold text-white">
                      {activeProject.acousticPerf}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-[#e6bd6b]">
                    System &amp; Architectural Notes
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    <strong className="text-white">System Installed:</strong>{' '}
                    {activeProject.systemUsed}
                  </p>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {activeProject.architectureNotes}
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <MagneticButton
                    onClick={() => {
                      const title = activeProject.title;
                      setActiveProject(null);
                      openQuoteModal(`Project Enquiry: ${title}`);
                    }}
                    variant="gold"
                  >
                    Specify Similar System →
                  </MagneticButton>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
