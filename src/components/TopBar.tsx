import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';

export type ActiveRoute = 'work' | 'about' | 'journals';

export function TopBar({
  route,
  onNavigate,
  onOpenContact,
  onOpenPubooks,
  onOpenResume,
  startLabel = 'Start a project',
}: {
  route: ActiveRoute;
  onNavigate: (next: ActiveRoute) => void;
  onOpenContact: () => void;
  onOpenPubooks: () => void;
  onOpenResume: () => void;
  startLabel?: string;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (next: ActiveRoute) => {
    setMobileOpen(false);
    onNavigate(next);
  };

  return (
    <>
      <header className="mac-topbar">
        <div className="mac-topbar__left">
          <button
            type="button"
            className="mac-brand"
            onClick={() => handleNav('work')}
          >
            {PORTFOLIO_CONFIG.name}
          </button>
          <div className="mac-role">
            <span>{PORTFOLIO_CONFIG.role}</span>
            <span>{PORTFOLIO_CONFIG.locationShort}</span>
          </div>
        </div>

        <nav className="mac-nav" aria-label="Primary navigation">
          <button
            type="button"
            className={`mac-nav__item${route === 'work' ? ' is-active' : ''}`}
            onClick={() => handleNav('work')}
          >
            Work<sup>{PORTFOLIO_CONFIG.folders.length}</sup>
          </button>
          <button
            type="button"
            className={`mac-nav__item${route === 'about' ? ' is-active' : ''}`}
            onClick={() => handleNav('about')}
          >
            About
          </button>
          <button
            type="button"
            className="mac-nav__item mac-nav__external"
            onClick={onOpenPubooks}
          >
            Pubooks <span aria-hidden="true">↗</span>
          </button>
          <button
            type="button"
            className={`mac-nav__item${route === 'journals' ? ' is-active' : ''}`}
            onClick={() => handleNav('journals')}
          >
            Journals
          </button>
        </nav>

        <div className="mac-topbar__right">
          <button
            type="button"
            className="mac-cv-link"
            onClick={onOpenResume}
          >
            CV
          </button>
          <button
            type="button"
            className="mac-start-btn"
            onClick={onOpenContact}
          >
            {startLabel}
          </button>
          <button
            type="button"
            className="mac-menu-toggle"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <line x1="3" y1="8" x2="21" y2="8" />
              <line x1="3" y1="16" x2="21" y2="16" />
            </svg>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="studio-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <div className="studio-menu__top">
              <span className="mac-brand">{PORTFOLIO_CONFIG.name}</span>
              <button
                type="button"
                className="studio-menu__close"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation"
              >
                Close ✕
              </button>
            </div>

            <nav className="studio-menu__links">
              {[
                { num: '01', label: 'Work', action: () => handleNav('work'), active: route === 'work' },
                { num: '02', label: 'About', action: () => handleNav('about'), active: route === 'about' },
                { num: '03', label: 'Journals', action: () => handleNav('journals'), active: route === 'journals' },
              ].map((item, i) => (
                <motion.button
                  key={item.num}
                  type="button"
                  className={`studio-menu__link${item.active ? ' is-active' : ''}`}
                  onClick={item.action}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="studio-menu__num">{item.num}</span>
                  <span className="studio-menu__text">{item.label}</span>
                </motion.button>
              ))}

              <motion.button
                type="button"
                className="studio-menu__link"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenPubooks();
                }}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="studio-menu__num">04</span>
                <span className="studio-menu__text">Pubooks ↗</span>
              </motion.button>

              <motion.button
                type="button"
                className="studio-menu__link"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="studio-menu__num">05</span>
                <span className="studio-menu__text">Resume PDF ↗</span>
              </motion.button>
              <motion.button
                type="button"
                className="studio-menu__link"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenContact();
                }}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="studio-menu__num">06</span>
                <span className="studio-menu__text">{startLabel}</span>
              </motion.button>
            </nav>

            <div className="studio-menu__footer">
              <span>{PORTFOLIO_CONFIG.role}</span>
              <span>{PORTFOLIO_CONFIG.location}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
