import React from 'react';
import { ExternalLink, MapPin, Phone, WhatsAppIcon } from './Icons';
import { BrandLogo } from './BrandLogo';
import { NAV_ITEMS, type ResortInfo } from '../data/resortData';

interface FooterProps {
  resortInfo: ResortInfo;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ resortInfo, onOpenAdmin }) => {
  const RESORT_INFO = resortInfo;
  return (
    <footer className="bg-forest-deep text-ivory">
      <div className="mx-auto max-w-[1380px] px-5 pb-12 pt-20 sm:px-8 xl:px-12">
        <div className="grid grid-cols-1 gap-12 border-b border-ivory/15 pb-14 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-5">
            <BrandLogo tone="light" />
            <p className="mt-6 max-w-sm text-sm leading-[1.85] text-ivory/70">
              A welcoming destination in Ahmedabad for weddings, receptions, family gatherings,
              outdoor celebrations, and pure vegetarian multi-cuisine dining.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-5 text-[11px] uppercase tracking-[0.2em] text-gold-light">
              <a
                href={RESORT_INFO.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-ivory"
              >
                Google Reviews ({RESORT_INFO.rating}/5)
                <ExternalLink className="h-3 w-3 stroke-[1.5]" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-gold-light">
              Explore
            </p>
            <ul className="mt-5 space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-ivory/75 transition-colors hover:text-gold-light"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-gold-light">
              Contact &amp; Location
            </p>
            <div className="mt-5 space-y-4 text-sm text-ivory/75">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 stroke-[1.5] text-gold-light" />
                <p className="leading-relaxed">{RESORT_INFO.address}</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 stroke-[1.5] text-gold-light" />
                <a
                  href={`tel:${RESORT_INFO.phoneHref}`}
                  className="transition-colors hover:text-ivory"
                >
                  {RESORT_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-5 pt-2">
                <a
                  href={`https://wa.me/${RESORT_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-gold-light transition-colors hover:text-ivory"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp
                </a>
                <a
                  href={RESORT_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-gold-light transition-colors hover:text-ivory"
                >
                  Google Maps
                  <ExternalLink className="h-3 w-3 stroke-[1.5]" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-xs text-ivory/55 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} {RESORT_INFO.name}, Ahmedabad. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <span>Check-in: {RESORT_INFO.checkIn} · Pure Vegetarian Dining</span>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="border border-ivory/25 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-gold-light transition-colors hover:border-gold-light hover:text-ivory"
            >
              Admin Portal
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
