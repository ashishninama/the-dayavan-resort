import React, { useEffect, useState } from 'react';
import { Menu, Phone, X } from './Icons';
import { BrandLogo } from './BrandLogo';
import { NAV_ITEMS, RESORT_INFO } from '../data/resortData';

interface NavbarProps {
  onEnquireClick: (type: string) => void;
  onOpenAdmin: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onEnquireClick, onOpenAdmin }) => {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeHref, setActiveHref] = useState('#home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);

      // Track active nav section
      const offsets = NAV_ITEMS.map((item) => {
        const el = document.querySelector(item.href) as HTMLElement | null;
        return { href: item.href, top: el ? el.offsetTop - 160 : Infinity };
      });
      for (let i = offsets.length - 1; i >= 0; i--) {
        if (y >= offsets[i].top) {
          setActiveHref(offsets[i].href);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-ivory-sand bg-white/95 backdrop-blur-md shadow-[0_10px_32px_-24px_rgba(12,34,41,0.3)]'
            : 'border-b border-ivory-sand/80 bg-ivory'
        }`}
      >
        {/* Ultra-thin scroll reading progress hairline */}
        <div className="h-[2px] w-full bg-ivory-warm">
          <div
            className="h-full bg-gold transition-[width] duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-5 py-3.5 sm:px-8 xl:px-12">
          <BrandLogo tone="dark" compact={scrolled} />

          {/* Single-line navigation with active brass indicator */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative whitespace-nowrap py-1 text-[11px] font-medium uppercase tracking-[0.17em] transition-colors duration-200 ${
                    isActive ? 'text-forest' : 'text-ink-soft hover:text-forest'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-1 h-[1.5px] bg-gold" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Compact Right Actions */}
          <div className="hidden shrink-0 items-center gap-3 lg:flex">
            <a
              href={`tel:${RESORT_INFO.phoneHref}`}
              aria-label={`Call ${RESORT_INFO.phoneDisplay}`}
              className="hidden whitespace-nowrap items-center gap-1.5 text-[11px] font-medium tracking-[0.1em] text-forest transition-colors hover:text-gold-dark 2xl:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 text-gold-dark" />
              {RESORT_INFO.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="whitespace-nowrap border border-ivory-sand px-4 py-2.5 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-forest transition-colors duration-300 hover:border-forest hover:bg-ivory-warm"
            >
              Admin
            </button>
            <button
              type="button"
              onClick={() => onEnquireClick('Event Enquiry')}
              className="whitespace-nowrap bg-forest px-5 py-2.5 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-ivory transition-colors duration-300 hover:bg-gold hover:text-forest-deep"
            >
              Enquire
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="p-2 text-forest lg:hidden"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Full-Height Drawer */}
      <div
        className={`fixed inset-0 z-40 transition-opacity duration-300 lg:hidden ${
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!menuOpen}
      >
        <div
          className="absolute inset-0 bg-forest-deep/55 backdrop-blur-[2px]"
          onClick={() => setMenuOpen(false)}
        />
        <nav
          aria-label="Mobile navigation"
          className={`absolute right-0 top-0 flex h-full w-full max-w-sm flex-col justify-between bg-white px-8 pb-10 pt-24 text-ink shadow-2xl transition-transform duration-500 ease-luxury ${
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex flex-col border-t border-ivory-sand pt-4">
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-baseline justify-between border-b border-ivory-sand py-3.5 font-serif text-2xl text-forest transition-colors hover:text-gold-dark"
              >
                <span>{item.label}</span>
                <span className="font-sans text-[10px] tracking-[0.25em] text-gold-dark">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </div>

          <div className="space-y-3">
            <a
              href={`tel:${RESORT_INFO.phoneHref}`}
              className="flex items-center gap-2.5 text-sm font-medium tracking-[0.06em] text-forest"
            >
              <Phone className="h-4 w-4 text-gold-dark" />
              {RESORT_INFO.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenAdmin();
              }}
              className="w-full border border-forest px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-forest transition-colors hover:bg-ivory-warm"
            >
              Admin Portal
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onEnquireClick('Event Enquiry');
              }}
              className="w-full bg-forest px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-ivory transition-colors hover:bg-gold hover:text-forest-deep"
            >
              Plan Your Event
            </button>
          </div>
        </nav>
      </div>
    </>
  );
};
