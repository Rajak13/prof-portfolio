import { useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { PORTFOLIO_CONFIG, type CardItem } from '../config/portfolio';

const CARD_ILLUSTRATIONS: Record<string, string> = {
  education: '/cards/illustration-education.svg',
  career: '/cards/illustration-career.svg',
  projects: '/cards/illustration-publication.svg',
  skills: '/cards/illustration-case-study.svg',
  about: '/cards/illustration-about.svg',
};

export function CardDeck({
  onSelect,
  gatheringCardId,
}: {
  onSelect: (card: CardItem) => void;
  gatheringCardId?: string | null;
}) {
  const cards = PORTFOLIO_CONFIG.cards;
  const yOffsets = [18, 6, 0, 6, 18];

  // Mobile swipe carousel state (starts centered on Career 02, like reference)
  const [activeIdx, setActiveIdx] = useState(1);
  const [dragX, setDragX] = useState(0);
  const dragStartRef = useRef<{ x: number; moved: boolean } | null>(null);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (window.innerWidth > 640) return;
    dragStartRef.current = { x: e.clientX, moved: false };
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current || window.innerWidth > 640) return;
    const dx = e.clientX - dragStartRef.current.x;
    if (Math.abs(dx) > 8) {
      dragStartRef.current.moved = true;
    }
    setDragX(dx);
  };

  const finishDrag = () => {
    if (!dragStartRef.current) return;
    if (dragX < -42 && activeIdx < cards.length - 1) {
      setActiveIdx((prev) => prev + 1);
    } else if (dragX > 42 && activeIdx > 0) {
      setActiveIdx((prev) => prev - 1);
    }
    setDragX(0);
    window.setTimeout(() => {
      dragStartRef.current = null;
    }, 0);
  };

  const handleCardClick = (card: CardItem, index: number) => {
    if (dragStartRef.current?.moved) return;
    if (window.innerWidth <= 640 && index !== activeIdx) {
      setActiveIdx(index);
      return;
    }
    onSelect(card);
  };

  return (
    <section
      className="deck-stage"
      aria-label="Portfolio sections"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
    >
      <div className="deck-backdrop" aria-hidden="true" />
      <div className={`deck-row${gatheringCardId ? ' is-gathering' : ''}`}>
        {cards.map((card, i) => {
          const isDarkInk = card.inkVar === 'var(--c-card-04-ink)';
          const isGatheredTarget = gatheringCardId === card.id;
          const offset = i - activeIdx;
          const style = {
            background: card.colorVar,
            color: card.inkVar,
            '--card-rot': `${card.rotationDeg}deg`,
            '--card-y': `${yOffsets[i] ?? 0}px`,
            '--mobile-offset': offset,
            '--mobile-drag': `${dragX}px`,
            zIndex: isGatheredTarget ? 30 : i + 1,
          } as CSSProperties;

          return (
            <button
              key={card.id}
              type="button"
              className={`deck-card${isDarkInk ? ' deck-card--dark-ink' : ''}${
                offset === 0 ? ' is-mobile-active' : ''
              }${isGatheredTarget ? ' is-gather-front' : ''}`}
              style={style}
              onClick={() => handleCardClick(card, i)}
              aria-label={`${card.title} — ${card.number}`}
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
                className="deck-card__art"
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}
