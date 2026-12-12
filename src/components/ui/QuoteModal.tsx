import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Sparkles, Loader2, AlertCircle } from 'lucide-react';
import { useQuoteModal } from '../../context/QuoteContext';
import { FINISH_SWATCHES, WINORA_PRODUCTS } from '../../data/winoraData';
import type { FrameFinish } from '../3d/Winora3DWindow';

export const QuoteModal: React.FC = () => {
  const { isOpen, preselectedProduct, preselectedFinish, closeQuoteModal } = useQuoteModal();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [product, setProduct] = useState('');
  const [finish, setFinish] = useState<FrameFinish>('obsidian');
  const [projectType, setProjectType] = useState<'New Build' | 'Renovation'>('New Build');
  const [details, setDetails] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (isOpen) {
      setProduct(preselectedProduct || WINORA_PRODUCTS[0].enquiryValue);
      setFinish(preselectedFinish || 'obsidian');
      setStatus('idle');
      setErrorMessage('');
    }
  }, [isOpen, preselectedProduct, preselectedFinish]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) closeQuoteModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, closeQuoteModal]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!name.trim() || !email.trim() || !phone.trim() || !product) {
      setStatus('error');
      setErrorMessage('Please fill in your name, email, phone number, and system selection.');
      return;
    }

    const phonePattern = /^[0-9+\-\s()]{10,20}$/;
    if (!phonePattern.test(phone.trim())) {
      setStatus('error');
      setErrorMessage('Please enter a valid 10–20 digit phone number.');
      return;
    }

    setStatus('loading');

    const selectedSwatch = FINISH_SWATCHES.find((s) => s.id === finish);
    const enrichedDetails = `[Project Type: ${projectType}] [Finish: ${selectedSwatch?.name || finish} (${selectedSwatch?.code || ''})]\n${details.trim()}`;

    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          product,
          details: enrichedDetails,
        }),
      });

      if (res.ok) {
        setStatus('success');
        setName('');
        setEmail('');
        setPhone('');
        setDetails('');
      } else {
        setStatus('error');
        setErrorMessage(
          'Unable to submit your enquiry right now. Please verify your details or call +91 7795595926.'
        );
      }
    } catch {
      setStatus('error');
      setErrorMessage(
        'Could not reach the WINORA server. Please ensure the backend service is running or reach us at info@winorabs.com.'
      );
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="quote-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-[#040912]/80 backdrop-blur-md"
          onClick={closeQuoteModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl glass-panel-strong p-6 sm:p-8 shadow-luxury text-slate-100"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeQuoteModal}
              aria-label="Close Quote Configurator"
              className="absolute right-5 top-5 rounded-full border border-white/10 bg-white/5 p-2 text-slate-300 hover:border-[#e6bd6b]/50 hover:text-[#f3d289] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6 pr-8">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e6bd6b]">
                <Sparkles className="w-3.5 h-3.5" /> Architectural Quote Configurator
              </span>
              <h2
                id="quote-modal-title"
                className="mt-1.5 font-serif text-3xl sm:text-4xl font-semibold tracking-wide text-white"
              >
                Configure Your Space
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Select your fenestration system, finish, and project scope for a tailored engineering
                estimate.
              </p>
            </div>

            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-10 text-center space-y-4"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-400">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="font-serif text-3xl text-white">Enquiry Confirmed</h3>
                <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                  Thank you! Your architectural specification request has been transmitted to the
                  WINORA engineering desk. Our facade consultant will contact you shortly.
                </p>
                <div className="pt-3">
                  <button
                    type="button"
                    onClick={closeQuoteModal}
                    className="rounded-full bg-gradient-to-r from-[#e6bd6b] to-[#f3d289] px-7 py-3 text-sm font-semibold text-[#08111f]"
                  >
                    Return to Experience
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {/* Project Type Toggle */}
                <div>
                  <label className="block text-xs uppercase tracking-widest text-slate-400 mb-2">
                    Project Type
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {(['New Build', 'Renovation'] as const).map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setProjectType(type)}
                        className={`rounded-xl py-2.5 px-4 text-xs font-semibold uppercase tracking-wider border transition-all ${
                          projectType === type
                            ? 'border-[#e6bd6b] bg-[#e6bd6b]/15 text-[#f3d289] shadow-[0_0_18px_rgba(230,189,107,0.2)]'
                            : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/25'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* System Selector */}
                <div>
                  <label
                    htmlFor="modal-product"
                    className="block text-xs uppercase tracking-widest text-slate-400 mb-2"
                  >
                    Fenestration System *
                  </label>
                  <select
                    id="modal-product"
                    value={product}
                    onChange={(e) => setProduct(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#08111f] px-4 py-3 text-sm text-slate-100 focus:border-[#e6bd6b] focus:outline-none"
                  >
                    {WINORA_PRODUCTS.map((item) => (
                      <option key={item.id} value={item.enquiryValue}>
                        {item.title}
                      </option>
                    ))}
                    <option value="Other Custom Solutions">Other Custom Solutions</option>
                  </select>
                </div>

                {/* Architectural Finish Swatches */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs uppercase tracking-widest text-slate-400">
                      Profile Finish
                    </label>
                    <span className="text-xs text-[#f3d289] font-medium">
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
                              ? 'border-[#e6bd6b] bg-[#e6bd6b]/12'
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

                {/* Contact Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="modal-name"
                      className="block text-xs uppercase tracking-widest text-slate-400 mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="modal-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Aarav Sharma"
                      className="w-full rounded-xl border border-white/15 bg-[#08111f]/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#e6bd6b] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="modal-phone"
                      className="block text-xs uppercase tracking-widest text-slate-400 mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="modal-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl border border-white/15 bg-[#08111f]/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#e6bd6b] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="modal-email"
                    className="block text-xs uppercase tracking-widest text-slate-400 mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@architecture-studio.com"
                    className="w-full rounded-xl border border-white/15 bg-[#08111f]/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#e6bd6b] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="modal-details"
                    className="block text-xs uppercase tracking-widest text-slate-400 mb-1.5"
                  >
                    Dimensions &amp; Architectural Notes
                  </label>
                  <textarea
                    id="modal-details"
                    rows={3}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Estimated opening sizes (W × H), number of units, site location..."
                    className="w-full rounded-xl border border-white/15 bg-[#08111f]/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#e6bd6b] focus:outline-none resize-none"
                  />
                </div>

                {status === 'error' && errorMessage && (
                  <div className="flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3 text-xs text-rose-200">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#e6bd6b] via-[#f3d289] to-[#e6bd6b] py-3.5 px-6 text-sm font-semibold text-[#08111f] shadow-gold hover:shadow-gold-strong transition-all disabled:opacity-60"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Transmitting Request...
                    </>
                  ) : (
                    'Submit Architectural Quote Request →'
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
