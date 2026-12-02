import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Calendar,
  CreditCard,
  Info,
  Loader2,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import {
  CONSULTATION_BASE_FEE_INR,
  CONSULTATION_GATEWAY_FEE_INR,
  CONSULTATION_TOTAL_INR,
  PAYMENT_CONFIG,
} from '../config/payment';
import { SITE_VISIT_CONSULTATION } from '../data/pricing';
import { supabase } from '../lib/supabase';

interface ConsultationPageProps {
  onBack: () => void;
}

interface RazorpayResponse {
  razorpay_payment_id: string;
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  prefill: {
    name: string;
    email: string;
    contact: string;
  };
  theme: {
    color: string;
  };
  handler: (response: RazorpayResponse) => void;
  modal?: {
    ondismiss?: () => void;
  };
}

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => { open: () => void };
  }
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getTomorrowDateString(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export function ConsultationPage({ onBack }: ConsultationPageProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<
    | { type: 'idle' }
    | { type: 'processing' }
    | { type: 'unconfigured' }
    | { type: 'error'; message: string }
    | { type: 'success'; paymentId: string }
  >({ type: 'idle' });

  const minVisitDate = getTomorrowDateString();

  const validate = () => {
    const next: Record<string, string> = {};
    if (!fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!phone.trim()) next.phone = 'Please enter your phone number.';
    if (!location.trim()) next.location = 'Please enter the site location.';
    if (preferredDate && preferredDate < minVisitDate) {
      next.preferredDate =
        'Please select a future date (from tomorrow onwards).';
    }
    return next;
  };

  const handlePay = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});

    if (!PAYMENT_CONFIG.razorpayKeyId.trim()) {
      setStatus({ type: 'unconfigured' });
      return;
    }

    setStatus({ type: 'processing' });
    const loaded = await loadRazorpayScript();
    if (!loaded || !window.Razorpay) {
      setStatus({
        type: 'error',
        message:
          'Could not load Razorpay Checkout. Please check your internet connection and try again.',
      });
      return;
    }

    const rzp = new window.Razorpay({
      key: PAYMENT_CONFIG.razorpayKeyId.trim(),
      amount: CONSULTATION_TOTAL_INR * 100,
      currency: PAYMENT_CONFIG.currency,
      name: 'ZO INTERIOR & CO.',
      description: 'Site Visit & Consultation (incl. 2% platform fee)',
      prefill: {
        name: fullName.trim(),
        email: email.trim(),
        contact: phone.trim(),
      },
      theme: {
        color: '#7A6F61',
      },
      handler: async (response) => {
        await supabase.from('consultations').insert({
          full_name: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          location: location.trim(),
          preferred_date: preferredDate.trim() || null,
          notes: notes.trim() || null,
          base_amount_inr: CONSULTATION_BASE_FEE_INR,
          gateway_fee_inr: CONSULTATION_GATEWAY_FEE_INR,
          total_amount_inr: CONSULTATION_TOTAL_INR,
          razorpay_payment_id: response.razorpay_payment_id,
          status: 'paid',
        });

        setStatus({
          type: 'success',
          paymentId: response.razorpay_payment_id,
        });
      },
      modal: {
        ondismiss: () => {
          setStatus({ type: 'idle' });
        },
      },
    });

    rzp.open();
  };

  const inputClass =
    'w-full bg-[#FAF9F6] border border-[#D8D0C5] px-4 py-3 text-sm text-[#22201E] placeholder:text-[#8A837A] focus:outline-none focus:border-[#22201E] transition-colors';

  return (
    <div className="min-h-screen bg-[#F6F4EF] text-[#22201E]">
      {/* Top Bar */}
      <div className="sticky top-0 z-40 bg-[#F6F4EF]/95 backdrop-blur-sm border-b border-[#E2DDD4]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 h-20 flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[#22201E] hover:text-[#7A6F61] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A6F61]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>

          <span className="font-serif text-base sm:text-lg tracking-[0.08em] text-[#22201E]">
            ZO INTERIOR &amp; CO.
          </span>

          <span className="text-[11px] tracking-[0.2em] uppercase text-[#7A6F61] hidden sm:inline">
            Consultation Booking
          </span>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-6 sm:px-10 py-14 sm:py-20">
        <div className="mb-12">
          <p className="text-[11px] tracking-[0.22em] uppercase text-[#7A6F61] mb-4">
            Book Directly
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl leading-[1.1] text-[#22201E] mb-4">
            {SITE_VISIT_CONSULTATION.title}
          </h1>
          <p className="text-[15.5px] leading-relaxed text-[#5C5750] max-w-2xl">
            {SITE_VISIT_CONSULTATION.description} Complete your site details
            below and proceed directly to payment via Razorpay.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Booking Form or Booking Confirmed State */}
          <div className={status.type === 'success' ? 'lg:col-span-12' : 'lg:col-span-7'}>
            {status.type === 'success' ? (
              <div className="max-w-2xl mx-auto bg-[#FAF9F6] border border-[#D8D0C5] p-8 sm:p-12 text-center animate-booking-pop">
                {/* Animated Checkmark Emblem */}
                <div className="relative w-20 h-20 mx-auto mb-7 flex items-center justify-center">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full border border-[#7A6F61]/50 animate-ring-pulse"
                  />
                  <div className="w-20 h-20 rounded-full bg-[#7A6F61] text-[#FAF9F6] flex items-center justify-center shadow-sm">
                    <svg
                      viewBox="0 0 36 36"
                      className="w-9 h-9"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M9 18.5L15.2 24.5L27 12"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="animate-draw-check"
                      />
                    </svg>
                  </div>
                </div>

                <p className="text-[11px] tracking-[0.24em] uppercase text-[#7A6F61] mb-3">
                  Payment Successful &middot; Site Visit Reserved
                </p>

                <h2 className="font-serif text-3xl sm:text-4xl text-[#22201E] mb-4">
                  Booking Confirmed
                </h2>

                <p className="text-[15.5px] leading-[1.75] text-[#5C5750] max-w-lg mx-auto mb-8">
                  Thank you, <span className="text-[#22201E] font-medium">{fullName}</span>. Your
                  Site Visit &amp; Consultation with ZO INTERIOR &amp; CO. is
                  confirmed. We will contact you as early as possible to
                  coordinate your visit schedule, understand your space in
                  detail, and prepare for our discussion.
                </p>

                {/* Receipt Summary */}
                <div className="bg-[#F2EFE9] border border-[#E2DDD4] p-6 text-left space-y-3 text-sm mb-8">
                  <div className="flex items-center justify-between border-b border-[#E2DDD4] pb-3">
                    <span className="text-[#5C5750]">Amount Paid</span>
                    <span className="font-serif text-xl text-[#22201E]">
                      ₹{CONSULTATION_TOTAL_INR.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[#5C5750]">Payment ID</span>
                    <span className="font-mono text-xs text-[#22201E]">
                      {status.paymentId}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[#5C5750] inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#7A6F61]" />
                      Site Location
                    </span>
                    <span className="text-[#22201E]">{location}</span>
                  </div>
                  {preferredDate && (
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[#5C5750] inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#7A6F61]" />
                        Preferred Date
                      </span>
                      <span className="text-[#22201E]">{preferredDate}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[#5C5750]">Contact</span>
                    <span className="text-[#22201E]">
                      {phone} &middot; {email}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onBack}
                  className="bg-[#7A6F61] hover:bg-[#645A4E] text-[#FAF9F6] text-[11px] tracking-[0.2em] uppercase px-8 py-4 transition-colors cursor-pointer"
                >
                  Return to Home
                </button>
              </div>
            ) : (
              <form
                onSubmit={handlePay}
                noValidate
                className="bg-[#FAF9F6] border border-[#E2DDD4] p-6 sm:p-8 space-y-5"
              >
                <h2 className="font-serif text-2xl text-[#22201E] mb-2">
                  Your Site &amp; Contact Details
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="c-fullName"
                      className="block text-[11px] tracking-[0.16em] uppercase text-[#5C5750] mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="c-fullName"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className={inputClass}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-[#9B3B3B]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="c-email"
                      className="block text-[11px] tracking-[0.16em] uppercase text-[#5C5750] mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className={inputClass}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-[#9B3B3B]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="c-phone"
                      className="block text-[11px] tracking-[0.16em] uppercase text-[#5C5750] mb-2"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 ..."
                      className={inputClass}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-[#9B3B3B]">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="c-location"
                      className="block text-[11px] tracking-[0.16em] uppercase text-[#5C5750] mb-2"
                    >
                      Site Location *
                    </label>
                    <input
                      id="c-location"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g., Aizawl, Mizoram"
                      className={inputClass}
                    />
                    {errors.location && (
                      <p className="mt-1 text-xs text-[#9B3B3B]">
                        {errors.location}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="c-date"
                    className="block text-[11px] tracking-[0.16em] uppercase text-[#5C5750] mb-2"
                  >
                    Preferred Visit Date{' '}
                    <span className="normal-case tracking-normal text-[#8A837A]">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="c-date"
                    type="date"
                    min={minVisitDate}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className={inputClass}
                  />
                  {errors.preferredDate && (
                    <p className="mt-1 text-xs text-[#9B3B3B]">
                      {errors.preferredDate}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="c-notes"
                    className="block text-[11px] tracking-[0.16em] uppercase text-[#5C5750] mb-2"
                  >
                    Project Notes{' '}
                    <span className="normal-case tracking-normal text-[#8A837A]">
                      (optional)
                    </span>
                  </label>
                  <textarea
                    id="c-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Briefly describe what you would like to discuss during the site visit..."
                    className={`${inputClass} resize-y`}
                  />
                </div>

                {status.type === 'unconfigured' && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 bg-[#F2EFE9] border border-[#D8D0C5] p-4 text-sm text-[#4A453F]"
                  >
                    <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#7A6F61]" />
                    <p>
                      Razorpay Key ID is not yet configured. Add your live or
                      test key to{' '}
                      <code className="text-xs bg-[#EAE5DC] px-1.5 py-0.5">
                        src/config/payment.ts
                      </code>{' '}
                      to enable direct checkout.
                    </p>
                  </div>
                )}

                {status.type === 'error' && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 bg-[#F7ECEC] border border-[#D9B5B5] p-4 text-sm text-[#6E2B2B]"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <p>{status.message}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status.type === 'processing'}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#7A6F61] hover:bg-[#645A4E] disabled:opacity-60 text-[#FAF9F6] text-[11px] tracking-[0.2em] uppercase px-7 py-4 transition-colors cursor-pointer"
                >
                  {status.type === 'processing' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Opening Razorpay...</span>
                    </>
                  ) : (
                    <>
                      <CreditCard className="w-4 h-4" />
                      <span>
                        Pay ₹{CONSULTATION_TOTAL_INR.toLocaleString('en-IN')}{' '}
                        with Razorpay
                      </span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right: Fee Summary (hidden once booking is confirmed) */}
          {status.type !== 'success' && (
          <div className="lg:col-span-5">
            <div className="bg-[#EAE5DC] border border-[#D8D0C5] p-7 sm:p-8 space-y-6">
              <div>
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#7A6F61] mb-2">
                  Payment Summary
                </p>
                <h2 className="font-serif text-2xl text-[#22201E]">
                  Fee Breakdown
                </h2>
              </div>

              <div className="space-y-3.5 border-y border-[#D8D0C5] py-5 text-sm">
                <div className="flex items-center justify-between text-[#5C5750]">
                  <span>Site Visit &amp; Consultation</span>
                  <span className="font-medium text-[#22201E]">
                    ₹{CONSULTATION_BASE_FEE_INR.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#5C5750]">
                  <span>Platform Fee (2%)</span>
                  <span className="font-medium text-[#22201E]">
                    ₹{CONSULTATION_GATEWAY_FEE_INR.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <div className="flex items-baseline justify-between">
                <span className="text-xs tracking-[0.18em] uppercase text-[#5C5750]">
                  Total Payable
                </span>
                <span className="font-serif text-3xl text-[#22201E]">
                  ₹{CONSULTATION_TOTAL_INR.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="flex items-start gap-2.5 text-xs leading-relaxed text-[#5C5750] pt-2">
                <ShieldCheck className="w-4 h-4 text-[#7A6F61] shrink-0 mt-0.5" />
                <span>
                  Payments are processed securely via Razorpay. An additional 2%
                  platform fee is included.
                </span>
              </div>
            </div>
          </div>
          )}
        </div>
      </main>
    </div>
  );
}
