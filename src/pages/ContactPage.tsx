import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageCircle,
  CheckCircle2,
  Loader2,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { AmbientGridParticles } from '../components/3d/AmbientGridParticles';
import { MagneticButton } from '../components/ui/MagneticButton';
import type { FrameFinish } from '../components/3d/Winora3DWindow';
import {
  FINISH_SWATCHES,
  WINORA_CONTACT,
  WINORA_PRODUCTS,
} from '../data/winoraData';

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [product, setProduct] = useState('');
  const [finish, setFinish] = useState<FrameFinish>('obsidian');
  const [dimensions, setDimensions] = useState('');
  const [details, setDetails] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const preselected = searchParams.get('product');
    if (preselected) {
      const match = WINORA_PRODUCTS.find(
        (p) => p.enquiryValue.toLowerCase() === preselected.toLowerCase()
      );
      if (match) setProduct(match.enquiryValue);
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');

    if (!name.trim() || !email.trim() || !phone.trim() || !product) {
      setStatus('error');
      setMessage('Please fill in all required fields.');
      return;
    }

    const phonePattern = /^[0-9+\-\s()]{10,20}$/;
    if (!phonePattern.test(phone.trim())) {
      setStatus('error');
      setMessage('Please enter a valid 10–20 digit phone number.');
      return;
    }

    setStatus('loading');
    const swatch = FINISH_SWATCHES.find((s) => s.id === finish);
    const fullDetails = [
      `Finish: ${swatch?.name || finish} (${swatch?.code || ''})`,
      dimensions.trim() ? `Estimated Dimensions: ${dimensions.trim()}` : '',
      details.trim(),
    ]
      .filter(Boolean)
      .join('\n');

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          product,
          details: fullDetails,
        }),
      });

      if (response.ok) {
        setStatus('success');
        setMessage(
          'Thank you! Your enquiry has been submitted successfully. Our engineering team will contact you shortly.'
        );
        setName('');
        setEmail('');
        setPhone('');
        setDimensions('');
        setDetails('');
      } else {
        setStatus('error');
        setMessage('Unable to submit your enquiry at this moment. Please check your details and try again.');
      }
    } catch {
      setStatus('error');
      setMessage(
        'Could not reach the server. Please ensure the backend is running or contact us directly at info@winorabs.com.'
      );
    }
  };

  return (
    <div className="relative bg-[#08111f] text-slate-100 overflow-hidden">
      {/* Subtle Three.js Ambient Grid / Particle Backdrop */}
      <div className="pointer-events-none fixed inset-0 opacity-35">
        <AmbientGridParticles className="w-full h-full" />
      </div>

      {/* 1. CONTACT HERO */}
      <section className="relative z-10 pt-28 pb-12 lg:pt-36 lg:pb-16 text-center">
        <div className="mx-auto max-w-3xl px-4 space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#e6bd6b]/35 bg-[#e6bd6b]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#f3d289]">
            We Are Here To Help
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold uppercase tracking-wide text-white">
            Let&apos;s Talk About Your Project
          </h1>
          <div className="mx-auto h-[2px] w-20 bg-gradient-to-r from-transparent via-[#e6bd6b] to-transparent" />
          <p className="text-base text-slate-300">
            Tell us what you have in mind, and let&apos;s explore architectural window and door
            possibilities together.
          </p>
        </div>
      </section>

      {/* 2. SPLIT-SCREEN LUXURY LAYOUT */}
      <section className="relative z-10 pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT: Interactive Smart Quote Configurator */}
            <div className="lg:col-span-7 rounded-3xl glass-panel-strong p-6 sm:p-10 shadow-luxury">
              <div className="mb-6">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e6bd6b]">
                  <Sparkles className="w-3.5 h-3.5" /> Smart Quote Configurator
                </span>
                <h2 className="mt-1 font-serif text-3xl sm:text-4xl text-white">
                  Request an Enquiry
                </h2>
                <p className="mt-1.5 text-sm text-slate-400">
                  Fill in your project requirements below to receive a customized quote and product
                  catalog.
                </p>
              </div>

              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-8 text-center space-y-4"
                >
                  <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                  <h3 className="font-serif text-3xl text-white">Enquiry Received</h3>
                  <p className="text-sm text-slate-200 max-w-md mx-auto">{message}</p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="rounded-full border border-[#e6bd6b]/40 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#f3d289] hover:bg-[#e6bd6b]/15"
                  >
                    Submit Another Enquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {/* System Selector */}
                  <div>
                    <label
                      htmlFor="contact-product"
                      className="block text-xs uppercase tracking-widest text-slate-400 mb-2"
                    >
                      Product Interested In <span className="text-[#e6bd6b]">*</span>
                    </label>
                    <select
                      id="contact-product"
                      value={product}
                      onChange={(e) => setProduct(e.target.value)}
                      required
                      className="w-full rounded-xl border border-white/15 bg-[#08111f] px-4 py-3 text-sm text-slate-100 focus:border-[#e6bd6b] focus:outline-none"
                    >
                      <option value="">-- Please Select a Product --</option>
                      {WINORA_PRODUCTS.map((p) => (
                        <option key={p.id} value={p.enquiryValue}>
                          {p.enquiryValue}
                        </option>
                      ))}
                      <option value="Other Custom Solutions">Other Custom Solutions</option>
                    </select>
                  </div>

                  {/* Live Visual Finish Swatches */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs uppercase tracking-widest text-slate-400">
                        Select Finish Swatch
                      </label>
                      <span className="text-xs font-medium text-[#f3d289]">
                        {FINISH_SWATCHES.find((s) => s.id === finish)?.name}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {FINISH_SWATCHES.map((swatch) => {
                        const active = finish === swatch.id;
                        return (
                          <button
                            key={swatch.id}
                            type="button"
                            onClick={() => setFinish(swatch.id)}
                            className={`flex items-center gap-2.5 rounded-xl p-2.5 border text-left transition-all ${
                              active
                                ? 'border-[#e6bd6b] bg-[#e6bd6b]/15 shadow-[0_0_16px_rgba(230,189,107,0.2)]'
                                : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                            }`}
                          >
                            <span
                              className="h-5 w-5 rounded-full shrink-0 border border-white/30"
                              style={{ backgroundColor: swatch.hex }}
                            />
                            <div className="min-w-0">
                              <p className="text-[11px] font-medium text-slate-100 truncate">
                                {swatch.name}
                              </p>
                              <p className="text-[10px] text-slate-400">{swatch.code}</p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Contact Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs uppercase tracking-widest text-slate-400 mb-1.5"
                      >
                        Full Name <span className="text-[#e6bd6b]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. John Doe"
                        className="w-full rounded-xl border border-white/15 bg-[#08111f]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#e6bd6b] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs uppercase tracking-widest text-slate-400 mb-1.5"
                      >
                        Phone Number <span className="text-[#e6bd6b]">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. +91 98765 43210"
                        className="w-full rounded-xl border border-white/15 bg-[#08111f]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#e6bd6b] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs uppercase tracking-widest text-slate-400 mb-1.5"
                      >
                        Email Address <span className="text-[#e6bd6b]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. john@example.com"
                        className="w-full rounded-xl border border-white/15 bg-[#08111f]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#e6bd6b] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-dimensions"
                        className="block text-xs uppercase tracking-widest text-slate-400 mb-1.5"
                      >
                        Estimated Dimensions (Optional)
                      </label>
                      <input
                        id="contact-dimensions"
                        type="text"
                        value={dimensions}
                        onChange={(e) => setDimensions(e.target.value)}
                        placeholder="e.g. 12ft × 8ft, 6 openings"
                        className="w-full rounded-xl border border-white/15 bg-[#08111f]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#e6bd6b] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-details"
                      className="block text-xs uppercase tracking-widest text-slate-400 mb-1.5"
                    >
                      Project Details &amp; Requirements
                    </label>
                    <textarea
                      id="contact-details"
                      rows={4}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Describe your space, estimated number of openings, timeline, or any specific requirements..."
                      className="w-full rounded-xl border border-white/15 bg-[#08111f]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#e6bd6b] focus:outline-none resize-none"
                    />
                  </div>

                  {status === 'error' && message && (
                    <div
                      role="status"
                      aria-live="polite"
                      className="flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3.5 text-xs text-rose-200"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                      <span>{message}</span>
                    </div>
                  )}

                  <MagneticButton
                    type="submit"
                    disabled={status === 'loading'}
                    variant="gold"
                    className="w-full"
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" /> Sending Enquiry...
                      </>
                    ) : (
                      'Submit Enquiry →'
                    )}
                  </MagneticButton>
                </form>
              )}
            </div>

            {/* RIGHT: Dark-Navy Architectural Showroom Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl glass-panel-strong p-6 sm:p-8 shadow-luxury space-y-6">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e6bd6b]">
                    Get in Touch
                  </span>
                  <h2 className="mt-1 font-serif text-3xl text-white">
                    Design Studio &amp; Showroom
                  </h2>
                  <p className="mt-2 text-sm text-slate-400">
                    Have questions about our windows, doors, or custom sliding systems? Submit your
                    enquiry and our design engineering team will follow up promptly.
                  </p>
                </div>

                {/* Stylized Architectural Map Card with Glowing Location Pin */}
                <div className="relative h-44 rounded-2xl border border-[#e6bd6b]/25 bg-[#050c17] architectural-grid-dark overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(230,189,107,0.18),transparent_65%)]" />
                  <div className="relative flex flex-col items-center">
                    <span className="relative flex h-12 w-12 items-center justify-center">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e6bd6b]/40" />
                      <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#e6bd6b] text-[#08111f] shadow-gold-strong">
                        <MapPin className="w-5 h-5" />
                      </span>
                    </span>
                    <span className="mt-2 rounded-full bg-[#08111f]/90 border border-[#e6bd6b]/35 px-3 py-1 text-[11px] font-semibold text-[#f3d289]">
                      Nagasandra, Bangalore — 560073
                    </span>
                  </div>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#e6bd6b] shrink-0 mt-1" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Design Studio &amp; Office
                      </p>
                      <p className="mt-0.5 text-slate-200 leading-relaxed">
                        {WINORA_CONTACT.company}
                        <br />
                        No. 456 D, Vinayaka Nagar, 1st Main Road, 9th Mile, Nagasandra, Bangalore
                        North Taluk, Bangalore — 560073
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#e6bd6b] shrink-0 mt-1" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Working Hours
                      </p>
                      <p className="mt-0.5 text-slate-200">{WINORA_CONTACT.hours}</p>
                    </div>
                  </div>
                </div>

                {/* Quick-Actions */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 border-t border-white/10">
                  <a
                    href={WINORA_CONTACT.phoneHref}
                    className="flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 py-3 px-3 text-xs font-semibold text-slate-100 hover:border-[#e6bd6b] hover:text-[#f3d289] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#e6bd6b]" /> Call
                  </a>
                  <a
                    href={`mailto:${WINORA_CONTACT.email}`}
                    className="flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 py-3 px-3 text-xs font-semibold text-slate-100 hover:border-[#e6bd6b] hover:text-[#f3d289] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#e6bd6b]" /> Email
                  </a>
                  <a
                    href={WINORA_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 py-3 px-3 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" /> WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
