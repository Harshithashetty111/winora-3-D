import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Cog, Cpu, CloudRain, Compass, Award, Target, Eye } from 'lucide-react';
import { ProfileWireframeScene } from '../components/3d/ProfileWireframeScene';
import { MagneticButton } from '../components/ui/MagneticButton';
import { SpotlightCard } from '../components/ui/SpotlightCard';
import { useQuoteModal } from '../context/QuoteContext';

interface CountUpProps {
  target: number;
  suffix?: string;
  label: string;
}

const CountUpMetric: React.FC<CountUpProps> = ({ target, suffix = '', label }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let rafId = 0;
    const duration = 1200;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target]);

  return (
    <div
      ref={ref}
      className="rounded-2xl border border-white/10 bg-[#0b1628]/80 p-6 text-center backdrop-blur-md"
    >
      <p className="font-serif text-4xl sm:text-5xl font-semibold text-[#f3d289] tabular-nums">
        {value.toLocaleString()}
        {suffix}
      </p>
      <p className="mt-2 text-xs font-medium uppercase tracking-[0.2em] text-slate-300">{label}</p>
    </div>
  );
};

const MILESTONES = [
  {
    year: 'Foundation',
    title: 'Architectural Fenestration Vision',
    text: 'Founded to replace conventional rattling frames with precision-extruded uPVC and slimline aluminium engineering.',
  },
  {
    year: 'Innovation',
    title: 'European Hardware & Acoustic DGU',
    text: 'Integrated multi-point German locking mechanisms, triple-EPDM compression gaskets, and -42dB double-glazed units.',
  },
  {
    year: 'Monsoon Lab',
    title: '2,800 Pa Cyclonic Weather Testing',
    text: 'Every profile and concealed drainage channel validated for severe Indian monsoon storms, high wind loads, and intense UV.',
  },
  {
    year: 'Today',
    title: '2,500+ Landmark Installations',
    text: 'Trusted by discerning architects, luxury villa owners, and commercial developers across South India.',
  },
];

const CRAFTSMANSHIP_PILLARS = [
  {
    icon: Cog,
    title: 'German/European Hardware',
    description:
      'Concealed friction stays, stainless tandem rollers, and multi-point mushroom cam locks tested for over 50,000 effortless cycles.',
  },
  {
    icon: Cpu,
    title: 'Precision Extrusion',
    description:
      'Tight-tolerance multi-chamber uPVC and thermal-break aluminium profiles offering ultra-slim sightlines and maximum structural rigidity.',
  },
  {
    icon: CloudRain,
    title: 'Monsoon-Tested Sealing',
    description:
      'Triple co-extruded EPDM gaskets and stepped drainage chambers keep interiors 100% dry and acoustically serene during heavy storms.',
  },
];

const GUIDING_VALUES = [
  {
    title: 'Quality',
    description:
      'We are committed to maintaining high standards across materials, manufacturing, finishing, and installation.',
  },
  {
    title: 'Innovation',
    description:
      'We continuously explore better technologies, designs, and solutions to meet the evolving needs of modern architecture.',
  },
  {
    title: 'Precision',
    description:
      'From measurements to manufacturing and installation, we believe every detail matters.',
  },
  {
    title: 'Customer Focus',
    description:
      'We work closely with architects, designers, builders, and homeowners to understand their requirements and deliver solutions tailored to their projects.',
  },
  {
    title: 'Built to Last',
    description:
      'Our goal is to create fenestration solutions that offer reliable performance, durability, security, and enduring visual appeal.',
  },
];

export const AboutPage: React.FC = () => {
  const { openQuoteModal } = useQuoteModal();
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 75%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div className="bg-[#08111f] text-slate-100">
      {/* 1. HERO WITH PARALLAX GRID & 3D WIREFRAME PROFILE */}
      <section className="relative pt-28 pb-20 lg:pt-36 lg:pb-24 overflow-hidden architectural-grid-dark border-b border-white/10">
        {/* Slow-rotating Three.js Aluminium Profile Cross-Section */}
        <div className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-1/2 opacity-55 lg:opacity-80">
          <ProfileWireframeScene className="w-full h-full" />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08111f] via-[#08111f]/85 to-transparent" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e6bd6b]/35 bg-[#e6bd6b]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#f3d289]">
              About WINORA
            </span>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold uppercase tracking-wide text-white leading-[1.1]">
              Opening Spaces.
              <span className="block gold-text-gradient italic font-medium mt-1">
                Creating Possibilities.
              </span>
            </h1>

            <div className="h-[2px] w-24 bg-gradient-to-r from-[#e6bd6b] to-transparent" />

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              At Winora, we believe windows and doors are more than architectural elements—they are
              an essential part of how a space looks, feels, and performs.
            </p>

            <p className="text-base text-slate-400 leading-relaxed">
              We are a fenestration company dedicated to delivering thoughtfully engineered window
              and door solutions that combine contemporary design, lasting performance, and
              functional excellence. From residential spaces to commercial and architectural
              projects, we create solutions that bring together aesthetics, comfort, security, and
              energy efficiency.
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <Link to="/products">
                <MagneticButton variant="gold">
                  <span>Explore Our Products</span>
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>
              </Link>
              <a href="#approach">
                <MagneticButton variant="outline">Our Approach ↓</MagneticButton>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ANIMATED METRICS STRIP */}
      <section className="bg-[#050c17] py-14 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            <CountUpMetric target={15} suffix="+" label="Years Engineering" />
            <CountUpMetric target={2500} suffix="+" label="Architectural Installations" />
            <CountUpMetric target={42} suffix=" dB" label="Acoustic Attenuation" />
            <CountUpMetric target={100} suffix="%" label="Weather-Sealed" />
          </div>
        </div>
      </section>

      {/* 3. OUR APPROACH & FOUR CORE DISCIPLINES (CRISP LIGHT SECTION) */}
      <section
        id="approach"
        className="bg-[#f8fafc] text-[#0f172a] py-20 lg:py-24 architectural-grid-light"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#b88d3e]">
                Our Approach
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0f172a] leading-tight">
                Every space is unique, and we believe its fenestration should be too.
              </h2>
              <div className="h-[2px] w-20 bg-gradient-to-r from-[#e6bd6b] to-transparent" />
              <p className="text-base text-slate-700 leading-relaxed">
                At Winora, we focus on understanding the architectural vision, functional
                requirements, and lifestyle needs of every project.
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                Our solutions are designed with attention to detail, precision, and quality, helping
                create spaces that are brighter, more comfortable, and beautifully connected to the
                outdoors.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {[
                  { title: 'Design', sub: 'Contemporary aesthetics & clean sightlines' },
                  { title: 'Engineering', sub: 'Structural resilience & thermal efficiency' },
                  { title: 'Technology', sub: 'Precision extrusions & multi-point locking' },
                  { title: 'Craftsmanship', sub: 'Meticulous assembly & enduring beauty' },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                  >
                    <Compass className="w-5 h-5 text-[#c89e4b] shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-sm font-semibold text-[#0f172a]">
                        {item.title}
                      </strong>
                      <span className="text-xs text-slate-500">{item.sub}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border-l-4 border-[#e6bd6b] bg-[#08111f] p-6 text-slate-200 shadow-lg">
                <p className="font-serif text-xl italic leading-relaxed text-[#f8e0ab]">
                  “We bring together design, engineering, technology, and craftsmanship to deliver
                  fenestration solutions that stand the test of time.”
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <SpotlightCard variant="light" className="overflow-hidden">
                <div className="relative h-[440px]">
                  <img
                    src="/images/products/sliding-folding.jpg"
                    alt="Modern luxury fenestration connecting indoor and outdoor spaces by Winora"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08111f] via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 rounded-2xl glass-panel-strong p-4 text-white">
                    <span className="block text-[10px] uppercase tracking-[0.22em] text-[#e6bd6b]">
                      Thoughtfully Engineered
                    </span>
                    <span className="mt-1 block font-serif text-xl">
                      Connecting Indoors &amp; Outdoors
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CRAFTSMANSHIP PILLARS (3D-TILT GLASS CARDS) */}
      <section className="bg-[#08111f] py-20 lg:py-24 border-y border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#e6bd6b]">
              Craftsmanship Pillars
            </span>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold uppercase tracking-wide text-white">
              Precision Built Into Every Profile
            </h2>
            <div className="mx-auto mt-4 h-[2px] w-20 bg-gradient-to-r from-transparent via-[#e6bd6b] to-transparent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {CRAFTSMANSHIP_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <SpotlightCard key={pillar.title} className="p-8 h-full">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#e6bd6b]/40 bg-[#e6bd6b]/15 text-[#e6bd6b] mb-6">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-white">{pillar.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {pillar.description}
                  </p>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. SCROLL-TRIGGERED VERTICAL ENGINEERING TIMELINE */}
      <section ref={timelineRef} className="bg-[#0b1628] py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#e6bd6b]">
              Engineering Story &amp; Milestones
            </span>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold uppercase tracking-wide text-white">
              Built Through Precision
            </h2>
          </div>

          <div className="relative pl-8 sm:pl-12 space-y-10">
            {/* Static background rail */}
            <div className="absolute left-3 sm:left-4 top-2 bottom-2 w-[2px] bg-white/10" />
            {/* Animated glowing gold progress line */}
            <motion.div
              style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
              className="absolute left-3 sm:left-4 top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#f3d289] via-[#e6bd6b] to-[#c89e4b] shadow-[0_0_16px_rgba(230,189,107,0.8)]"
            />

            {MILESTONES.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="relative rounded-2xl glass-panel p-6"
              >
                <span className="absolute -left-[27px] sm:-left-[39px] top-7 h-4 w-4 rounded-full border-2 border-[#f3d289] bg-[#08111f] shadow-[0_0_12px_rgba(230,189,107,0.75)]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e6bd6b]">
                  {m.year}
                </span>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-white">{m.title}</h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">{m.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHAT WE STAND FOR + VISION & MISSION */}
      <section className="bg-[#f8fafc] text-[#0f172a] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#b88d3e]">
              Our Guiding Principles
            </span>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold uppercase tracking-wide">
              What We Stand For
            </h2>
            <p className="mt-3 text-base text-slate-600">
              The core standards and commitments embedded into every window, door, and installation
              we deliver.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-20">
            {GUIDING_VALUES.map((val) => (
              <SpotlightCard key={val.title} variant="light" className="p-6">
                <Award className="w-6 h-6 text-[#c89e4b] mb-3" />
                <h3 className="font-serif text-xl font-semibold text-[#0f172a]">{val.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{val.description}</p>
              </SpotlightCard>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            <SpotlightCard className="p-8 sm:p-10">
              <div className="flex items-center gap-3 text-[#e6bd6b] mb-4">
                <Eye className="w-6 h-6" />
                <span className="text-xs font-semibold uppercase tracking-[0.22em]">
                  The Destination
                </span>
              </div>
              <h3 className="font-serif text-3xl font-semibold text-white">Our Vision</h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
                To become a trusted name in fenestration by creating innovative, high-performance
                window and door solutions that elevate the way people experience spaces.
              </p>
            </SpotlightCard>

            <SpotlightCard className="p-8 sm:p-10">
              <div className="flex items-center gap-3 text-[#e6bd6b] mb-4">
                <Target className="w-6 h-6" />
                <span className="text-xs font-semibold uppercase tracking-[0.22em]">
                  Our Daily Commitment
                </span>
              </div>
              <h3 className="font-serif text-3xl font-semibold text-white">Our Mission</h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
                To deliver superior fenestration solutions through quality, innovation, precision,
                and customer-centric service, while contributing to modern, sustainable, and
                inspiring architecture.
              </p>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* 7. MANIFESTO BANNER */}
      <section className="bg-[#08111f] py-20 border-t border-white/10 architectural-grid-dark">
        <div className="mx-auto max-w-4xl px-4 text-center space-y-6">
          <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#e6bd6b]">
            The Winora Philosophy
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold uppercase tracking-wide text-white">
            Winora — Designed for Spaces. Built for Life.
          </h2>
          <blockquote className="font-serif text-2xl italic text-[#f3d289] max-w-2xl mx-auto">
            “We don&apos;t simply manufacture windows and doors. We create connections between
            people, architecture, and the world outside.”
          </blockquote>
          <div className="pt-3 flex flex-wrap justify-center gap-4">
            <MagneticButton onClick={() => openQuoteModal()} variant="gold">
              Get a Free Quote →
            </MagneticButton>
            <Link to="/products">
              <MagneticButton variant="outline">Explore Our Products</MagneticButton>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
