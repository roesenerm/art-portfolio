import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../data/site';

interface ContactProps {
  inquirySubject: string;
  inquiryNonce: number;
  onClearInquiry: () => void;
}

type SubmitState = 'idle' | 'submitting' | 'success' | 'preview' | 'error';

export function Contact({
  inquirySubject,
  inquiryNonce,
  onClearInquiry,
}: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(inquirySubject);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<SubmitState>('idle');
  const [errorDetail, setErrorDetail] = useState('');

  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inquiryNonce === 0) return;
    setSubject(inquirySubject);
    setStatus('idle');
    setErrorDetail('');
    const timer = window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 550);
    return () => window.clearTimeout(timer);
  }, [inquirySubject, inquiryNonce]);

  const buildMailtoHref = () => {
    const mailSubject = subject.trim() || 'Studio Inquiry';
    const bodyLines = [
      name.trim() ? `Name: ${name.trim()}` : '',
      email.trim() ? `Email: ${email.trim()}` : '',
      '',
      message.trim(),
    ]
      .filter((line, idx, arr) => !(line === '' && idx === 0 && arr.length === 2))
      .join('\n');

    const params = new URLSearchParams({
      subject: mailSubject,
      body: bodyLines,
    });
    return `mailto:${siteConfig.email}?${params.toString()}`;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('submitting');
    setErrorDetail('');

    const isPlaceholderEndpoint =
      siteConfig.formEndpoint.includes('YOUR_FORM_ID') ||
      siteConfig.formEndpoint.trim() === '';

    if (isPlaceholderEndpoint) {
      setStatus('preview');
      return;
    }

    try {
      const response = await fetch(siteConfig.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          subject: subject || 'General Inquiry',
          message,
        }),
      });

      if (!response.ok) {
        throw new Error('The inquiry service returned an unexpected response.');
      }

      setStatus('success');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      onClearInquiry();
    } catch (err) {
      setStatus('error');
      setErrorDetail(
        err instanceof Error
          ? err.message
          : 'Unable to send right now. Please use the direct email link below.'
      );
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-[1440px] scroll-mt-20 border-t border-hairline px-6 py-24 sm:px-10 sm:py-32 lg:px-14"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Intro & Direct Email Fallback */}
        <div className="lg:col-span-5">
          <p className="text-[11px] uppercase tracking-[0.14em] text-ink-faint">
            Inquiries
          </p>
          <h2
            id="contact-heading"
            className="mt-2 font-serif text-3xl sm:text-4xl font-normal text-ink"
          >
            Contact
          </h2>
          <p className="mt-5 max-w-md text-sm sm:text-[15px] leading-[1.8] text-ink-muted">
            For inquiries regarding available works, custom surfboard art
            commissions, exhibitions, or private studio visits, send a note
            using the form or write directly.
          </p>

          <div className="mt-10 border-t border-hairline pt-6">
            <p className="text-[11px] uppercase tracking-[0.12em] text-ink-faint">
              Direct Email
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="group mt-2 inline-flex items-center gap-1.5 font-serif text-xl text-ink transition-opacity hover:opacity-75"
            >
              <span>{siteConfig.email}</span>
              <ArrowUpRight className="h-4 w-4 stroke-[1.5] text-ink-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
            </a>
          </div>
        </div>

        {/* Minimalist Inquiry Form */}
        <div className="lg:col-span-6 lg:col-start-7">
          <form onSubmit={handleSubmit} className="space-y-8" noValidate={false}>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[11px] uppercase tracking-[0.12em] text-ink-faint"
                >
                  Name
                </label>
                <input
                  ref={nameInputRef}
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-2 w-full border-b border-hairline bg-transparent py-2.5 text-sm text-ink placeholder:text-ink-faint/70 focus:border-ink focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[11px] uppercase tracking-[0.12em] text-ink-faint"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-2 w-full border-b border-hairline bg-transparent py-2.5 text-sm text-ink placeholder:text-ink-faint/70 focus:border-ink focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between gap-4">
                <label
                  htmlFor="contact-subject"
                  className="block text-[11px] uppercase tracking-[0.12em] text-ink-faint"
                >
                  Subject / Artwork
                </label>
                {subject && (
                  <button
                    type="button"
                    onClick={() => {
                      setSubject('');
                      onClearInquiry();
                    }}
                    className="cursor-pointer text-[11px] text-ink-faint underline-offset-4 hover:text-ink hover:underline"
                  >
                    Clear
                  </button>
                )}
              </div>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Piece title, commission, or general inquiry"
                className="mt-2 w-full border-b border-hairline bg-transparent py-2.5 text-sm text-ink placeholder:text-ink-faint/70 focus:border-ink focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-[11px] uppercase tracking-[0.12em] text-ink-faint"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share a note regarding pricing, shipping, framing, or a custom commission..."
                className="mt-2 w-full resize-y border-b border-hairline bg-transparent py-2.5 text-sm leading-relaxed text-ink placeholder:text-ink-faint/70 focus:border-ink focus:outline-none transition-colors"
              />
            </div>

            <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex cursor-pointer items-center justify-center bg-ink px-8 py-3.5 text-[11px] uppercase tracking-[0.15em] text-paper transition-colors hover:bg-ink/85 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {status === 'submitting' ? 'Sending…' : 'Send Inquiry'}
              </button>

              <a
                href={buildMailtoHref()}
                className="text-xs text-ink-faint underline-offset-4 transition-colors hover:text-ink hover:underline"
              >
                Or open in your email client
              </a>
            </div>

            {status === 'success' && (
              <p
                role="status"
                className="border-l-2 border-status-available pl-4 text-sm text-ink-muted"
              >
                Thank you—your inquiry has been received. I will respond shortly.
              </p>
            )}

            {status === 'preview' && (
              <div
                role="status"
                className="border-l-2 border-ink/40 pl-4 text-sm leading-relaxed text-ink-muted"
              >
                <p>
                  Form endpoint is currently set to the placeholder URL in{' '}
                  <code className="text-xs text-ink">src/data/site.ts</code>. Add
                  your Formspree or Web3Forms ID to enable direct submissions, or{' '}
                  <a
                    href={buildMailtoHref()}
                    className="text-ink underline underline-offset-4"
                  >
                    send this message via email
                  </a>
                  .
                </p>
              </div>
            )}

            {status === 'error' && (
              <p
                role="alert"
                className="border-l-2 border-status-sold pl-4 text-sm text-ink-muted"
              >
                {errorDetail}{' '}
                <a
                  href={buildMailtoHref()}
                  className="text-ink underline underline-offset-4"
                >
                  Open in email client
                </a>
                .
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
