import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Info,
  Linkedin,
  Mail,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import { SectionHeader } from './SectionHeader';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function Contact() {
  const { ref, isVisible } = useReveal();
  const [copied, setCopied] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard API is unavailable
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) {
      next.name = 'Please enter your name.';
    }
    if (!email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = 'Please enter a brief message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setPreparedMailto(null);
      return;
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    );
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setPreparedMailto(mailtoUrl);
  };

  return (
    <section id="contact" className="bg-white py-20 sm:py-24">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-container px-5 sm:px-8 ${isVisible ? 'is-visible' : ''}`}
      >
        <SectionHeader
          index="08"
          label="Contact"
          title="Let's Connect."
          description="I'm always interested in connecting with people, exploring opportunities and discussing technology."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Direct Contact Channels */}
          <div className="space-y-4 lg:col-span-5">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-card transition-all duration-200 hover:border-accent-border hover:shadow-card-hover"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-surface-soft text-slate-700 transition-colors group-hover:border-accent-border group-hover:bg-accent-soft group-hover:text-accent">
                  <Linkedin className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-slate-500">
                    LinkedIn
                  </p>
                  <p className="mt-0.5 truncate text-sm font-semibold text-ink">
                    Navya Rajan
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-[18px] w-[18px] shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-card transition-all duration-200 hover:border-accent-border hover:shadow-card-hover"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-surface-soft text-slate-700 transition-colors group-hover:border-accent-border group-hover:bg-accent-soft group-hover:text-accent">
                  <Github className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-slate-500">
                    GitHub
                  </p>
                  <p className="mt-0.5 truncate text-sm font-semibold text-ink">
                    navya-codenest
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-[18px] w-[18px] shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
            </a>

            <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-card transition-all duration-200 hover:border-accent-border hover:shadow-card-hover">
              <a
                href={`mailto:${PROFILE.email}`}
                className="group flex min-w-0 flex-1 items-center gap-4"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-surface-soft text-slate-700 transition-colors group-hover:border-accent-border group-hover:bg-accent-soft group-hover:text-accent">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-slate-500">
                    Email
                  </p>
                  <p className="mt-0.5 truncate text-sm font-semibold text-ink transition-colors group-hover:text-accent">
                    {PROFILE.email}
                  </p>
                </div>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-surface-soft px-2.5 text-xs font-medium text-slate-600 transition-colors hover:border-slate-300 hover:text-ink"
                aria-label="Copy email address"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    <span className="text-emerald-700">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Contact Form (transparent about no backend email service) */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200/90 bg-surface-soft p-6 sm:p-8">
              <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-3.5 text-xs leading-relaxed text-slate-600">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>
                  <strong className="font-semibold text-ink">Email service not yet configured.</strong>{' '}
                  This form validates your message and prepares a pre-filled email draft in your default mail client. Direct email delivery requires connecting a backend or email service (such as Formspree, Resend, or EmailJS).
                </span>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-medium text-ink"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Your name"
                      autoComplete="name"
                      className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15 ${
                        errors.name ? 'border-red-400' : 'border-slate-200'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-medium text-ink"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="you@example.com"
                      autoComplete="email"
                      className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15 ${
                        errors.email ? 'border-red-400' : 'border-slate-200'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium text-ink"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Write a brief message about an opportunity, project, or collaboration..."
                    className={`w-full resize-y rounded-lg border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15 ${
                      errors.message ? 'border-red-400' : 'border-slate-200'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-ink px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-accent"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Prepare Email Draft</span>
                  </button>

                  {preparedMailto && (
                    <a
                      href={preparedMailto}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-accent-border bg-accent-soft px-4 py-2.5 text-sm font-medium text-accent transition-colors hover:bg-blue-100/70"
                    >
                      <span>Open in Email Client</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>

                {preparedMailto && (
                  <p className="text-xs leading-relaxed text-slate-600">
                    Your draft is ready. Click <strong className="font-semibold text-ink">Open in Email Client</strong> to send it directly to{' '}
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="font-medium text-accent underline underline-offset-2"
                    >
                      {PROFILE.email}
                    </a>{' '}
                    — this site does not transmit form data to a server.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
