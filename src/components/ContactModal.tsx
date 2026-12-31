import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';

const PROJECT_TYPES = ['Full-Stack App', 'Frontend / React', 'E-Commerce', 'Other'] as const;

export function ContactModal({ onClose }: { onClose: () => void }) {
  const [projectType, setProjectType] = useState<string>('Full-Stack App');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;

    setStatus('sending');
    setErrorMsg('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          projectType,
          message: message.trim(),
        }),
      });

      if (!res.ok) {
        throw new Error('Server email delivery unavailable');
      }

      setStatus('sent');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
      setErrorMsg('Direct send unavailable here — opening mail app instead.');
      const subject = encodeURIComponent(
        `[${projectType}] Project Inquiry from ${name.trim() || 'Client'}`
      );
      const body = encodeURIComponent(
        `${message.trim()}\n\nType: ${projectType}\nFrom: ${name.trim() || 'Visitor'} (${email.trim() || 'No email provided'})`
      );
      window.location.href = `mailto:${PORTFOLIO_CONFIG.email}?subject=${subject}&body=${body}`;
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PORTFOLIO_CONFIG.email}`;
    }
  };

  return (
    <motion.div
      className="contact-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Start a project"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        className="contact-sheet"
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 280, damping: 26 }}
      >
        <div className="contact-sheet__bar">
          <div className="macos-lights">
            <button
              type="button"
              className="macos-light macos-light--close"
              onClick={onClose}
              aria-label="Close contact form"
            />
            <span className="macos-light macos-light--min" aria-hidden="true" />
            <span className="macos-light macos-light--max" aria-hidden="true" />
          </div>
          <span className="contact-sheet__title">Start a project</span>
          <button type="button" className="macos-bar__esc" onClick={onClose}>
            Esc
          </button>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-form__head">
            <h2>Tell me what you&apos;re building.</h2>
            <p>I reply within 24 hours from Dharan, Nepal.</p>
          </div>

          <div className="contact-types" role="group" aria-label="Project type">
            {PROJECT_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                className={`contact-type-chip${projectType === type ? ' is-active' : ''}`}
                onClick={() => setProjectType(type)}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="contact-fields">
            <label className="contact-field">
              <span>Name</span>
              <input
                type="text"
                required
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>

            <label className="contact-field">
              <span>Email</span>
              <input
                type="email"
                required
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>

            <label className="contact-field">
              <span>Project details</span>
              <textarea
                rows={3}
                required
                placeholder="Timeline, scope, or role you're hiring for..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </label>
          </div>

          {errorMsg && <p className="contact-error">{errorMsg}</p>}

          <div className="contact-form__foot">
            <button
              type="submit"
              className="mac-btn mac-btn--primary"
              disabled={status === 'sending'}
            >
              {status === 'sending'
                ? 'Sending…'
                : status === 'sent'
                  ? 'Message sent ✓'
                  : 'Send inquiry ↗'}
            </button>

            <button
              type="button"
              className="contact-copy-btn"
              onClick={handleCopyEmail}
            >
              {copied ? 'Email copied!' : PORTFOLIO_CONFIG.email}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}
