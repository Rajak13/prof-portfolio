import type { ReactNode, RefObject } from 'react';
import { motion } from 'motion/react';

interface StickerDef {
  id: string;
  className: string;
  rotate: number;
  delay: number;
  svg: ReactNode;
}

const STICKERS: StickerDef[] = [
  {
    id: 'basketball',
    className: 'hero-sticker--basketball',
    rotate: -10,
    delay: 0.06,
    // GSW-inspired royal blue & gold basketball
    svg: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
        <circle cx="22" cy="22" r="18" fill="#FFC72C" stroke="#FFFFFF" strokeWidth="3.5" />
        <path d="M22 5v34M5 22h34" stroke="#1D428A" strokeWidth="2.2" />
        <path d="M10 9.5c5.5 5 5.5 20 0 25M34 9.5c-5.5 5-5.5 20 0 25" stroke="#1D428A" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'spider-mask',
    className: 'hero-sticker--spider',
    rotate: 9,
    delay: 0.12,
    // Spider-Man-inspired red mask with expressive white eyes
    svg: (
      <svg width="42" height="46" viewBox="0 0 42 46" fill="none">
        <path
          d="M21 4C11.5 4 5 11.5 5 21.5c0 9.5 6.8 19 16 20.5 9.2-1.5 16-11 16-20.5C37 11.5 30.5 4 21 4Z"
          fill="#E3342F"
          stroke="#FFFFFF"
          strokeWidth="3.5"
        />
        <path d="M9.5 18.5c3.5 1 6.5 3.5 8 7-3.5.5-7-1-8-7ZM32.5 18.5c-3.5 1-6.5 3.5-8 7 3.5.5 7-1 8-7Z" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'books',
    className: 'hero-sticker--books',
    rotate: -8,
    delay: 0.18,
    // Book stack for reading & Pubooks reviews
    svg: (
      <svg width="46" height="42" viewBox="0 0 46 42" fill="none">
        <rect x="6" y="24" width="34" height="11" rx="3" fill="#4DA1FF" stroke="#FFFFFF" strokeWidth="3" />
        <rect x="9" y="14" width="30" height="10" rx="3" fill="#E35336" stroke="#FFFFFF" strokeWidth="3" />
        <rect x="7" y="5" width="31" height="9" rx="3" fill="#F2B93B" stroke="#FFFFFF" strokeWidth="3" />
        <line x1="13" y1="9.5" x2="29" y2="9.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'shield',
    className: 'hero-sticker--shield',
    rotate: -6,
    delay: 0.3,
    // Superman-inspired diamond crest
    svg: (
      <svg width="44" height="40" viewBox="0 0 44 40" fill="none">
        <path
          d="M11 6h22l8 10-19 20L3 16l8-10Z"
          fill="#F2B93B"
          stroke="#FFFFFF"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <path d="M13 10h18l5 6-14 14-14-14 5-6Z" stroke="#DA291C" strokeWidth="2.8" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'football',
    className: 'hero-sticker--football',
    rotate: 10,
    delay: 0.36,
    // Man Utd-inspired red & gold football
    svg: (
      <svg width="42" height="42" viewBox="0 0 42 42" fill="none">
        <circle cx="21" cy="21" r="17" fill="#DA291C" stroke="#FFFFFF" strokeWidth="3.5" />
        <polygon points="21,13 27,17.5 24.8,24.5 17.2,24.5 15,17.5" fill="#FBE122" />
        <path d="M21 5v8M35 16l-8 1.5M30 33l-5.2-8.5M12 33l5.2-8.5M7 16l8 1.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'endurance',
    className: 'hero-sticker--endurance',
    rotate: -11,
    delay: 0.42,
    // Endurance training stopwatch
    svg: (
      <svg width="40" height="44" viewBox="0 0 40 44" fill="none">
        <path d="M16 4h8M20 4v4" stroke="#18181B" strokeWidth="3" strokeLinecap="round" />
        <circle cx="20" cy="24" r="15" fill="#4DA1FF" stroke="#FFFFFF" strokeWidth="3.5" />
        <path d="M20 15v9l6 4" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export function HeroStickers({
  boundsRef,
}: {
  boundsRef: RefObject<HTMLElement | null>;
}) {
  return (
    <div className="hero-stickers" aria-hidden="true">
      {STICKERS.map((sticker) => (
        <motion.div
          key={sticker.id}
          className={`hero-sticker ${sticker.className}`}
          initial={{ opacity: 0, scale: 0.65, rotate: sticker.rotate - 8 }}
          animate={{ opacity: 1, scale: 1, rotate: sticker.rotate }}
          transition={{ type: 'spring', stiffness: 260, damping: 20, delay: sticker.delay }}
          whileHover={{ scale: 1.14, rotate: 0 }}
          whileDrag={{ scale: 1.18, zIndex: 50 }}
          drag
          dragConstraints={boundsRef}
          dragMomentum
          dragElastic={0.12}
        >
          {sticker.svg}
        </motion.div>
      ))}
    </div>
  );
}
