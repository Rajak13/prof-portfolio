import { useEffect, useState, type CSSProperties } from 'react';

const CURSORS = [
  {
    label: 'React',
    color: '#0D99FF',
    textColor: '#FFFFFF',
    top: '15%',
    left: '7%',
    dx1: '26px',
    dy1: '-18px',
    dx2: '-14px',
    dy2: '22px',
    dx3: '18px',
    dy3: '10px',
    duration: '13s',
    delay: '0s',
  },
  {
    label: 'TypeScript',
    color: '#7B61FF',
    textColor: '#FFFFFF',
    top: '16%',
    left: '82%',
    dx1: '-26px',
    dy1: '18px',
    dx2: '16px',
    dy2: '-20px',
    dx3: '-12px',
    dy3: '-8px',
    duration: '15s',
    delay: '-2.5s',
  },
  {
    label: 'Node.js',
    color: '#1BC47D',
    textColor: '#FFFFFF',
    top: '54%',
    left: '5%',
    dx1: '22px',
    dy1: '22px',
    dx2: '-18px',
    dy2: '-14px',
    dx3: '12px',
    dy3: '-18px',
    duration: '16s',
    delay: '-4s',
  },
  {
    label: 'PostgreSQL',
    color: '#00B8D9',
    textColor: '#FFFFFF',
    top: '54%',
    left: '84%',
    dx1: '-22px',
    dy1: '-22px',
    dx2: '20px',
    dy2: '16px',
    dx3: '-10px',
    dy3: '20px',
    duration: '14s',
    delay: '-1.5s',
  },
  {
    label: 'Next.js',
    color: '#FFC700',
    textColor: '#141110',
    top: '28%',
    left: '5%',
    dx1: '18px',
    dy1: '16px',
    dx2: '-24px',
    dy2: '12px',
    dx3: '10px',
    dy3: '-20px',
    duration: '17s',
    delay: '-6s',
  },
  {
    label: 'WebSockets',
    color: '#FF29B5',
    textColor: '#FFFFFF',
    top: '28%',
    left: '83%',
    dx1: '-20px',
    dy1: '20px',
    dx2: '14px',
    dy2: '-18px',
    dx3: '-18px',
    dy3: '8px',
    duration: '15.5s',
    delay: '-3.5s',
  },
];

export function FloatingCursors() {
  const [clickingIdx, setClickingIdx] = useState<number>(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setClickingIdx((prev) => (prev + 1) % CURSORS.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="home-hero__cursores" aria-hidden="true">
      {CURSORS.map((c, idx) => {
        const style = {
          top: c.top,
          left: c.left,
          '--dx1': c.dx1,
          '--dy1': c.dy1,
          '--dx2': c.dx2,
          '--dy2': c.dy2,
          '--dx3': c.dx3,
          '--dy3': c.dy3,
          '--drift-duration': c.duration,
          '--drift-delay': c.delay,
        } as CSSProperties;

        return (
          <div
            key={c.label}
            className={`home-hero__cursor${clickingIdx === idx ? ' is-clicking' : ''}`}
            style={style}
          >
            <svg
              preserveAspectRatio="none"
              width="15"
              height="17"
              viewBox="0 0 21.7849 23.5392"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6.47489 17.1216L4.00903 2.58942C3.93912 2.17746 4.3754 1.86658 4.74197 2.06714L17.5232 9.06009C17.9445 9.29057 17.8302 9.92457 17.355 9.99355L11.0105 10.9145C10.8527 10.9374 10.7153 11.0342 10.6406 11.1752L7.40964 17.272C7.18605 17.694 6.55477 17.5923 6.47489 17.1216Z"
                fill={c.color}
              />
              <path
                d="M3.02285 2.75718C2.81967 1.55981 4.04211 0.646628 5.11855 1.13804L5.22207 1.1898L18.0033 8.18296C19.2669 8.87447 18.924 10.7758 17.4984 10.9828L11.4047 11.8666L8.29335 17.7406C7.6225 19.0061 5.7283 18.7007 5.48867 17.2884L3.02285 2.75718Z"
                stroke="#FFFFFF"
                strokeWidth="2"
              />
            </svg>
            <span
              className="home-hero__cursor-label"
              style={{ background: c.color, color: c.textColor }}
            >
              {c.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
