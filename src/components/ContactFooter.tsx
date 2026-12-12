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
            className="mt-2 max-w-2xl text-3xl font-extrabold tracking-[-0.03em] leading-[1.1] text-[#0B1220] sm:text-4xl lg:text-[42px]"
            style={{ textWrap: 'balance' }}
          >
            <WordReveal
              text="Ready to Support Your"
              accentText="Operations & Project Teams."
              accentClassName="bg-gradient-to-r from-blue-700 via-teal-600 to-amber-600 bg-clip-text text-transparent"
            />
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Direct Channels Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.48, delay: 0.05, ease: EASE_CURVE }}
            className="lg:col-span-5 h-full"
          >
            <div className="crisp-card card-accent-glow glossy-sweep relative flex h-full flex-col justify-between overflow-hidden rounded-[24px] p-6 sm:p-8">
              <motion.div
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.7, delay: 0.14, ease: EASE_CURVE }}
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left bg-gradient-to-r from-blue-700 to-emerald-500"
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
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.4, delay: 0.12, ease: EASE_CURVE }}
                    className="glossy-sweep group flex items-center justify-between rounded-2xl bg-gradient-to-r from-blue-700 to-teal-600 px-5 py-3.5 text-white shadow-[0_12px_28px_-10px_rgba(29,78,216,0.48)] hover:brightness-110 transition-all duration-150"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white transition-transform duration-200 group-hover:scale-105">
                        <Linkedin className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-white">LinkedIn Profile</p>
                        <p className="truncate text-xs text-blue-100">
                          linkedin.com/in/{PROFILE.linkedinHandle}
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 shrink-0 text-white/80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </motion.a>

                  <motion.div
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.4, delay: 0.2, ease: EASE_CURVE }}
                    className="flex items-stretch gap-2"
                  >
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="group flex-1 flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-5 py-3.5 text-[#0B1220] hover:border-blue-500 hover:bg-blue-50/40 transition-all duration-150 min-w-0"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white transition-transform duration-200 group-hover:scale-105">
                          <Mail className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-slate-900">Email Direct</p>
                          <p className="truncate text-xs text-slate-500">{PROFILE.email}</p>
                        </div>
                      </div>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 hover:border-teal-500 hover:text-teal-700 active:scale-[0.98] transition-all cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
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

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.4, delay: 0.24, ease: EASE_CURVE }}
                className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-100 pt-5 text-xs text-slate-600"
              >
                <a
                  href={PROFILE.phoneHref}
                  className="inline-flex items-center gap-2 font-mono font-medium text-[#0B1220] hover:text-blue-700 transition-colors tabular-nums"
                >
                  <Phone className="h-3.5 w-3.5 text-slate-400" />
                  <span>{PROFILE.phone}</span>
                </a>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-slate-400" />
                  <span>{PROFILE.location}</span>
                </span>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Inquiry Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.48, delay: 0.12, ease: EASE_CURVE }}
            className="lg:col-span-7 h-full"
          >
            <div className="crisp-card card-accent-glow glossy-sweep relative h-full overflow-hidden rounded-[24px] p-6 sm:p-8">
              <motion.div
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.7, delay: 0.2, ease: EASE_CURVE }}
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left bg-gradient-to-r from-emerald-500 to-blue-700"
              />
              <h3 className="text-lg font-bold text-slate-900">Send a Direct Inquiry</h3>
              <p className="mt-1 text-sm text-slate-600">
                Compose your message below to prepare a direct email dispatch to {PROFILE.email}.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.38, delay: 0.16, ease: EASE_CURVE }}
                  className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                >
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
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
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
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs font-medium text-rose-600">{errors.email}</p>
                    )}
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.38, delay: 0.22, ease: EASE_CURVE }}
                >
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
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs font-medium text-rose-600">{errors.subject}</p>
                  )}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.38, delay: 0.28, ease: EASE_CURVE }}
                >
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
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs font-medium text-rose-600">{errors.message}</p>
                  )}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.36, delay: 0.32, ease: EASE_CURVE }}
                  className="flex flex-wrap items-center justify-between gap-4 pt-2"
                >
                  <p className="text-xs text-slate-500">
                    Direct dispatch to {PROFILE.email}
                  </p>

                  <button
                    type="submit"
                    className="glossy-sweep group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-700 to-teal-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(13,148,136,0.5)] hover:brightness-110 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    <span>Prepare Dispatch</span>
                  </button>
                </motion.div>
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
                        className="glossy-sweep inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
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
          </motion.div>
        </div>

        {/* Footer */}
        <RevealBlock delay={0.08}>
          <footer className="mt-14 pt-6 border-t border-slate-200 flex flex-col items-center justify-between gap-4 text-xs text-slate-600 sm:flex-row">
            <p>© 2026 {PROFILE.name}. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-6">
              <a href="#overview" className="hover:text-[#0B1220] transition-colors">
                Overview
              </a>
              <a href="#projects" className="hover:text-[#0B1220] transition-colors">
                Projects
              </a>
              <a href="#skills" className="hover:text-[#0B1220] transition-colors">
                Skills
              </a>
              <a href="#experience" className="hover:text-[#0B1220] transition-colors">
                Experience
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-700 transition-colors"
              >
                LinkedIn
              </a>
              <a href={`mailto:${PROFILE.email}`} className="hover:text-teal-700 transition-colors">
                Email
              </a>
            </div>
          </footer>
        </RevealBlock>
      </div>
    </section>
  );
}
