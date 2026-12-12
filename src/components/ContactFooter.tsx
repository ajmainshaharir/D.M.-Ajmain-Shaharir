import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  Copy,
  ExternalLink,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  buildMailtoUrl,
  validateContactForm,
  type ContactFormInput,
} from '../utils/portfolioFilters';
import { EASE_CURVE, RevealBlock, WordReveal } from './MotionPrimitives';

const INITIAL_FORM: ContactFormInput = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactFooter() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [form, setForm] = useState<ContactFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormInput, string>>>({});
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      setPreparedMailto(null);
      return;
    }

    setErrors({});
    setPreparedMailto(buildMailtoUrl(PROFILE.email, form));
  };

  const handleCopyInquiryText = async () => {
    const summaryText = `To: ${PROFILE.email}\nSubject: ${form.subject}\nFrom: ${form.name} (${form.email})\n\n${form.message}`;
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setPreparedMailto(null);
  };

  return (
    <section id="contact" className="pt-14 pb-10 sm:pt-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <RevealBlock>
            <p className="font-mono text-xs font-semibold tracking-wider text-amber-700 tabular-nums">
              04 · Contact & Direct Channels
            </p>
          </RevealBlock>
          <h2
            className="mt-2 max-w-2xl text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            <WordReveal
              text="Ready to Support Your"
              accentText="Operations & Project Teams."
              accentClassName="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent"
            />
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Direct Channels Card */}
          <RevealBlock delay={0.05} className="lg:col-span-5">
            <div className="glossy-sweep relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-7">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-blue-600 to-emerald-500"
              />
              <div>
                <h3 className="text-lg font-bold text-slate-900">Direct Channels & Profiles</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Reach out directly via LinkedIn, email, or phone for administration, legal
                  management, or project monitoring roles and collaborations.
                </p>

                <div className="mt-6 space-y-3.5">
                  <motion.a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.16 }}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3.5 hover:border-blue-300 hover:bg-blue-50/40 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white">
                        <Linkedin className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-900">LinkedIn Profile</p>
                        <p className="truncate text-xs text-slate-500">
                          linkedin.com/in/{PROFILE.linkedinHandle}
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" />
                  </motion.a>

                  <motion.div
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.16 }}
                    className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3.5"
                  >
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="flex items-center gap-3 min-w-0 flex-1 hover:opacity-85"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white">
                        <Mail className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-900">Email Direct</p>
                        <p className="truncate text-xs text-slate-500">{PROFILE.email}</p>
                      </div>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                          <span className="text-emerald-700">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-slate-500" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </motion.div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-100 pt-5 text-xs text-slate-600">
                <a
                  href={PROFILE.phoneHref}
                  className="inline-flex items-center gap-2 font-mono font-medium hover:text-blue-600 tabular-nums"
                >
                  <Phone className="h-3.5 w-3.5 text-slate-400" />
                  <span>{PROFILE.phone}</span>
                </a>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-slate-400" />
                  <span>{PROFILE.location}</span>
                </span>
              </div>
            </div>
          </RevealBlock>

          {/* Right Inquiry Form Card */}
          <RevealBlock delay={0.12} className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-7">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-emerald-500 to-blue-600"
              />
              <h3 className="text-lg font-bold text-slate-900">Send a Direct Inquiry</h3>
              <p className="mt-1 text-sm text-slate-600">
                Compose your message below to prepare a direct email dispatch to {PROFILE.email}.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                      placeholder="e.g. Tariqul Islam"
                      aria-invalid={Boolean(errors.name)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-medium text-rose-600">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                      placeholder="name@company.com"
                      aria-invalid={Boolean(errors.email)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs font-medium text-rose-600">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-semibold text-slate-700">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm((prev) => ({ ...prev, subject: e.target.value }))}
                    placeholder="Administration Role · Project Monitoring Consultation"
                    aria-invalid={Boolean(errors.subject)}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs font-medium text-rose-600">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                    placeholder="Share details about the role, project scope, or timeline..."
                    aria-invalid={Boolean(errors.message)}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs font-medium text-rose-600">{errors.message}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-slate-500">
                    Direct dispatch to {PROFILE.email}
                  </p>

                  <motion.button
                    type="submit"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:brightness-110 transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <Send className="h-4 w-4" />
                    <span>Prepare Dispatch</span>
                  </motion.button>
                </div>
              </form>

              <AnimatePresence>
                {preparedMailto && (
                  <motion.div
                    role="status"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.25, ease: EASE_CURVE }}
                    className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4"
                  >
                    <p className="text-sm font-semibold text-emerald-900">
                      Inquiry ready to send to {PROFILE.email}
                    </p>
                    <p className="mt-1 text-xs text-emerald-800">
                      Open your default email client with pre-filled details or copy the message text.
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-2.5">
                      <a
                        href={preparedMailto}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Open Email App</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyInquiryText}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-white px-3.5 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-50 cursor-pointer"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        <span>{copiedSummary ? 'Copied Inquiry' : 'Copy Inquiry Text'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="rounded-lg px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                      >
                        Reset
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </RevealBlock>
        </div>

        {/* Footer */}
        <footer className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200/80 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© 2026 {PROFILE.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#overview" className="hover:text-slate-900 transition-colors">
              Overview
            </a>
            <a href="#projects" className="hover:text-slate-900 transition-colors">
              Projects
            </a>
            <a href="#skills" className="hover:text-slate-900 transition-colors">
              Skills
            </a>
            <a href="#experience" className="hover:text-slate-900 transition-colors">
              Experience
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 transition-colors"
            >
              LinkedIn
            </a>
            <a href={`mailto:${PROFILE.email}`} className="hover:text-slate-900 transition-colors">
              Email
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
