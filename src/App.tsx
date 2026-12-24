import { useState } from 'react';
import { CardDeck } from './components/CardDeck';
import { CardTransition, type TransitionStage } from './components/CardTransition';
import { CustomCursor } from './components/CustomCursor';
import { EnterScreen } from './components/EnterScreen';
import { FloatingCursors } from './components/FloatingCursors';
import { GridBackground } from './components/GridBackground';
import { ResumeDock } from './components/ResumeDock';
import { SectionPage } from './components/SectionPage';
import { TerracottaDitherFrame } from './components/TerracottaDitherFrame';
import { PORTFOLIO_CONFIG, type CardItem } from './config/portfolio';

function SocialIcon({ id }: { id: string }) {
  if (id === 'github') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    );
  }
  if (id === 'linkedin') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }
  if (id === 'leetcode') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="m15 5-8 7 8 7" />
        <path d="M12 12h8" />
        <path d="m18 9 3 3-3 3" />
      </svg>
    );
  }
  if (id === 'instagram') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    );
  }
  if (id === 'youtube') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3v6Z" />
      </svg>
    );
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

export function App() {
  const [activeSection, setActiveSection] = useState<CardItem | null>(null);
  const [transitionCard, setTransitionCard] = useState<CardItem | null>(null);
  const [stage, setStage] = useState<TransitionStage>('idle');

  const handleSelectCard = (card: CardItem, fromNavbar = false) => {
    if (stage !== 'idle') return;
    if (fromNavbar && activeSection?.id === card.id) return;
    setTransitionCard(card);

    if (fromNavbar) {
      setStage('center');
      window.setTimeout(() => setStage('flood'), 260);
      window.setTimeout(() => {
        setActiveSection(card);
        setStage('idle');
        setTransitionCard(null);
      }, 720);
      return;
    }

    setStage('gather');
    window.setTimeout(() => setStage('center'), 260);
    window.setTimeout(() => setStage('flood'), 540);
    window.setTimeout(() => {
      setActiveSection(card);
      setStage('idle');
      setTransitionCard(null);
    }, 1000);
  };

  return (
    <>
      <CustomCursor color={transitionCard?.colorHex ?? activeSection?.colorHex ?? '#E35336'} />
      <EnterScreen />

      {activeSection ? (
        <SectionPage
          card={activeSection}
          onSelectSection={(next) => handleSelectCard(next, true)}
          onBackHome={() => setActiveSection(null)}
        />
      ) : (
        <div className={`page-shell${stage === 'gather' ? ' is-transitioning' : ''}`}>
          <GridBackground />
          <TerracottaDitherFrame />
          <FloatingCursors />

          <header className="top-header">
            <a href="#top" className="brand-mark" aria-label={PORTFOLIO_CONFIG.name}>
              <img src="/logo.svg" alt="Razzaq" className="brand-mark__logo" />
            </a>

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

          <main className="hero" id="top">
            <h1 className="hero__title">{PORTFOLIO_CONFIG.headline}</h1>
            <p className="hero__subtitle">{PORTFOLIO_CONFIG.bio}</p>

            <div className="hero__socials" aria-label="Social links">
              {PORTFOLIO_CONFIG.socials.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target={s.url.startsWith('http') ? '_blank' : undefined}
                  rel={s.url.startsWith('http') ? 'noreferrer' : undefined}
                  className="social-link"
                  aria-label={s.label}
                  title={s.label}
                >
                  <SocialIcon id={s.id} />
                </a>
              ))}
            </div>
          </main>

          <CardDeck
            onSelect={handleSelectCard}
            gatheringCardId={stage === 'gather' ? transitionCard?.id : null}
          />
        </div>
      )}

      <CardTransition card={transitionCard} stage={stage} />
      <ResumeDock />
    </>
  );
}

export default App;
