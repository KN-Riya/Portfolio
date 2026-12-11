import { useState, type FormEvent } from 'react';
import { Check, Copy, Mail, Phone, Send } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

type FeedbackState =
  | { type: 'idle' }
  | { type: 'error'; message: string }
  | { type: 'success'; message: string; composedBody: string; subject: string };

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [feedback, setFeedback] = useState<FeedbackState>({ type: 'idle' });
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | 'draft' | null>(null);

  const copyValue = async (text: string, field: 'email' | 'phone' | 'draft') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      setFeedback({
        type: 'error',
        message: 'Please complete your name, email, subject, and message before sending.',
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setFeedback({
        type: 'error',
        message: 'Please enter a valid email address.',
      });
      return;
    }

    const composedBody = `From: ${trimmedName} (${trimmedEmail})\n\n${trimmedMessage}`;
    const mailtoUrl = `mailto:${PORTFOLIO_DATA.contact.email}?subject=${encodeURIComponent(
      trimmedSubject,
    )}&body=${encodeURIComponent(composedBody)}`;

    setFeedback({
      type: 'success',
      message: `Thank you, ${trimmedName}. Your message is ready to send to ${PORTFOLIO_DATA.contact.email}.`,
      composedBody,
      subject: trimmedSubject,
    });

    window.location.href = mailtoUrl;
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <section id="contact" className="py-16 bg-light-surface-container-low">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-[28px] leading-[34px] tracking-[-0.2px] md:text-[36px] md:leading-[42px] md:tracking-[-0.25px] font-semibold text-light-on-surface">
              Get in Touch
            </h2>
            <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant text-pretty">
              {PORTFOLIO_DATA.contact.availability}
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 flex items-center justify-between gap-4 transition-colors duration-150 ease-out hover:bg-light-surface-container">
              <a
                href={`mailto:${PORTFOLIO_DATA.contact.email}`}
                className="flex flex-col gap-1 min-w-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded"
              >
                <span className="flex items-center gap-2 font-title text-[16px] leading-[24px] font-semibold tracking-[0.1px] text-light-on-surface">
                  <Mail className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
                  <span>Email</span>
                </span>
                <span className="font-body text-[15px] leading-[24px] text-light-on-surface-variant truncate">
                  {PORTFOLIO_DATA.contact.email}
                </span>
              </a>
              <button
                type="button"
                onClick={() => copyValue(PORTFOLIO_DATA.contact.email, 'email')}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant font-label text-[12px] leading-[16px] font-semibold hover:border-light-primary hover:text-light-primary transition-colors duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                {copiedField === 'email' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-light-primary" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 flex items-center justify-between gap-4 transition-colors duration-150 ease-out hover:bg-light-surface-container">
              <a
                href={`tel:${PORTFOLIO_DATA.contact.phone}`}
                className="flex flex-col gap-1 min-w-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded"
              >
                <span className="flex items-center gap-2 font-title text-[16px] leading-[24px] font-semibold tracking-[0.1px] text-light-on-surface">
                  <Phone className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
                  <span>Phone</span>
                </span>
                <span className="font-mono text-[13px] leading-[18px] font-medium text-light-on-surface-variant tabular-nums">
                  {PORTFOLIO_DATA.contact.phone}
                </span>
              </a>
              <button
                type="button"
                onClick={() => copyValue(PORTFOLIO_DATA.contact.phone, 'phone')}
                aria-label="Copy phone number"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant font-label text-[12px] leading-[16px] font-semibold hover:border-light-primary hover:text-light-primary transition-colors duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                {copiedField === 'phone' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-light-primary" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1 w-full">
                <span className="font-label text-[12px] leading-[16px] font-semibold tracking-[0.25px] text-light-on-surface">
                  Name
                </span>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full rounded px-4 py-2.5 bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant font-body text-[15px] leading-[24px] transition-colors duration-150 ease-out focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1 w-full">
                <span className="font-label text-[12px] leading-[16px] font-semibold tracking-[0.25px] text-light-on-surface">
                  Email
                </span>
                <div className="relative flex items-center">
                  <Mail
                    className="w-4 h-4 absolute left-3 text-light-on-surface-variant pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    inputMode="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full rounded pl-10 pr-4 py-2.5 bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant font-body text-[15px] leading-[24px] transition-colors duration-150 ease-out focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                </div>
              </label>
            </div>

            <label className="flex flex-col gap-1 w-full">
              <span className="font-label text-[12px] leading-[16px] font-semibold tracking-[0.25px] text-light-on-surface">
                Subject
              </span>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="How can we collaborate?"
                className="w-full rounded px-4 py-2.5 bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant font-body text-[15px] leading-[24px] transition-colors duration-150 ease-out focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1 w-full">
              <span className="font-label text-[12px] leading-[16px] font-semibold tracking-[0.25px] text-light-on-surface">
                Message
              </span>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message here..."
                className="w-full rounded px-4 py-2.5 bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant font-body text-[15px] leading-[24px] transition-colors duration-150 ease-out focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              />
            </label>

            {feedback.type !== 'idle' && (
              <div
                role="status"
                className={`rounded-md p-4 font-body text-[13px] leading-[20px] flex flex-wrap items-center justify-between gap-3 ${
                  feedback.type === 'error'
                    ? 'bg-light-error-container text-light-on-error-container'
                    : 'bg-light-secondary-container text-light-on-secondary-container'
                }`}
              >
                <span>{feedback.message}</span>
                {feedback.type === 'success' && (
                  <button
                    type="button"
                    onClick={() =>
                      copyValue(
                        `Subject: ${feedback.subject}\n\n${feedback.composedBody}`,
                        'draft',
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-light-surface-container-lowest text-light-primary font-label text-[12px] font-semibold whitespace-nowrap shrink-0 cursor-pointer hover:bg-light-surface"
                  >
                    {copiedField === 'draft' ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Draft Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy Draft</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            )}

            <div className="pt-1">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-light-primary text-light-on-primary font-label text-[14px] leading-[20px] font-semibold tracking-[0.15px] transition-colors duration-150 ease-out hover:bg-light-primary-container whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Send Message</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
