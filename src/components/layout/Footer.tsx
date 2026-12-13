import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { WINORA_CONTACT, WINORA_PRODUCTS } from '../../data/winoraData';
import { useQuoteModal } from '../../context/QuoteContext';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  const { openQuoteModal } = useQuoteModal();

  return (
    <footer
      role="contentinfo"
      className="relative border-t border-white/10 bg-[#050c17] text-slate-300 overflow-hidden"
    >
      {/* Subtle Top Gold Hairline */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#e6bd6b]/45 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              to="/"
              aria-label="WINORA Home"
              className="group relative flex h-12 sm:h-14 w-[95px] md:w-[125px] items-center overflow-hidden focus:outline-none"
            >
              <img
                src="/images/NewLogo.png"
                alt="WINORA - Designed for Spaces. Built for Life."
                className="pointer-events-none w-full h-auto max-w-none -translate-y-[5%] object-contain transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              Thoughtfully engineered uPVC and aluminium window and door systems, bringing timeless
              luxury, comfort, and natural light to modern living spaces.
            </p>
            <button
              type="button"
              onClick={() => openQuoteModal()}
              className="inline-flex items-center gap-2 rounded-full border border-[#e6bd6b]/40 bg-[#e6bd6b]/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#f3d289] hover:bg-[#e6bd6b] hover:text-[#08111f] transition-all"
            >
              Configure Free Quote <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-serif text-lg uppercase tracking-wider text-[#f3d289]">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-[#f3d289] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-[#f3d289] transition-colors">
                  Our Products
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#f3d289] transition-colors">
                  About WINORA
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-[#f3d289] transition-colors">
                  Project Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#f3d289] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-lg uppercase tracking-wider text-[#f3d289]">
              Products
            </h3>
            <ul className="space-y-2.5 text-sm">
              {WINORA_PRODUCTS.map((product) => (
                <li key={product.id}>
                  <Link
                    to={`/products?category=${product.id}`}
                    className="hover:text-[#f3d289] transition-colors"
                  >
                    {product.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect With Us */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-lg uppercase tracking-wider text-[#f3d289]">
              Connect With Us
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#e6bd6b] shrink-0 mt-0.5" />
                <a
                  href={`mailto:${WINORA_CONTACT.email}`}
                  className="hover:text-[#f3d289] transition-colors"
                >
                  {WINORA_CONTACT.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#e6bd6b] shrink-0 mt-0.5" />
                <a
                  href={WINORA_CONTACT.phoneHref}
                  className="hover:text-[#f3d289] transition-colors"
                >
                  {WINORA_CONTACT.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#e6bd6b] shrink-0 mt-0.5" />
                <span className="leading-relaxed text-xs">{WINORA_CONTACT.address}</span>
              </li>
              <li className="pt-1">
                <a
                  href={WINORA_CONTACT.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-200 hover:border-[#e6bd6b]/50 hover:text-[#f3d289] transition-all"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#e6bd6b]" />
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {year} WINORA Windows &amp; Doors. All rights reserved.</p>
          <p className="tracking-widest uppercase text-[11px] text-slate-500">
            Designed for Spaces. Built for Life.
          </p>
        </div>
      </div>
    </footer>
  );
};
