import { FormEvent, useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Copy, Info, Loader2 } from 'lucide-react';
import { CONTACT_CONFIG } from '../config/contact';

export type EnquiryProjectType = 'Residential' | 'Commercial' | 'Other';

interface ContactProps {
  prefillProjectType?: EnquiryProjectType;
  prefillMessage?: string;
}

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  projectType: EnquiryProjectType;
  location: string;
  areaSqFt: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  projectType?: string;
  location?: string;
  message?: string;
}

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success' }
  | { status: 'unconfigured'; summary: string }
  | { status: 'error'; message: string };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact({
  prefillProjectType,
  prefillMessage,
}: ContactProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    phone: '',
    projectType: prefillProjectType ?? 'Residential',
    location: '',
    areaSqFt: '',
    message: prefillMessage ?? '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({
    status: 'idle',
  });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prefillProjectType || prefillMessage) {
      setValues((prev) => ({
        ...prev,
        projectType: prefillProjectType ?? prev.projectType,
        message: prefillMessage ?? prev.message,
      }));
      setSubmitState({ status: 'idle' });
    }
  }, [prefillProjectType, prefillMessage]);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!data.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!data.projectType) {
      nextErrors.projectType = 'Please select a project type.';
    }
    if (!data.location.trim()) {
      nextErrors.location = 'Please enter your project location.';
    }
    if (!data.message.trim()) {
      nextErrors.message = 'Please tell us a little about your project.';
    }
    return nextErrors;
  };

  const handleChange = (
    field: keyof FormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const buildSummary = (data: FormValues) => {
    const lines = [
      `Name: ${data.fullName.trim()}`,
      `Email: ${data.email.trim()}`,
      data.phone.trim() ? `Phone: ${data.phone.trim()}` : null,
      `Project Type: ${data.projectType}`,
      `Location: ${data.location.trim()}`,
      data.areaSqFt.trim() ? `Approximate Area: ${data.areaSqFt.trim()} sq.ft` : null,
      `Requirements: ${data.message.trim()}`,
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitState({ status: 'submitting' });

    if (!CONTACT_CONFIG.formEndpoint) {
      setSubmitState({
        status: 'unconfigured',
        summary: buildSummary(values),
      });
      return;
    }

    try {
      const response = await fetch(CONTACT_CONFIG.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error('Unable to send enquiry right now.');
      }

      setSubmitState({ status: 'success' });
      setValues({
        fullName: '',
        email: '',
        phone: '',
        projectType: 'Residential',
        location: '',
        areaSqFt: '',
        message: '',
      });
    } catch {
      setSubmitState({
        status: 'error',
        message:
          'We could not deliver your enquiry at the moment. Please try again later or reach out directly via the studio email.',
      });
    }
  };

  const handleCopySummary = async (summary: string) => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const inputBaseClass =
    'w-full bg-[#FAF9F6] border px-4 py-3 text-sm text-[#22201E] placeholder:text-[#8A837A] focus:outline-none focus:border-[#22201E] transition-colors';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[#E2DDD4] bg-[#F6F4EF] py-20 sm:py-24 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        {/* Large Beige/Taupe Contact Panel */}
        <div className="bg-[#D8D0C5] p-8 sm:p-12 lg:p-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
            {/* Left Side: Heading & Studio Contact Info */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-[11px] tracking-[0.22em] uppercase text-[#5C5750] mb-4">
                  Your Space, Your Story
                </p>

                <h2
                  id="contact-heading"
                  className="font-serif text-4xl sm:text-5xl leading-[1.08] tracking-[-0.01em] text-[#22201E] mb-6"
                >
                  Let&apos;s create
                  <br />
                  something
                  <br />
                  meaningful.
                </h2>

                <p className="text-[15px] leading-[1.7] text-[#4A453F] max-w-sm mb-10">
                  Tell us a little about your project. We&apos;ll be happy to
                  hear what you have in mind.
                </p>
              </div>

              <div className="space-y-6 border-t border-[#C4BBB0] pt-7">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#22201E] mb-1">
                    Studio
                  </p>
                  <p className="text-sm text-[#4A453F]">
                    {CONTACT_CONFIG.location}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#22201E] mb-1">
                    Email
                  </p>
                  {CONTACT_CONFIG.emailConfirmed ? (
                    <a
                      href={`mailto:${CONTACT_CONFIG.email}`}
                      className="text-sm text-[#22201E] underline underline-offset-4 hover:text-[#5C5750]"
                    >
                      {CONTACT_CONFIG.email}
                    </a>
                  ) : (
                    <p className="text-sm text-[#4A453F]">
                      {CONTACT_CONFIG.email}{' '}
                      <span className="text-xs text-[#645A4E]">
                        (placeholder &ndash; replace with business email)
                      </span>
                    </p>
                  )}
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#22201E] mb-1">
                    Instagram
                  </p>
                  {CONTACT_CONFIG.instagramUrl &&
                  CONTACT_CONFIG.instagramConfirmed ? (
                    <a
                      href={CONTACT_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-[#22201E] underline underline-offset-4 hover:text-[#5C5750]"
                    >
                      {CONTACT_CONFIG.instagramHandle}
                    </a>
                  ) : (
                    <p className="text-sm text-[#4A453F]">
                      {CONTACT_CONFIG.instagramHandle}{' '}
                      <span className="text-xs text-[#645A4E]">
                        (placeholder &ndash; replace with studio handle)
                      </span>
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Right Side: Enquiry Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-[#FAF9F6] border border-[#C4BBB0] p-6 sm:p-9 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-[11px] tracking-[0.16em] uppercase text-[#5C5750] mb-2"
                    >
                      Full Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      value={values.fullName}
                      onChange={(e) => handleChange('fullName', e.target.value)}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={
                        errors.fullName ? 'fullName-error' : undefined
                      }
                      className={`${inputBaseClass} ${
                        errors.fullName ? 'border-[#9B3B3B]' : 'border-[#D8D0C5]'
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        id="fullName-error"
                        role="alert"
                        className="mt-1.5 text-xs text-[#9B3B3B]"
                      >
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-[11px] tracking-[0.16em] uppercase text-[#5C5750] mb-2"
                    >
                      Email Address <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      className={`${inputBaseClass} ${
                        errors.email ? 'border-[#9B3B3B]' : 'border-[#D8D0C5]'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="email-error"
                        role="alert"
                        className="mt-1.5 text-xs text-[#9B3B3B]"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Phone Number (Optional) */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-[11px] tracking-[0.16em] uppercase text-[#5C5750] mb-2"
                    >
                      Phone Number{' '}
                      <span className="normal-case tracking-normal text-[#8A837A]">
                        (optional)
                      </span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={values.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="+91 ..."
                      className={`${inputBaseClass} border-[#D8D0C5]`}
                    />
                  </div>

                  {/* Project Type */}
                  <div>
                    <label
                      htmlFor="projectType"
                      className="block text-[11px] tracking-[0.16em] uppercase text-[#5C5750] mb-2"
                    >
                      Project Type <span aria-hidden="true">*</span>
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      required
                      value={values.projectType}
                      onChange={(e) =>
                        handleChange(
                          'projectType',
                          e.target.value as EnquiryProjectType
                        )
                      }
                      aria-invalid={Boolean(errors.projectType)}
                      className={`${inputBaseClass} ${
                        errors.projectType
                          ? 'border-[#9B3B3B]'
                          : 'border-[#D8D0C5]'
                      }`}
                    >
                      <option value="Residential">Residential</option>
                      <option value="Commercial">Commercial</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Project Location */}
                  <div>
                    <label
                      htmlFor="location"
                      className="block text-[11px] tracking-[0.16em] uppercase text-[#5C5750] mb-2"
                    >
                      Project Location <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="location"
                      name="location"
                      type="text"
                      required
                      value={values.location}
                      onChange={(e) => handleChange('location', e.target.value)}
                      placeholder="e.g., Aizawl, Mizoram"
                      aria-invalid={Boolean(errors.location)}
                      aria-describedby={
                        errors.location ? 'location-error' : undefined
                      }
                      className={`${inputBaseClass} ${
                        errors.location ? 'border-[#9B3B3B]' : 'border-[#D8D0C5]'
                      }`}
                    />
                    {errors.location && (
                      <p
                        id="location-error"
                        role="alert"
                        className="mt-1.5 text-xs text-[#9B3B3B]"
                      >
                        {errors.location}
                      </p>
                    )}
                  </div>

                  {/* Approximate Area (Optional) */}
                  <div>
                    <label
                      htmlFor="areaSqFt"
                      className="block text-[11px] tracking-[0.16em] uppercase text-[#5C5750] mb-2"
                    >
                      Approximate Area (sq.ft){' '}
                      <span className="normal-case tracking-normal text-[#8A837A]">
                        (optional)
                      </span>
                    </label>
                    <input
                      id="areaSqFt"
                      name="areaSqFt"
                      type="text"
                      value={values.areaSqFt}
                      onChange={(e) => handleChange('areaSqFt', e.target.value)}
                      placeholder="e.g., 1,400"
                      className={`${inputBaseClass} border-[#D8D0C5]`}
                    />
                  </div>
                </div>

                {/* Message / Project Requirements */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-[11px] tracking-[0.16em] uppercase text-[#5C5750] mb-2"
                  >
                    Message / Project Requirements{' '}
                    <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Share your space, timeline, or the services you are interested in..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? 'message-error' : undefined
                    }
                    className={`${inputBaseClass} resize-y ${
                      errors.message ? 'border-[#9B3B3B]' : 'border-[#D8D0C5]'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="message-error"
                      role="alert"
                      className="mt-1.5 text-xs text-[#9B3B3B]"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Form Status Notices */}
                {submitState.status === 'success' && (
                  <div
                    role="status"
                    className="flex items-start gap-3 bg-[#EEF2EC] border border-[#B9C9B4] p-4 text-sm text-[#2E4229]"
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <p>
                      Thank you for your enquiry. Your project details have been
                      submitted to ZO INTERIOR &amp; CO.
                    </p>
                  </div>
                )}

                {submitState.status === 'unconfigured' && (
                  <div
                    role="status"
                    className="bg-[#F2EFE9] border border-[#D8D0C5] p-4 text-sm text-[#4A453F] space-y-3"
                  >
                    <div className="flex items-start gap-2.5">
                      <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#7A6F61]" />
                      <p>
                        Your enquiry details are validated, but online form
                        delivery is not yet connected to a live email or backend
                        service. Configure{' '}
                        <code className="text-xs bg-[#EAE5DC] px-1.5 py-0.5">
                          formEndpoint
                        </code>{' '}
                        in{' '}
                        <code className="text-xs bg-[#EAE5DC] px-1.5 py-0.5">
                          src/config/contact.ts
                        </code>{' '}
                        to enable live submissions.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopySummary(submitState.summary)}
                      className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.16em] uppercase text-[#22201E] border border-[#D8D0C5] bg-[#FAF9F6] hover:bg-[#EAE5DC] px-3.5 py-2 transition-colors cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>
                        {copied ? 'Enquiry Copied' : 'Copy Enquiry Details'}
                      </span>
                    </button>
                  </div>
                )}

                {submitState.status === 'error' && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 bg-[#F7ECEC] border border-[#D9B5B5] p-4 text-sm text-[#6E2B2B]"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <p>{submitState.message}</p>
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitState.status === 'submitting'}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#7A6F61] hover:bg-[#645A4E] disabled:opacity-60 text-[#FAF9F6] text-[11px] tracking-[0.2em] uppercase px-8 py-4 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22201E]"
                  >
                    {submitState.status === 'submitting' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending Enquiry...</span>
                      </>
                    ) : (
                      <span>Send Enquiry</span>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
