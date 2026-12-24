import { useState } from 'react';
import { motion } from 'motion/react';
import { PORTFOLIO_CONFIG, type CardItem } from '../config/portfolio';
import { AboutView } from './AboutView';
import { CareerView } from './CareerView';
import { GridBackground } from './GridBackground';
import { ProjectsView } from './ProjectsView';
import { SkillsView } from './SkillsView';
import { TerracottaDitherFrame } from './TerracottaDitherFrame';

const CARD_ILLUSTRATIONS: Record<string, string> = {
  education: '/cards/illustration-education.svg',
  career: '/cards/illustration-career.svg',
  projects: '/cards/illustration-publication.svg',
  skills: '/cards/illustration-case-study.svg',
  about: '/cards/illustration-about.svg',
};

function AnimatedEducationTimeline({ accentColor }: { accentColor: string }) {
  const items = PORTFOLIO_CONFIG.education;
  // Duplicate items for seamless continuous vertical marquee loop
  const loopItems = [...items, ...items];

  return (
    <div className="edu-marquee-wrap" aria-label="Education timeline">
      <ol className="edu-marquee">
        {loopItems.map((edu, idx) => {
          const isHighlight = idx % items.length === items.length - 1;
          return (
            <li key={`${edu.degree}-${idx}`} className="edu-marquee__item">
              <span className="edu-marquee__year">{edu.period}</span>
              <span
                className="edu-marquee__line"
                style={isHighlight ? { background: accentColor } : undefined}
                aria-hidden="true"
              />
              <div className="edu-marquee__content">
                <span className="edu-marquee__school">{edu.institution}</span>
                <h2 className="edu-marquee__degree">{edu.degree}</h2>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function SectionPage({
  card,
  onSelectSection,
  onBackHome,
}: {
  card: CardItem;
  onSelectSection: (next: CardItem) => void;
  onBackHome: () => void;
}) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="section-page">
      <GridBackground />
      <TerracottaDitherFrame color={card.colorHex} />

      <header className="top-header section-page__header">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-label="Open navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="4" y1="7" x2="20" y2="7" />
            <line x1="4" y1="12" x2="16" y2="12" />
            <line x1="4" y1="17" x2="20" y2="17" />
          </svg>
        </button>

        <button
          type="button"
          className="brand-mark"
          onClick={onBackHome}
          aria-label="Back to Home"
          style={{ cursor: 'pointer' }}
        >
          <img src="/logo.svg" alt="Razzaq" className="brand-mark__logo" />
        </button>

        <nav className="section-nav" aria-label="Portfolio navigation">
          <button type="button" className="section-nav__link" onClick={onBackHome}>
            <span className="section-nav__label">Home</span>
          </button>

          {PORTFOLIO_CONFIG.cards.map((item) => {
            const isActive = item.id === card.id;
            const isHovered = hoveredId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`section-nav__link${isActive ? ' is-active' : ''}`}
                onClick={() => onSelectSection(item)}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <span
                  className={`nav-peek${isHovered ? ' is-visible' : ''}`}
                  aria-hidden="true"
                >
                  <span
                    className="nav-peek__ghost"
                    style={{ background: item.colorHex }}
                  />
                  <span
                    className="nav-peek__card"
                    style={{ background: item.colorHex }}
                  >
                    <img
                      src={CARD_ILLUSTRATIONS[item.id] ?? '/cards/illustration-about.svg'}
                      alt=""
                      width={26}
                      height={26}
                    />
                  </span>
                </span>

                <span className="section-nav__label">{item.title}</span>

                {isActive && (
                  <span className="section-nav__dots" aria-hidden="true">
                    <span className="dot-solid" />
                    <span className="dot-soft" />
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          className="collab-btn"
          onClick={() => {
            window.location.href = `mailto:${PORTFOLIO_CONFIG.email}`;
          }}
        >
          <span>{PORTFOLIO_CONFIG.ctaLabel}</span>
          <span className="collab-btn__circle" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17 17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </span>
        </button>
      </header>

      {mobileMenuOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Navigation menu">
          <button
            type="button"
            className="mobile-drawer__link"
            onClick={() => {
              setMobileMenuOpen(false);
              onBackHome();
            }}
          >
            Home
          </button>
          {PORTFOLIO_CONFIG.cards.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`mobile-drawer__link${item.id === card.id ? ' is-active' : ''}`}
              style={item.id === card.id ? { color: item.colorHex } : undefined}
              onClick={() => {
                setMobileMenuOpen(false);
                onSelectSection(item);
              }}
            >
              <span>{item.number}</span>
              <span>{item.title}</span>
            </button>
          ))}
        </div>
      )}

      <motion.main
        key={card.id}
        className={`section-page__body${card.id === 'education' ? ' is-edu' : ''}${
          card.id === 'career' ? ' is-career' : ''
        }${card.id === 'projects' ? ' is-projects' : ''}${
          card.id === 'skills' ? ' is-skills' : ''
        }${card.id === 'about' ? ' is-about' : ''}`}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 26 }}
      >
        {card.id === 'education' ? (
          <>
            <div className="edu-split">
              <div className="section-page__intro">
                <h1 className="section-page__title">
                  The Foundation Behind My Work
                </h1>
                <p className="section-page__lead">{card.summary}</p>
              </div>

              <AnimatedEducationTimeline accentColor={card.colorHex} />
            </div>

            <div className="edu-panorama">
              <img
                src="/images/iic.png"
                alt="Itahari International College campus"
                className="edu-panorama__img"
              />
            </div>
          </>
        ) : card.id === 'career' ? (
          <CareerView accentColor={card.colorHex} />
        ) : card.id === 'projects' ? (
          <ProjectsView accentColor={card.colorHex} />
        ) : card.id === 'skills' ? (
          <SkillsView accentColor={card.colorHex} />
        ) : (
          <AboutView accentColor={card.colorHex} />
        )}
      </motion.main>
    </div>
  );
}
