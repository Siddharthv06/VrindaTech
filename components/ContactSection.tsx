import { useState } from 'react';
import type {
  ContactApiResponse,
  ContactFormValues,
  ProjectNeed,
} from '@/types';

const NEED_OPTIONS: { value: ProjectNeed; label: string }[] = [
  { value: 'website', label: 'Website & UI/UX' },
  { value: 'ecommerce', label: 'E-commerce' },
  { value: 'web-app', label: 'SEO, Local SEO & GEO' },
  { value: 'redesign', label: 'Google Ads & Social Channels' },
  { value: 'advice', label: 'Full Design + Growth' },
];

const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'hello@vrindatech.com';
const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+917700920633';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  business: '',
  email: '',
  phone: '',
  message: '',
  needs: [],
};

export default function ContactSection() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof ContactFormValues, string>>
  >({});
  const [status, setStatus] = useState<
    'idle' | 'submitting' | 'success' | 'unconfigured' | 'error'
  >('idle');
  const [feedback, setFeedback] = useState('');

  const toggleNeed = (need: ProjectNeed) => {
    setValues((prev) => ({
      ...prev,
      needs: prev.needs.includes(need)
        ? prev.needs.filter((n) => n !== need)
        : [...prev.needs, need],
    }));
  };

  const validateClient = () => {
    const errors: Partial<Record<keyof ContactFormValues, string>> = {};
    if (values.name.trim().length < 2) {
      errors.name = 'Please add your name.';
    }
    if (!EMAIL_PATTERN.test(values.email.trim())) {
      errors.email = 'Please add a valid email address.';
    }
    if (values.message.trim().length < 5) {
      errors.message = 'Please tell us briefly what you want the web to do for you.';
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback('');

    if (!validateClient()) {
      setStatus('error');
      setFeedback('Add your name, email, and a short brief to send.');
      return;
    }

    setStatus('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const data = (await response.json()) as ContactApiResponse;

      if (response.ok && data.ok) {
        setStatus('success');
        setFeedback(data.message);
        setValues(INITIAL_VALUES);
        setFieldErrors({});
        return;
      }

      if (data.fieldErrors) {
        setFieldErrors(data.fieldErrors);
      }

      if (!data.configured) {
        setStatus('unconfigured');
        setFeedback(data.message);
        return;
      }

      setStatus('error');
      setFeedback(data.message || "Couldn't send — try WhatsApp");
    } catch {
      setStatus('error');
      setFeedback("Couldn't send — try WhatsApp");
    }
  };

  const whatsappDigits = WHATSAPP_NUMBER.replace(/\D/g, '');
  const isSubmitting = status === 'submitting';

  return (
    <section className="section section--dark close" id="start">
      <div className="wrap">
        <div className="shead" style={{ maxWidth: 'none' }}>
          <p className="eyebrow">Let&apos;s build</p>
          <h2>
            Let&apos;s build a website that really works{' '}
            <span className="serif coral">for you.</span>
          </h2>
          <p className="lead">
            Tell us about your business and what you want the web to do for it. We&apos;ll come back with a clear, honest plan &mdash; no jargon, no obligation &mdash; and the enquiry targets we&apos;ll hold ourselves to.
          </p>
          <div className="price-tag">
            <span className="price-tag__dot" />
            Projects start at <b>&#8377;25,000</b> &middot; clear quote, no obligation
          </div>
        </div>

        <form className="form" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="n">
              Your name <span className="coral">*</span>
            </label>
            <input
              id="n"
              name="name"
              required
              disabled={isSubmitting}
              value={values.name}
              onChange={(e) => {
                setValues((p) => ({ ...p, name: e.target.value }));
                if (fieldErrors.name) setFieldErrors((p) => ({ ...p, name: undefined }));
              }}
              aria-invalid={Boolean(fieldErrors.name)}
            />
            {fieldErrors.name && (
              <span role="alert" style={{ color: '#fca5a5', fontSize: 12 }}>
                {fieldErrors.name}
              </span>
            )}
          </div>

          <div className="field">
            <label htmlFor="b">Business</label>
            <input
              id="b"
              name="business"
              disabled={isSubmitting}
              value={values.business}
              onChange={(e) => setValues((p) => ({ ...p, business: e.target.value }))}
            />
          </div>

          <div className="field">
            <label htmlFor="e">
              Email <span className="coral">*</span>
            </label>
            <input
              id="e"
              type="email"
              name="email"
              required
              disabled={isSubmitting}
              value={values.email}
              onChange={(e) => {
                setValues((p) => ({ ...p, email: e.target.value }));
                if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: undefined }));
              }}
              aria-invalid={Boolean(fieldErrors.email)}
            />
            {fieldErrors.email && (
              <span role="alert" style={{ color: '#fca5a5', fontSize: 12 }}>
                {fieldErrors.email}
              </span>
            )}
          </div>

          <div className="field">
            <label htmlFor="p">Phone / WhatsApp</label>
            <input
              id="p"
              name="phone"
              disabled={isSubmitting}
              value={values.phone}
              onChange={(e) => setValues((p) => ({ ...p, phone: e.target.value }))}
            />
          </div>

          <div className="field field--full">
            <label htmlFor="m">
              What do you want the web to do for you? <span className="coral">*</span>
            </label>
            <textarea
              id="m"
              name="message"
              required
              disabled={isSubmitting}
              value={values.message}
              onChange={(e) => {
                setValues((p) => ({ ...p, message: e.target.value }));
                if (fieldErrors.message) {
                  setFieldErrors((p) => ({ ...p, message: undefined }));
                }
              }}
              aria-invalid={Boolean(fieldErrors.message)}
            />
            {fieldErrors.message && (
              <span role="alert" style={{ color: '#fca5a5', fontSize: 12 }}>
                {fieldErrors.message}
              </span>
            )}
          </div>

          <div className="checks" role="group" aria-label="Project type">
            {NEED_OPTIONS.map((opt) => (
              <label key={opt.value} className="check">
                <input
                  type="checkbox"
                  name="need"
                  value={opt.value}
                  disabled={isSubmitting}
                  checked={values.needs.includes(opt.value)}
                  onChange={() => toggleNeed(opt.value)}
                />
                {opt.label}
              </label>
            ))}
          </div>

          {feedback && (
            <div
              className="field--full"
              role="status"
              aria-live="polite"
              style={{
                padding: '12px 16px',
                borderRadius: 10,
                fontSize: 14,
                background:
                  status === 'success'
                    ? 'rgba(22, 163, 74, 0.16)'
                    : 'rgba(240, 196, 108, 0.14)',
                border:
                  status === 'success'
                    ? '1px solid rgba(34, 197, 94, 0.45)'
                    : '1px solid rgba(240, 196, 108, 0.45)',
                color: '#FBF7F0',
              }}
            >
              {feedback}
            </div>
          )}

          <div className="form__foot">
            <button
              className="btn"
              type="submit"
              disabled={isSubmitting}
              style={
                status === 'success'
                  ? { background: '#16A34A', boxShadow: 'none' }
                  : undefined
              }
            >
              {isSubmitting
                ? 'Sending…'
                : status === 'success'
                  ? "Sent ✓ — we'll reply soon"
                  : 'Send brief'}
            </button>

            <div className="form__alt">
              <a
                className="wa-btn"
                href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
                  "Hi Vrinda Tech Digital Solutions, I'd like to discuss a website or web app"
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with us on WhatsApp"
              >
                <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                  <path d="M16 3C9.4 3 4 8.4 4 15c0 2.1.6 4.2 1.6 6L4 29l8.2-1.6c1.7.9 3.7 1.4 5.8 1.4 6.6 0 12-5.4 12-12S22.6 3 16 3zm0 21.9c-1.8 0-3.6-.5-5.1-1.4l-.4-.2-4.9 1 1-4.8-.3-.4A9.9 9.9 0 0 1 6.1 15c0-5.5 4.4-9.9 9.9-9.9s9.9 4.4 9.9 9.9-4.4 9.9-9.9 9.9zm5.4-7.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.3 5.2 4.6.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.3z" />
                </svg>
                WhatsApp us
              </a>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
