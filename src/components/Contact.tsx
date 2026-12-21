import { useRef, useState, type FormEvent } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import { SectionHeading } from './SectionHeading';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitStatus =
  | { type: 'idle' }
  | { type: 'submitting' }
  | { type: 'success'; text: string }
  | { type: 'error'; text: string; mailtoUrl?: string };

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end end'],
  });
  const glowScale = useTransform(scrollYProgress, [0, 1], [0.65, 1.15]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.85], [0.1, 0.55]);

  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>({ type: 'idle' });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const web3FormsKey = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined)?.trim();
  const contactEndpoint = (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined)?.trim();
  const useNetlifyForms = import.meta.env.VITE_NETLIFY_FORMS === 'true';

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (data.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (data.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a subject (at least 3 characters).';
    }
    if (data.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const buildMailtoLink = (data: FormValues) => {
    const subject = encodeURIComponent(data.subject.trim());
    const body = encodeURIComponent(
      `Hi Sai Lokesh,\n\nName: ${data.name.trim()}\nEmail: ${data.email.trim()}\n\n${data.message.trim()}`,
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus({ type: 'idle' });
      return;
    }

    setStatus({ type: 'submitting' });

    try {
      if (web3FormsKey) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: web3FormsKey,
            name: values.name.trim(),
            email: values.email.trim(),
            subject: `Portfolio Inquiry: ${values.subject.trim()}`,
            message: values.message.trim(),
            from_name: values.name.trim(),
            replyto: values.email.trim(),
          }),
        });

        const data = (await res.json().catch(() => null)) as {
          success?: boolean;
          message?: string;
        } | null;

        if (!res.ok || !data?.success) {
          throw new Error(data?.message ?? `Web3Forms responded with status ${res.status}`);
        }
      } else if (contactEndpoint) {
        const res = await fetch(contactEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: values.name.trim(),
            email: values.email.trim(),
            subject: values.subject.trim(),
            message: values.message.trim(),
          }),
        });

        if (!res.ok) {
          throw new Error(`Server responded with status ${res.status}`);
        }
      } else if (useNetlifyForms) {
        const payload = new URLSearchParams({
          'form-name': 'contact',
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        });

        const res = await fetch('/__forms.html', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: payload.toString(),
        });

        if (!res.ok) {
          throw new Error(`Netlify Forms responded with status ${res.status}`);
        }
      } else {
        const recipientEmail = PROFILE.email.trim().toLowerCase();
        const res = await fetch(`https://formsubmit.co/ajax/${recipientEmail}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: values.name.trim(),
            email: values.email.trim(),
            subject: values.subject.trim(),
            _subject: `Portfolio Inquiry: ${values.subject.trim()}`,
            message: values.message.trim(),
            _replyto: values.email.trim(),
            _template: 'table',
            _captcha: 'false',
            _url: typeof window !== 'undefined' ? window.location.href : undefined,
          }),
        });

        const data = (await res.json().catch(() => null)) as {
          success?: boolean | string;
          message?: string;
        } | null;

        const isSuccess = data?.success === true || data?.success === 'true';
        if (!res.ok || !isSuccess) {
          const rawMsg = data?.message ?? `Server responded with status ${res.status}`;
          if (rawMsg.toLowerCase().includes('activat')) {
            throw new Error(
              `One-time activation required: check ${PROFILE.email} (and Spam) for the FormSubmit confirmation email, click "Activate Form", and submit again.`,
            );
          }
          if (rawMsg.toLowerCase().includes('open this page through a web server')) {
            throw new Error(
              'FormSubmit requires opening the portfolio through a web server (like http://localhost:5173/ or your deployed site).',
            );
          }
          throw new Error(rawMsg);
        }
      }

      setValues(INITIAL_VALUES);
      setErrors({});
      setStatus({
        type: 'success',
        text: `Thank you! Your message has been sent successfully to ${PROFILE.email}.`,
      });
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Unable to send message right now.';
      setStatus({
        type: 'error',
        text: `${errorMsg} You can also send your message directly via email.`,
        mailtoUrl: buildMailtoLink(values),
      });
    }
  };

  return (
    <section ref={sectionRef} id="contact" className="relative overflow-hidden py-20 sm:py-24">
      {/* Closing Aperture Champagne Spotlight Bloom */}
      <motion.div
        aria-hidden="true"
        style={
          prefersReducedMotion
            ? undefined
            : { scale: glowScale, opacity: glowOpacity }
        }
        className="pointer-events-none absolute left-1/2 bottom-0 h-[420px] w-[820px] -translate-x-1/2 rounded-full blur-[120px]"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(255,128,102,0.22) 0%, rgba(255,241,235,0.08) 45%, transparent 72%)',
          }}
        />
      </motion.div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="07"
          eyebrow="GET IN TOUCH"
          title="LET'S BUILD SOMETHING GREAT TOGETHER."
          subtitle="I'm always interested in discussing full-stack software development, Java/Spring Boot backend systems, cloud technologies, and exciting opportunities."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Info Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="space-y-5 lg:col-span-5"
          >
            <div className="glass-card rounded-2xl p-6 sm:p-7 space-y-5">
              {/* Email */}
              <div className="flex items-start justify-between gap-3 rounded-xl border border-white/[0.07] bg-[#16111F]/85 p-4">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-[#FF8066]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#84718B]">
                      Email
                    </p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="mt-0.5 block truncate text-sm font-medium text-[#FFF1EB] hover:text-[#FF8066] transition-colors"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#241B2D] text-[#B2A0B8] hover:border-[#FF8066]/45 hover:text-[#FFF1EB] cursor-pointer"
                >
                  {copiedEmail ? (
                    <Check className="h-3.5 w-3.5 text-[#34D399]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3.5 rounded-xl border border-white/[0.07] bg-[#16111F]/85 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-[#F4E4DF]">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#84718B]">
                    Phone
                  </p>
                  <a
                    href={`tel:${PROFILE.phone.replace(/[^+\d]/g, '')}`}
                    className="mt-0.5 block text-sm font-medium text-[#FFF1EB] hover:text-[#FF8066] transition-colors"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-3.5 rounded-xl border border-white/[0.07] bg-[#16111F]/85 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-[#F4E4DF]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#84718B]">
                    Location
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#FFF1EB]">{PROFILE.location}</p>
                </div>
              </div>

              {/* Social Links */}
              <div className="pt-2">
                <p className="mb-3 font-mono text-xs uppercase tracking-wider text-[#84718B]">
                  Connect Online
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={PROFILE.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-obsidian inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold"
                  >
                    <Github className="h-4 w-4 text-[#F4E4DF]" />
                    <span>GitHub</span>
                  </a>

                  <a
                    href={PROFILE.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    title={
                      PROFILE.socials.linkedinIsPlaceholder
                        ? 'Editable placeholder — update PROFILE.socials.linkedin in src/data/portfolioData.ts'
                        : 'LinkedIn Profile'
                    }
                    className="btn-obsidian inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold"
                  >
                    <Linkedin className="h-4 w-4 text-[#F4E4DF]" />
                    <span>LinkedIn</span>
                  </a>

                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="btn-obsidian inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold"
                  >
                    <Mail className="h-4 w-4 text-[#FF8066]" />
                    <span>Email</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Form Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: prefersReducedMotion ? 0 : 0.08 }}
            className="glass-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <form
              name="contact"
              data-netlify={useNetlifyForms ? 'true' : undefined}
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs font-medium text-[#F4E4DF]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={values.name}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full rounded-xl border border-white/[0.08] bg-[#16111F]/85 px-4 py-3 text-sm text-[#FFF1EB] placeholder:text-[#84718B] focus:border-[#FF8066]/50 focus:outline-none focus:ring-2 focus:ring-[#C084FC]/15"
                  />
                  {errors.name ? (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-xs font-medium text-[#F4E4DF]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={values.email}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full rounded-xl border border-white/[0.08] bg-[#16111F]/85 px-4 py-3 text-sm text-[#FFF1EB] placeholder:text-[#84718B] focus:border-[#FF8066]/50 focus:outline-none focus:ring-2 focus:ring-[#C084FC]/15"
                  />
                  {errors.email ? (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono text-xs font-medium text-[#F4E4DF]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={values.subject}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, subject: e.target.value }));
                    if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                  }}
                  placeholder="Full-Stack Software Engineering Role or Project Inquiry"
                  aria-invalid={Boolean(errors.subject)}
                  className="w-full rounded-xl border border-white/[0.08] bg-[#16111F]/85 px-4 py-3 text-sm text-[#FFF1EB] placeholder:text-[#84718B] focus:border-[#FF8066]/50 focus:outline-none focus:ring-2 focus:ring-[#C084FC]/15"
                />
                {errors.subject ? (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs font-medium text-[#F4E4DF]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Tell me about your team, opportunity, or project..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full resize-y rounded-xl border border-white/[0.08] bg-[#16111F]/85 px-4 py-3 text-sm text-[#FFF1EB] placeholder:text-[#84718B] focus:border-[#FF8066]/50 focus:outline-none focus:ring-2 focus:ring-[#C084FC]/15"
                />
                {errors.message ? (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                ) : null}
              </div>

              {status.type === 'success' ? (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-[#34D399]/35 bg-[#34D399]/10 p-3.5 text-xs text-[#34D399]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#34D399]" />
                  <span>{status.text}</span>
                </div>
              ) : null}

              {status.type === 'error' ? (
                <div
                  role="alert"
                  className="rounded-xl border border-amber-400/30 bg-amber-500/10 p-4 text-xs text-amber-100 space-y-2.5"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                    <span>{status.text}</span>
                  </div>
                  {status.mailtoUrl ? (
                    <div>
                      <a
                        href={status.mailtoUrl}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300/35 bg-amber-400/15 px-3 py-1.5 font-semibold text-amber-100 hover:bg-amber-400/25"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Open in Email Client</span>
                      </a>
                    </div>
                  ) : null}
                </div>
              ) : null}

              <MagneticButton className="w-full sm:w-auto">
                <button
                  type="submit"
                  disabled={status.type === 'submitting'}
                  className="btn-platinum inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>{status.type === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                </button>
              </MagneticButton>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
