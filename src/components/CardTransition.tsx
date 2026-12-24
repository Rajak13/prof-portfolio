import { AnimatePresence, motion } from 'motion/react';
import type { CardItem } from '../config/portfolio';

const CARD_ILLUSTRATIONS: Record<string, string> = {
  education: '/cards/illustration-education.svg',
  career: '/cards/illustration-career.svg',
  projects: '/cards/illustration-publication.svg',
  skills: '/cards/illustration-case-study.svg',
  about: '/cards/illustration-about.svg',
};

export type TransitionStage = 'idle' | 'gather' | 'center' | 'flood';

export function CardTransition({
  card,
  stage,
}: {
  card: CardItem | null;
  stage: TransitionStage;
}) {
  const showOverlay = Boolean(card && (stage === 'center' || stage === 'flood'));
  const isFlood = stage === 'flood';

  return (
    <AnimatePresence>
      {showOverlay && card && (
        <motion.div
          key="card-transition-overlay"
          className="card-transition"
          initial={{ opacity: 0, backgroundColor: '#ffffff' }}
          animate={{
            opacity: 1,
            backgroundColor: isFlood ? card.colorHex : '#ffffff',
          }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <motion.div
            className="card-transition__card"
            initial={{ y: 120, scale: 0.92, rotate: 0 }}
            animate={{
              y: 0,
              scale: isFlood ? 1.04 : 1,
              rotate: isFlood ? -7 : 0,
              backgroundColor: isFlood ? '#ffffff' : card.colorHex,
              color: isFlood ? card.colorHex : card.inkHex,
            }}
            transition={{
              type: 'spring',
              stiffness: 260,
              damping: 24,
              mass: 0.9,
            }}
          >
            <div className="deck-card__head">
              <span className="deck-card__title">{card.title}</span>
              <span className="deck-card__num">{card.number}</span>
            </div>

            <img
              src={CARD_ILLUSTRATIONS[card.id] ?? '/cards/illustration-about.svg'}
              alt=""
              width={200}
              height={200}
              className={`deck-card__art${isFlood ? ' is-flood-art' : ''}`}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
