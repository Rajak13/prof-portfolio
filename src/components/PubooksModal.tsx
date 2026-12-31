import { useEffect } from 'react';
import { motion } from 'motion/react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';

export function PubooksModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <motion.div
      className="contact-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Open Pubooks"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        className="quicklook-win"
        initial={{ opacity: 0, scale: 0.94, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 10 }}
        transition={{ type: 'spring', stiffness: 280, damping: 26 }}
      >
        <div className="contact-sheet__bar">
          <div className="macos-lights">
            <button
              type="button"
              className="macos-light macos-light--close"
              onClick={onClose}
              aria-label="Cancel"
            />
            <span className="macos-light macos-light--min" />
            <span className="macos-light macos-light--max" />
          </div>
          <span className="contact-sheet__title">Pubooks</span>
          <button type="button" className="macos-bar__esc" onClick={onClose}>
            Esc
          </button>
        </div>

        <div className="quicklook-win__body">
          <span className="quicklook-win__kicker" style={{ color: '#4DA1FF' }}>
            External Site
          </span>
          <p className="quicklook-win__text">
            Would you like to visit <strong>Pubooks</strong>, my book review platform?
          </p>
          <div className="pubooks-modal__actions">
            <button type="button" className="mac-btn mac-btn--ghost" onClick={onClose}>
              Stay here
            </button>
            <a
              href={PORTFOLIO_CONFIG.pubooksUrl}
              target="_blank"
              rel="noreferrer"
              className="mac-btn mac-btn--primary"
              onClick={onClose}
            >
              Visit Pubooks ↗
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
