import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';

type ContactChannel = 'mail' | 'instagram' | 'linkedin';

export function AboutView({ accentColor }: { accentColor: string }) {
  const [channel, setChannel] = useState<ContactChannel>('mail');
  const [direction, setDirection] = useState<1 | -1>(1);
  const [name, setName] = useState('');
  const [fromEmail, setFromEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const channels: { id: ContactChannel; label: string }[] = [
    { id: 'mail', label: 'Mail' },
    { id: 'instagram', label: 'Instagram' },
    { id: 'linkedin', label: 'LinkedIn' },
  ];

  const handleSwitch = (next: ContactChannel) => {
    if (next === channel) return;
    const prevIdx = channels.findIndex((c) => c.id === channel);
    const nextIdx = channels.findIndex((c) => c.id === next);
    setDirection(nextIdx > prevIdx ? 1 : -1);
    setChannel(next);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || 'Recruiter'}`
    );
    const body = encodeURIComponent(
      `${message.trim()}\n\nFrom: ${name.trim() || 'Visitor'} (${fromEmail.trim() || 'No email provided'})`
    );
    window.location.href = `mailto:${PORTFOLIO_CONFIG.email}?subject=${subject}&body=${body}`;
    setSent(true);
    window.setTimeout(() => setSent(false), 3000);
  };

  return (
    <div className="about-split">
      {/* Left: Open to Opportunities */}
      <div className="about-left">
        <span className="section-page__eyebrow" style={{ color: '#9a7408' }}>
          05 / About
        </span>
        <h1 className="about-title">Open to new opportunities.</h1>
        <p className="about-lead">{PORTFOLIO_CONFIG.bio}</p>
        <p className="about-lead">
          I practice core JavaScript and problem-solving every day, and I am looking for a junior full-stack role where I can ship reliable products with an engineering team.
        </p>

        <dl className="about-meta">
          <div className="about-meta__row">
            <dt>Location</dt>
            <dd>{PORTFOLIO_CONFIG.location}</dd>
          </div>
          <div className="about-meta__row">
            <dt>Phone</dt>
            <dd>{PORTFOLIO_CONFIG.phone}</dd>
          </div>
          <div className="about-meta__row">
            <dt>Email</dt>
            <dd>{PORTFOLIO_CONFIG.email}</dd>
          </div>
        </dl>
      </div>

      {/* Right: Contact via + Side-to-Side Switcher */}
      <div className="about-right">
        <div className="about-contact-head">
          <span className="about-contact-label">Contact via</span>
          <div className="about-tabs" role="tablist" aria-label="Contact options">
            {channels.map((ch) => {
              const isActive = ch.id === channel;
              return (
                <button
                  key={ch.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`about-tab${isActive ? ' is-active' : ''}`}
                  style={isActive ? { borderColor: accentColor } : undefined}
                  onClick={() => handleSwitch(ch.id)}
                >
                  {ch.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="about-stage">
          <AnimatePresence mode="wait" custom={direction}>
            {channel === 'mail' && (
              <motion.form
                key="mail"
                className="about-form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0, x: direction * 56, rotateY: direction * 8 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                exit={{ opacity: 0, x: direction * -56, rotateY: direction * -8 }}
                transition={{ type: 'spring', stiffness: 240, damping: 24 }}
              >
                <div className="about-field">
                  <label htmlFor="contact-name">Your name</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Alex Morgan"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="about-field">
                  <label htmlFor="contact-email">Your email</label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="alex@company.com"
                    value={fromEmail}
                    onChange={(e) => setFromEmail(e.target.value)}
                  />
                </div>

                <div className="about-field">
                  <label htmlFor="contact-msg">Message</label>
                  <textarea
                    id="contact-msg"
                    rows={3}
                    required
                    placeholder="Tell me about the role or project..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                <button type="submit" className="about-submit">
                  <span>{sent ? 'Opening your mail client...' : 'Send message'}</span>
                  <span aria-hidden="true">→</span>
                </button>
              </motion.form>
            )}

            {channel === 'instagram' && (
              <motion.div
                key="instagram"
                className="about-channel"
                initial={{ opacity: 0, x: direction * 56, rotateY: direction * 8 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                exit={{ opacity: 0, x: direction * -56, rotateY: direction * -8 }}
                transition={{ type: 'spring', stiffness: 240, damping: 24 }}
              >
                <span className="about-channel__handle">@abdul.razzaq.01013</span>
                <p className="about-channel__desc">
                  Prefer a quick message? Send a direct message on Instagram and I will get back to you promptly.
                </p>
                <a
                  href="https://www.instagram.com/abdul.razzaq.01013/"
                  target="_blank"
                  rel="noreferrer"
                  className="about-channel__link"
                >
                  Send DM on Instagram ↗
                </a>
              </motion.div>
            )}

            {channel === 'linkedin' && (
              <motion.div
                key="linkedin"
                className="about-channel"
                initial={{ opacity: 0, x: direction * 56, rotateY: direction * 8 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                exit={{ opacity: 0, x: direction * -56, rotateY: direction * -8 }}
                transition={{ type: 'spring', stiffness: 240, damping: 24 }}
              >
                <span className="about-channel__handle">Abdul Razzaq Ansari</span>
                <p className="about-channel__desc">
                  Connect on LinkedIn for full-stack developer roles, technical interviews, and collaboration.
                </p>
                <a
                  href="https://www.linkedin.com/in/abdul-razzaq-ansari-b45b8a397/"
                  target="_blank"
                  rel="noreferrer"
                  className="about-channel__link"
                >
                  Connect on LinkedIn ↗
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
