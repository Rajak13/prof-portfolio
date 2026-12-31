import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

interface ClassicalTrack {
  id: string;
  title: string;
  artist: string;
  accent: string;
  seq: { notes: number[]; dur: number }[];
}

// 3 iconic public-domain classical pieces synthesized cleanly via Web Audio API
const TRACKS: ClassicalTrack[] = [
  {
    id: 'satie',
    title: 'Gymnopédie No. 1',
    artist: 'Erik Satie',
    accent: '#E35336',
    seq: [
      { notes: [55], dur: 0.7 },
      { notes: [66, 69, 71], dur: 0.7 },
      { notes: [78], dur: 0.7 },
      { notes: [50], dur: 0.7 },
      { notes: [66, 69, 73], dur: 0.7 },
      { notes: [76], dur: 0.7 },
      { notes: [55], dur: 0.7 },
      { notes: [66, 69, 71], dur: 0.7 },
      { notes: [74], dur: 0.7 },
      { notes: [50], dur: 0.7 },
      { notes: [66, 69, 73], dur: 0.7 },
      { notes: [73], dur: 0.7 },
    ],
  },
  {
    id: 'debussy',
    title: 'Clair de Lune',
    artist: 'Claude Debussy',
    accent: '#4DA1FF',
    seq: [
      { notes: [65, 68], dur: 0.55 },
      { notes: [73], dur: 0.55 },
      { notes: [72], dur: 0.55 },
      { notes: [70], dur: 0.55 },
      { notes: [68, 72], dur: 0.65 },
      { notes: [70], dur: 0.55 },
      { notes: [68], dur: 0.55 },
      { notes: [65, 68], dur: 0.65 },
      { notes: [66], dur: 0.55 },
      { notes: [65], dur: 0.55 },
      { notes: [63, 68], dur: 0.75 },
    ],
  },
  {
    id: 'bach',
    title: 'Prelude in C Major',
    artist: 'J.S. Bach',
    accent: '#F2B93B',
    seq: [
      { notes: [60], dur: 0.28 },
      { notes: [64], dur: 0.28 },
      { notes: [67], dur: 0.28 },
      { notes: [72], dur: 0.28 },
      { notes: [76], dur: 0.28 },
      { notes: [67], dur: 0.28 },
      { notes: [72], dur: 0.28 },
      { notes: [76], dur: 0.28 },
      { notes: [60], dur: 0.28 },
      { notes: [62], dur: 0.28 },
      { notes: [69], dur: 0.28 },
      { notes: [74], dur: 0.28 },
      { notes: [77], dur: 0.28 },
      { notes: [69], dur: 0.28 },
      { notes: [74], dur: 0.28 },
      { notes: [77], dur: 0.28 },
    ],
  },
];

function midiToFreq(midi: number) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function getNepalTimeParts(date: Date) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kathmandu',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    hour12: false,
  }).formatToParts(date);

  const get = (type: string) =>
    Number(parts.find((p) => p.type === type)?.value ?? 0);

  return {
    hours: get('hour') % 12,
    minutes: get('minute'),
    seconds: get('second'),
  };
}

export function MacWidgets() {
  const [now, setNow] = useState(() => new Date());
  const [trackIdx, setTrackIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);
  const stepRef = useRef(0);
  const mutedRef = useRef(muted);
  mutedRef.current = muted;

  const track = TRACKS[trackIdx];

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const ensureAudioReady = () => {
    const ctx = audioCtxRef.current ?? new AudioContext();
    audioCtxRef.current = ctx;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    return ctx;
  };

  useEffect(() => {
    if (!playing) {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    const ctx = ensureAudioReady();
    let cancelled = false;

    const scheduleNote = (midi: number, startTime: number, dur: number) => {
      const osc = ctx.createOscillator();
      const sub = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      const freq = midiToFreq(midi);
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, startTime);
      sub.type = 'sine';
      sub.frequency.setValueAtTime(freq, startTime);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1600, startTime);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(0.18, startTime + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + dur * 1.85);

      osc.connect(filter);
      sub.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(startTime);
      sub.start(startTime);
      osc.stop(startTime + dur * 1.9);
      sub.stop(startTime + dur * 1.9);
    };

    const playNext = () => {
      if (cancelled) return;
      const idx = stepRef.current % track.seq.length;
      const item = track.seq[idx];
      stepRef.current = idx + 1;
      setStepIdx(idx + 1);

      if (!mutedRef.current) {
        const start = () => {
          const t0 = ctx.currentTime + 0.02;
          item.notes.forEach((midi) => scheduleNote(midi, t0, item.dur));
        };
        if (ctx.state === 'suspended') {
          void ctx.resume().then(start);
        } else {
          start();
        }
      }

      timerRef.current = window.setTimeout(playNext, item.dur * 1000);
    };

    playNext();

    return () => {
      cancelled = true;
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [playing, track]);

  const switchTrack = (dir: 1 | -1) => {
    stepRef.current = 0;
    setStepIdx(0);
    setTrackIdx((prev) => (prev + dir + TRACKS.length) % TRACKS.length);
  };

  const { hours, minutes, seconds } = getNepalTimeParts(now);
  const secDeg = seconds * 6;
  const minDeg = minutes * 6 + seconds * 0.1;
  const hourDeg = hours * 30 + minutes * 0.5;
  const progressPct = Math.round(((stepIdx % track.seq.length) / track.seq.length) * 100) || 12;

  return (
    <div className="mac-widgets" aria-label="Desktop widgets">
      {/* macOS Analog Clock Widget (Dharan, Nepal — UTC+05:45) */}
      <div className="mac-widget mac-widget--clock" title="Dharan, Nepal (NPT)">
        <svg viewBox="0 0 120 120" className="mac-clock-svg" aria-label="Nepal local time clock">
          <circle cx="60" cy="60" r="54" fill="#FFFFFF" />
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const x1 = 60 + Math.sin(angle) * 45;
            const y1 = 60 - Math.cos(angle) * 45;
            const x2 = 60 + Math.sin(angle) * 50;
            const y2 = 60 - Math.cos(angle) * 50;
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#18181B"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            );
          })}
          {[12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((num, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const x = 60 + Math.sin(angle) * 36;
            const y = 60 - Math.cos(angle) * 36 + 3.2;
            return (
              <text
                key={num}
                x={x}
                y={y}
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="600"
                fill="#111113"
                fontFamily="system-ui, -apple-system, sans-serif"
              >
                {num}
              </text>
            );
          })}

          <line
            x1="60"
            y1="60"
            x2="60"
            y2="34"
            stroke="#111113"
            strokeWidth="3.2"
            strokeLinecap="round"
            transform={`rotate(${hourDeg} 60 60)`}
          />
          <line
            x1="60"
            y1="60"
            x2="60"
            y2="22"
            stroke="#111113"
            strokeWidth="2.4"
            strokeLinecap="round"
            transform={`rotate(${minDeg} 60 60)`}
          />
          <line
            x1="60"
            y1="68"
            x2="60"
            y2="16"
            stroke="#FF9500"
            strokeWidth="1.4"
            strokeLinecap="round"
            transform={`rotate(${secDeg} 60 60)`}
          />
          <circle cx="60" cy="60" r="2.6" fill="#FF9500" />
        </svg>
      </div>

      {/* Vinyl + Sleek White Card Music Player (matching uploaded animation) */}
      <div className="vinyl-player" aria-label="Music player">
        <AnimatePresence mode="wait">
          <motion.div
            key={track.id}
            className={`vinyl-disc${playing ? ' is-spinning' : ''}`}
            initial={{ opacity: 0.4, scale: 0.9, rotate: -35 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0.4, scale: 0.9, rotate: 35 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 100 100" className="vinyl-disc__svg">
              <circle cx="50" cy="50" r="48" fill="#18181B" />
              <circle cx="50" cy="50" r="40" fill="none" stroke="#2D2D32" strokeWidth="1" />
              <circle cx="50" cy="50" r="32" fill="none" stroke="#2D2D32" strokeWidth="1" />
              <circle cx="50" cy="50" r="24" fill="none" stroke="#2D2D32" strokeWidth="1" />
              <circle cx="50" cy="50" r="17" fill={track.accent} />
              <circle cx="50" cy="50" r="4.5" fill="#FFFFFF" />
            </svg>
          </motion.div>
        </AnimatePresence>

        <div className="vinyl-card">
          <div className="vinyl-card__top">
            <div className="vinyl-card__meta">
              <AnimatePresence mode="wait">
                <motion.div
                  key={track.id}
                  initial={{ opacity: 0, y: 8, filter: 'blur(3px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -8, filter: 'blur(3px)' }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="vinyl-card__title">{track.title}</div>
                  <div className="vinyl-card__artist">{track.artist}</div>
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              type="button"
              className="vinyl-card__mute"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? 'Unmute' : 'Mute'}
              title={muted ? 'Unmute' : 'Mute'}
            >
              {muted ? (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 5 6 9H2v6h4l5 4V5Z" />
                  <line x1="23" y1="9" x2="17" y2="15" />
                  <line x1="17" y1="9" x2="23" y2="15" />
                </svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 5 6 9H2v6h4l5 4V5Z" />
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                </svg>
              )}
            </button>
          </div>

          <div className="vinyl-card__bar">
            <div
              className="vinyl-card__bar-fill"
              style={{ width: `${progressPct}%`, background: track.accent }}
            />
          </div>

          <div className="vinyl-card__controls">
            <button
              type="button"
              className="vinyl-ctrl-btn"
              onClick={() => switchTrack(-1)}
              aria-label="Previous track"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11 18V6l-8.5 6 8.5 6zm.5-6 8.5 6V6l-8.5 6z" />
              </svg>
            </button>

            <button
              type="button"
              className="vinyl-ctrl-btn vinyl-ctrl-btn--main"
              onClick={() => {
                ensureAudioReady();
                setPlaying((p) => !p);
              }}
              aria-label={playing ? 'Pause' : 'Play'}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={playing ? 'pause' : 'play'}
                  className="vinyl-ctrl-icon"
                  initial={{ opacity: 0, scale: 0.72, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, scale: 0.72, filter: 'blur(4px)' }}
                  transition={{ duration: 0.18 }}
                >
                  {playing ? (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                      <rect x="5" y="4" width="5" height="16" rx="1.5" />
                      <rect x="14" y="4" width="5" height="16" rx="1.5" />
                    </svg>
                  ) : (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                      <polygon points="6,4 20,12 6,20" />
                    </svg>
                  )}
                </motion.span>
              </AnimatePresence>
            </button>

            <button
              type="button"
              className="vinyl-ctrl-btn"
              onClick={() => switchTrack(1)}
              aria-label="Next track"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M4 18l8.5-6L4 6v12zm9-12v12l8.5-6L13 6z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
