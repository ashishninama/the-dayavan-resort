import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  Send,
  WhatsAppIcon,
} from './Icons';
import { ENQUIRY_TYPES, type ResortInfo } from '../data/resortData';
import { useReveal } from '../hooks/useReveal';

interface ContactSectionProps {
  selectedEnquiryType: string;
  onSelectEnquiryType: (type: string) => void;
  resortInfo: ResortInfo;
  onSubmitEnquiry: (payload: {
    fullName: string;
    phone: string;
    email: string;
    eventType: string;
    expectedDate: string;
    guests: string;
    message: string;
  }) => void;
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  eventType: string;
  expectedDate: string;
  guests: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  guests?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedEnquiryType,
  onSelectEnquiryType,
  resortInfo,
  onSubmitEnquiry,
}) => {
  const RESORT_INFO = resortInfo;
  const { ref, isVisible } = useReveal();
  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    eventType: selectedEnquiryType || 'Wedding Enquiry',
    expectedDate: '',
    guests: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedEnquiryType) {
      setForm((prev) => ({ ...prev, eventType: selectedEnquiryType }));
      setSubmitted(false);
    }
  }, [selectedEnquiryType]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.guests.trim() && (Number(form.guests) < 1 || Number.isNaN(Number(form.guests)))) {
      next.guests = 'Please enter a valid guest count.';
    }
    return next;
  };

  const buildWhatsAppMessage = (data: FormState) => {
    const lines = [
      `Hello ${RESORT_INFO.name}, I would like to submit an enquiry.`,
      `Enquiry Type: ${data.eventType}`,
      data.fullName ? `Name: ${data.fullName}` : '',
      data.phone ? `Phone: ${data.phone}` : '',
      data.email ? `Email: ${data.email}` : '',
      data.expectedDate ? `Expected Date: ${data.expectedDate}` : '',
      data.guests ? `Number of Guests: ${data.guests}` : '',
      data.message ? `Message: ${data.message}` : '',
    ].filter(Boolean);
    return `https://wa.me/${RESORT_INFO.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    onSubmitEnquiry({ ...form });
    setSubmitted(true);
  };

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (key in errors) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-ivory-sand bg-ivory py-20 sm:py-24 lg:py-32"
    >
      <div
        ref={ref}
        className={`reveal mx-auto max-w-[1380px] px-5 sm:px-8 xl:px-12 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        {/* Header */}
        <div className="max-w-2xl">
          <div className="flex items-center gap-4">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-gold-dark">
              Location &amp; Contact
            </span>
          </div>
          <h2 className="mt-5 font-serif text-[clamp(2.2rem,3.6vw,3.35rem)] font-normal leading-[1.1] text-forest">
            We Would Love to Welcome You
          </h2>
          <p className="mt-4 text-[15px] leading-[1.8] text-ink-soft">
            Reach out directly for wedding, event, room, or dining enquiries. Our team will
            assist you with availability, space suitability, and visit scheduling.
          </p>
        </div>

        {/* Main Asymmetric Layout */}
        <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Details + Actions + Map */}
          <div className="space-y-8 lg:col-span-5">
            <div className="divide-y divide-ivory-sand border-y border-ivory-sand">
              <div className="flex items-start gap-4 py-5">
                <MapPin className="mt-1 h-5 w-5 shrink-0 stroke-[1.4] text-gold-dark" />
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-ink-muted">
                    Address
                  </p>
                  <p className="mt-1.5 font-serif text-xl text-forest">{RESORT_INFO.name}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                    {RESORT_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <Phone className="mt-1 h-5 w-5 shrink-0 stroke-[1.4] text-gold-dark" />
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-ink-muted">
                    Direct Telephone
                  </p>
                  <a
                    href={`tel:${RESORT_INFO.phoneHref}`}
                    className="mt-1.5 block font-sans text-xl font-semibold tabular-nums text-forest transition-colors hover:text-gold-dark"
                  >
                    {RESORT_INFO.phoneDisplay}
                  </a>
                  <p className="mt-0.5 text-xs text-ink-muted">Tap to call directly</p>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <Clock className="mt-1 h-5 w-5 shrink-0 stroke-[1.4] text-gold-dark" />
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-ink-muted">
                    Check-In Time
                  </p>
                  <p className="mt-1.5 font-sans text-lg font-semibold tabular-nums text-forest">
                    {RESORT_INFO.checkIn}
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Call & WhatsApp CTAs */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={`tel:${RESORT_INFO.phoneHref}`}
                className="inline-flex items-center justify-center gap-2.5 bg-forest px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-forest-soft"
              >
                <Phone className="h-4 w-4 stroke-[1.5]" />
                Call Resort
              </a>
              <a
                href={`https://wa.me/${RESORT_INFO.whatsappNumber}?text=${encodeURIComponent(
                  `Hello ${RESORT_INFO.name}, I would like to enquire about ${form.eventType}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 border border-forest px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-forest transition-colors hover:bg-forest hover:text-ivory"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp Enquiry
              </a>
            </div>

            {/* Embedded Google Map */}
            <div className="relative z-0 isolate">
              <div className="aspect-[16/10] w-full overflow-hidden border border-ivory-sand bg-ivory-warm">
                <iframe
                  title="The Dayavan Resort Location Map"
                  src={RESORT_INFO.mapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <a
                href={RESORT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-forest transition-colors hover:text-gold-dark"
              >
                Open Directions in Google Maps
                <ExternalLink className="h-3.5 w-3.5 stroke-[1.5]" />
              </a>
            </div>
          </div>

          {/* Right: Enquiry-Based Booking Form */}
          <div className="border border-ivory-sand bg-white p-7 sm:p-10 lg:col-span-7 lg:p-12">
            {/* Enquiry Category Switcher */}
            <div className="mb-8">
              <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.26em] text-gold-dark">
                Select Enquiry Purpose
              </p>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {ENQUIRY_TYPES.map((type) => {
                  const active = form.eventType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => {
                        onSelectEnquiryType(type);
                        updateField('eventType', type);
                      }}
                      className={`border px-3 py-2.5 text-[11px] font-medium tracking-[0.08em] transition-all ${
                        active
                          ? 'border-forest bg-forest text-ivory'
                          : 'border-ivory-sand bg-ivory/60 text-ink-soft hover:border-gold hover:text-forest'
                      }`}
                    >
                      {type.replace(' Enquiry', '')}
                    </button>
                  );
                })}
              </div>
            </div>

            {submitted ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="mx-auto h-11 w-11 stroke-[1.25] text-forest" />
                <h3 className="mt-5 font-serif text-3xl text-forest">
                  Enquiry Details Ready
                </h3>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-soft">
                  Thank you, <strong className="font-medium text-ink">{form.fullName}</strong>.
                  Please note that submissions are enquiry-based only — availability and pricing
                  are confirmed directly by The Dayavan Resort team. Send your prepared details
                  directly via WhatsApp or call us now for immediate assistance.
                </p>

                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <a
                    href={buildWhatsAppMessage(form)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 bg-forest px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-forest-soft"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Send via WhatsApp
                  </a>
                  <a
                    href={`tel:${RESORT_INFO.phoneHref}`}
                    className="inline-flex items-center justify-center gap-2.5 border border-forest px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-forest transition-colors hover:bg-ivory-warm"
                  >
                    <Phone className="h-4 w-4 stroke-[1.5]" />
                    Call {RESORT_INFO.phoneDisplay}
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      fullName: '',
                      phone: '',
                      email: '',
                      eventType: selectedEnquiryType || 'Wedding Enquiry',
                      expectedDate: '',
                      guests: '',
                      message: '',
                    });
                  }}
                  className="mt-7 text-[11px] font-medium uppercase tracking-[0.22em] text-ink-muted underline underline-offset-4 hover:text-forest"
                >
                  Prepare Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-[10px] font-medium uppercase tracking-[0.24em] text-ink-muted"
                    >
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      placeholder="Your full name"
                      className="mt-2 w-full border-0 border-b border-ivory-sand bg-transparent pb-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-[10px] font-medium uppercase tracking-[0.24em] text-ink-muted"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder="+91 XXXXX XXXXX"
                      className="mt-2 w-full border-0 border-b border-ivory-sand bg-transparent pb-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-[10px] font-medium uppercase tracking-[0.24em] text-ink-muted"
                    >
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="name@example.com"
                      className="mt-2 w-full border-0 border-b border-ivory-sand bg-transparent pb-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="eventType"
                      className="block text-[10px] font-medium uppercase tracking-[0.24em] text-ink-muted"
                    >
                      Event / Enquiry Type
                    </label>
                    <select
                      id="eventType"
                      value={form.eventType}
                      onChange={(e) => {
                        updateField('eventType', e.target.value);
                        onSelectEnquiryType(e.target.value);
                      }}
                      className="mt-2 w-full border-0 border-b border-ivory-sand bg-transparent pb-2.5 text-sm text-ink focus:border-forest focus:outline-none"
                    >
                      {ENQUIRY_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="expectedDate"
                      className="block text-[10px] font-medium uppercase tracking-[0.24em] text-ink-muted"
                    >
                      Expected Date
                    </label>
                    <input
                      id="expectedDate"
                      type="date"
                      value={form.expectedDate}
                      onChange={(e) => updateField('expectedDate', e.target.value)}
                      className="mt-2 w-full border-0 border-b border-ivory-sand bg-transparent pb-2.5 text-sm text-ink focus:border-forest focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="guests"
                      className="block text-[10px] font-medium uppercase tracking-[0.24em] text-ink-muted"
                    >
                      Number of Guests
                    </label>
                    <input
                      id="guests"
                      type="number"
                      min={1}
                      value={form.guests}
                      onChange={(e) => updateField('guests', e.target.value)}
                      placeholder="Estimated guest count"
                      className="mt-2 w-full border-0 border-b border-ivory-sand bg-transparent pb-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest focus:outline-none"
                    />
                    {errors.guests && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.guests}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-[10px] font-medium uppercase tracking-[0.24em] text-ink-muted"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    placeholder="Share details about your celebration, dining preference, or stay enquiry..."
                    className="mt-2 w-full resize-none border-0 border-b border-ivory-sand bg-transparent pb-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-4 pt-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-3 bg-forest px-9 py-4 text-[11px] font-medium uppercase tracking-[0.22em] text-ivory transition-colors hover:bg-forest-soft"
                  >
                    <Send className="h-3.5 w-3.5 stroke-[1.5]" />
                    Submit Enquiry
                  </button>
                  <p className="text-xs italic text-ink-muted">
                    Enquiry-only · Confirmation directly via resort team.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
