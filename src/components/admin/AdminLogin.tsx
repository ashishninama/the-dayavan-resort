import React, { useState } from 'react';
import { ArrowLeft, ShieldCheck } from '../Icons';
import { BrandLogo } from '../BrandLogo';
import { ADMIN_DEMO_CREDENTIALS } from '../../store/resortStore';

interface AdminLoginProps {
  onLoginSuccess: () => void;
  onBackToSite: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onLoginSuccess, onBackToSite }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      email.trim().toLowerCase() === ADMIN_DEMO_CREDENTIALS.email &&
      password === ADMIN_DEMO_CREDENTIALS.password
    ) {
      setError('');
      onLoginSuccess();
    } else {
      setError('Invalid admin credentials. Please check the demo login details below.');
    }
  };

  return (
    <div className="grid min-h-screen grid-cols-1 bg-ivory lg:grid-cols-12">
      {/* Left Royal Branding Panel */}
      <div className="relative flex flex-col justify-between overflow-hidden bg-forest-deep p-8 text-ivory sm:p-12 lg:col-span-5 lg:p-14">
        <div
          className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full border border-gold/15"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 rounded-full border border-gold/15"
          aria-hidden="true"
        />

        <div>
          <BrandLogo tone="light" />
        </div>

        <div className="relative z-10 my-14 lg:my-0">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-gold-light" aria-hidden="true" />
            <span className="text-[10.5px] font-medium uppercase tracking-[0.28em] text-gold-light">
              Management Portal
            </span>
          </div>
          <h1 className="font-serif text-[clamp(2.2rem,3.6vw,3.3rem)] font-normal leading-[1.1] text-ivory">
            The Dayavan Resort Admin Console
          </h1>
          <p className="mt-5 max-w-md text-sm leading-[1.8] text-ivory/75">
            Manage wedding, event, room, and dining enquiries, curate gallery photography,
            update guest reviews, and keep resort details current in real time.
          </p>
        </div>

        <button
          type="button"
          onClick={onBackToSite}
          className="relative z-10 inline-flex w-fit items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-gold-light transition-colors hover:text-ivory"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Public Website
        </button>
      </div>

      {/* Right Sign-In Form */}
      <div className="flex items-center justify-center p-6 sm:p-12 lg:col-span-7">
        <div className="w-full max-w-md border border-ivory-sand bg-white p-8 shadow-[0_24px_60px_-34px_rgba(35,11,16,0.2)] sm:p-11">
          <div className="flex items-center gap-2.5 text-gold-dark">
            <ShieldCheck className="h-5 w-5" />
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.26em]">
              Staff Sign In
            </span>
          </div>

          <h2 className="mt-3 font-serif text-3xl text-forest">Welcome Back</h2>
          <p className="mt-2 text-xs leading-relaxed text-ink-muted">
            Client-side demo portal — changes save locally in your browser and update the public
            website immediately.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-[10px] font-semibold uppercase tracking-[0.24em] text-ink-muted"
              >
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@dayavanresort.com"
                className="mt-2 w-full border border-ivory-sand bg-ivory/40 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-[10px] font-semibold uppercase tracking-[0.24em] text-ink-muted"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="mt-2 w-full border border-ivory-sand bg-ivory/40 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest focus:outline-none"
              />
            </div>

            {error && (
              <p className="border-l-2 border-red-700 bg-red-50 px-3.5 py-2.5 text-xs text-red-800">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-forest px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-ivory transition-colors hover:bg-forest-soft"
            >
              Sign In to Dashboard
            </button>
          </form>

          {/* Helpful demo credentials block */}
          <div className="mt-7 border-t border-ivory-sand pt-6">
            <div className="flex items-start justify-between gap-4 bg-ivory-warm p-4">
              <div className="text-xs leading-relaxed text-ink-soft">
                <p className="font-semibold uppercase tracking-[0.2em] text-gold-dark text-[9.5px]">
                  Demo Credentials
                </p>
                <p className="mt-1.5">
                  Email: <code className="text-forest">{ADMIN_DEMO_CREDENTIALS.email}</code>
                </p>
                <p>
                  Password: <code className="text-forest">{ADMIN_DEMO_CREDENTIALS.password}</code>
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEmail(ADMIN_DEMO_CREDENTIALS.email);
                  setPassword(ADMIN_DEMO_CREDENTIALS.password);
                  setError('');
                }}
                className="shrink-0 border border-forest px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:bg-forest hover:text-ivory"
              >
                Auto-Fill
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
