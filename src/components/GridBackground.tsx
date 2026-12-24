import { useEffect } from 'react';

export function GridBackground() {
  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      document.documentElement.style.setProperty('--cursor-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--cursor-y', `${e.clientY}px`);
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  return (
    <div className="grid-bg" aria-hidden="true">
      <div className="grid-bg__base" />
      <div className="grid-bg__glow" />
    </div>
  );
}
