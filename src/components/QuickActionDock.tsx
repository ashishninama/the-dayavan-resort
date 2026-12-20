import React, { useEffect, useState } from 'react';
import { Phone, Send, WhatsAppIcon } from './Icons';
import type { ResortInfo } from '../data/resortData';

interface QuickActionDockProps {
  resortInfo: ResortInfo;
  onEnquireClick: (type: string) => void;
}

/**
 * Subtle floating quick-action bar keeping Call, WhatsApp, and Event Enquiry 1 tap away.
 */
export const QuickActionDock: React.FC<QuickActionDockProps> = ({
  resortInfo,
  onEnquireClick,
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-5 right-5 z-40 flex items-center border border-gold/40 bg-forest-deep/95 text-ivory shadow-[0_18px_40px_-16px_rgba(12,34,41,0.65)] backdrop-blur-md transition-all duration-400 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <a
        href={`tel:${resortInfo.phoneHref}`}
        aria-label="Call resort"
        className="flex items-center gap-2 px-4 py-3 text-[10.5px] font-medium uppercase tracking-[0.18em] transition-colors hover:bg-forest hover:text-gold-light"
      >
        <Phone className="h-3.5 w-3.5 text-gold-light" />
        <span className="hidden sm:inline">Call</span>
      </a>
      <span className="h-5 w-px bg-ivory/15" aria-hidden="true" />
      <a
        href={`https://wa.me/${resortInfo.whatsappNumber}?text=${encodeURIComponent(
          `Hello ${resortInfo.name}, I would like to enquire about an upcoming event or stay.`
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp enquiry"
        className="flex items-center gap-2 px-4 py-3 text-[10.5px] font-medium uppercase tracking-[0.18em] transition-colors hover:bg-forest hover:text-gold-light"
      >
        <WhatsAppIcon className="h-4 w-4" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
      <span className="h-5 w-px bg-ivory/15" aria-hidden="true" />
      <button
        type="button"
        onClick={() => onEnquireClick('Event Enquiry')}
        className="flex items-center gap-2 bg-gold px-4 py-3 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-forest-deep transition-colors hover:bg-gold-light"
      >
        <Send className="h-3.5 w-3.5" />
        <span>Enquire</span>
      </button>
    </div>
  );
};
