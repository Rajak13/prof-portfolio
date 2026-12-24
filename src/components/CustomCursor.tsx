import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

const DIAMONDS = [
  { x: 0, y: -1 },
  { x: 1, y: -1 },
  { x: 1, y: 0 },
  { x: 1, y: 1 },
  { x: 0, y: 1 },
  { x: -1, y: 1 },
  { x: -1, y: 0 },
  { x: -1, y: -1 },
];

export function CustomCursor({ color = '#E35336' }: { color?: string }) {
  const [visible, setVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 520, damping: 38, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 520, damping: 38, mass: 0.4 });

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) {
        setIsHovering(false);
        return;
      }

      // Exclude navbar items from cursor pixel animation
      if (target.closest('.section-nav')) {
        setIsHovering(false);
        return;
      }

      const interactive = target.closest(
        'a, button, [role="button"], .deck-card, .mac-card, .career-visual, .edu-marquee-wrap'
      );
      setIsHovering(Boolean(interactive));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [rawX, rawY, visible]);

  if (!visible) return null;

  return (
    <motion.div
      className={`pixel-cursor${isHovering ? ' is-hovering' : ''}`}
      style={{ x, y }}
      aria-hidden="true"
    >
      <motion.div
        className="pixel-cursor__ring"
        animate={{
          scale: isHovering ? 1.28 : 1,
          rotate: isHovering ? 45 : 0,
        }}
        transition={{ type: 'spring', stiffness: 320, damping: 22 }}
      >
        <svg width="22" height="22" viewBox="-16 -16 32 32" fill="none">
          {DIAMONDS.map((d, i) => {
            const spread = isHovering ? 7.8 : 6.2;
            return (
              <motion.rect
                key={i}
                x={-2.2}
                y={-2.2}
                width={4.4}
                height={4.4}
                fill={color}
                animate={{
                  translateX: d.x * spread,
                  translateY: d.y * spread,
                  rotate: isHovering ? 90 : 45,
                  scale: isHovering ? 1.12 : 1,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 340,
                  damping: 20,
                  delay: isHovering ? i * 0.015 : 0,
                }}
              />
            );
          })}
        </svg>
      </motion.div>
    </motion.div>
  );
}
