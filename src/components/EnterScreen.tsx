import { useEffect, useState } from 'react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';

const SESSION_KEY = 'portfolio_entered_v1';

function isHardReload(): boolean {
  const nav = performance.getEntriesByType('navigation')[0] as
    | PerformanceNavigationTiming
    | undefined;
  return nav?.type === 'reload';
}

export function EnterScreen({ onComplete }: { onComplete?: () => void }) {
  const [phase, setPhase] = useState<'idle' | 'entering' | 'exiting' | 'done'>(() => {
    const alreadyVisited = sessionStorage.getItem(SESSION_KEY) === '1';
    if (alreadyVisited && !isHardReload()) {
      return 'done';
    }
    return 'entering';
  });

  useEffect(() => {
    if (phase === 'done') {
      onComplete?.();
      return;
    }

    sessionStorage.setItem(SESSION_KEY, '1');

    const exitTimer = window.setTimeout(() => {
      setPhase('exiting');
    }, 1200);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 1950);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [phase, onComplete]);

  if (phase === 'done') return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        display: 'grid',
        placeItems: 'center',
        background: 'var(--pl-bg)',
        color: 'var(--pl-fg)',
        clipPath:
          phase === 'exiting'
            ? 'ellipse(150% 0% at 50% 0)'
            : 'ellipse(150% 140% at 50% 0)',
        transition: 'clip-path var(--pl-curtain) cubic-bezier(0.77, 0, 0.175, 1)',
      }}
      aria-hidden="true"
    >
      <div
        style={{
          fontFamily: 'var(--font-saudi)',
          fontSize: 'clamp(1.75rem, 3.4vw, 3rem)',
          fontWeight: 400,
          letterSpacing: '0.02em',
          opacity: phase === 'exiting' ? 0 : 1,
          transform: phase === 'exiting' ? 'translateY(-12px)' : 'translateY(0)',
          transition: 'opacity 350ms ease, transform 350ms ease',
        }}
      >
        {PORTFOLIO_CONFIG.name}
      </div>
    </div>
  );
}
