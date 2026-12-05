import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  Copy,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

interface FormValues {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const Contact: React.FC = () => {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [copiedChannel, setCopiedChannel] = useState<'email' | 'phone' | null>(null);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a short subject (at least 3 characters).';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitted) setSubmitted(false);
    if (submitError) setSubmitError('');
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setSubmitError('');

    try {
      if (PERSONAL_INFO.contactEndpoint.trim()) {
        const response = await fetch(PERSONAL_INFO.contactEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(values),
        });
        if (!response.ok) {
          let errorMessage = 'Unable to send message right now. Please try email directly.';
          try {
            const errorData = (await response.json()) as { error?: string };
            if (errorData?.error) {
              errorMessage = errorData.error;
            }
          } catch {
            // Keep default fallback error message when response is not JSON
          }
          throw new Error(errorMessage);
        }
      } else {
        // Simulated async submission when no external backend endpoint is configured
        await new Promise((resolve) => setTimeout(resolve, 450));
      }

      setSubmitted(true);
      setValues({ fullName: '', email: '', subject: '', message: '' });
      setErrors({});
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Submission failed. Please reach out via email or LinkedIn.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopy = async (channel: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedChannel(channel);
      setTimeout(() => setCopiedChannel((prev) => (prev === channel ? null : prev)), 2000);
    } catch {
      setCopiedChannel(null);
    }
  };

  const directCopyChannels = [
    {
      id: 'email' as const,
      label: 'Email',
      value: PERSONAL_INFO.email,
      href: `mailto:${PERSONAL_INFO.email}`,
      ariaLabel: 'Copy email address',
      Icon: Mail,
    },
    {
      id: 'phone' as const,
      label: 'Mobile',
      value: PERSONAL_INFO.phone,
      href: `tel:${PERSONAL_INFO.phone}`,
      ariaLabel: 'Copy mobile number',
      Icon: Phone,
    },
  ];

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact"
          title="Let's Connect on QA Opportunities"
          description="Hiring for a Software Tester or QA Engineer in Pune or remote? Send a message below or connect directly on LinkedIn."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Channels */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="space-y-4 lg:col-span-5"
          >
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-subtle dark:border-slate-800 dark:bg-[#111C2E]">
              <h3 className="font-display text-lg font-bold text-[#1B365D] dark:text-white">
                Direct Contact Channels
              </h3>
              <p className="mt-1.5 text-sm text-[#5A6577] dark:text-slate-300">
                Open to Manual, Mobile, API, and Automation QA roles.
              </p>

              <div className="mt-6 space-y-3.5">
                {directCopyChannels.map(({ id, label, value, href, ariaLabel, Icon }) => {
                  const isCopied = copiedChannel === id;
                  return (
                    <div
                      key={id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F8F9FA] p-3.5 dark:border-slate-800 dark:bg-[#0B1320]"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1B365D] text-[#C5A059]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#5A6577] dark:text-slate-400">
                            {label}
                          </span>
                          <a
                            href={href}
                            className="block truncate text-sm font-semibold text-[#1B365D] hover:underline dark:text-white"
                          >
                            {value}
                          </a>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(id, value)}
                        aria-label={ariaLabel}
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-[#1B365D] transition hover:border-[#C5A059] dark:border-slate-700 dark:bg-[#111C2E] dark:text-slate-200"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}

                {/* LinkedIn */}
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#F8F9FA] p-3.5 transition hover:border-[#C5A059] dark:border-slate-800 dark:bg-[#0B1320]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1B365D] text-[#C5A059]">
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#5A6577] dark:text-slate-400">
                      LinkedIn
                    </span>
                    <span className="block truncate text-sm font-semibold text-[#1B365D] dark:text-white">
                      linkedin.com/in/dnyaneshwar-rale-5420a422a
                    </span>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#F8F9FA] p-3.5 dark:border-slate-800 dark:bg-[#0B1320]">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1B365D] text-[#C5A059]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#5A6577] dark:text-slate-400">
                      Location
                    </span>
                    <span className="block text-sm font-semibold text-[#1B365D] dark:text-white">
                      {PERSONAL_INFO.location}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-subtle dark:border-slate-800 dark:bg-[#111C2E] sm:p-8 lg:col-span-7"
          >
            <h3 className="font-display text-lg font-bold text-[#1B365D] dark:text-white">
              Send a Message
            </h3>
            <p className="mt-1 text-sm text-[#5A6577] dark:text-slate-300">
              Share interview details, QA role requirements, or project questions.
            </p>

            {submitted && (
              <div
                role="status"
                className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <div>
                  <p className="font-semibold">Message validated and submitted!</p>
                  <p className="mt-0.5 text-xs opacity-90">
                    Thank you for reaching out.{' '}
                    {PERSONAL_INFO.contactEndpoint
                      ? 'Your message has been delivered.'
                      : `You can also email directly at ${PERSONAL_INFO.email}.`}
                  </p>
                </div>
              </div>
            )}

            {submitError && (
              <div
                role="alert"
                className="mt-5 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200"
              >
                {submitError}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-fullName"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#1B365D] dark:text-slate-200"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-fullName"
                    type="text"
                    value={values.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    placeholder="e.g., Priya Sharma"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#333333] transition focus:border-[#1B365D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C5A059]/40 dark:border-slate-700 dark:bg-[#0B1320] dark:text-white dark:focus:border-[#C5A059]"
                  />
                  {errors.fullName && (
                    <p id="error-fullName" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#1B365D] dark:text-slate-200"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="recruiter@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#333333] transition focus:border-[#1B365D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C5A059]/40 dark:border-slate-700 dark:bg-[#0B1320] dark:text-white dark:focus:border-[#C5A059]"
                  />
                  {errors.email && (
                    <p id="error-email" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#1B365D] dark:text-slate-200"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  placeholder="QA Engineer Opportunity / Interview Invitation"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#333333] transition focus:border-[#1B365D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C5A059]/40 dark:border-slate-700 dark:bg-[#0B1320] dark:text-white dark:focus:border-[#C5A059]"
                />
                {errors.subject && (
                  <p id="error-subject" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#1B365D] dark:text-slate-200"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Tell me about your team, product stack, and QA role requirements..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  className="mt-1.5 w-full resize-y rounded-xl border border-slate-200 bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#333333] transition focus:border-[#1B365D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C5A059]/40 dark:border-slate-700 dark:bg-[#0B1320] dark:text-white dark:focus:border-[#C5A059]"
                />
                {errors.message && (
                  <p id="error-message" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1B365D] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#152A49] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] disabled:opacity-60 dark:bg-[#C5A059] dark:text-[#0B1320] dark:hover:bg-[#D9BC7F]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                </button>

                <a
                  href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
                    values.subject || 'QA Engineer Opportunity'
                  )}`}
                  className="text-xs font-medium text-[#5A6577] underline-offset-4 hover:text-[#1B365D] hover:underline dark:text-slate-400 dark:hover:text-[#E7D4AB]"
                >
                  Or open in your default mail client
                </a>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
