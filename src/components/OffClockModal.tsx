import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import type { OffClockItem } from '../config/offTheClock';

function NerderyLogViewer({ logs }: { logs: { timestamp: string; line: string }[] }) {
  const [visibleCount, setVisibleCount] = useState(1);

  useEffect(() => {
    setVisibleCount(1);
    const id = window.setInterval(() => {
      setVisibleCount((prev) => {
        if (prev >= logs.length) {
          window.clearInterval(id);
          return prev;
        }
        return prev + 1;
      });
    }, 340);
    return () => window.clearInterval(id);
  }, [logs]);

  return (
    <div className="ql-log" role="log" aria-live="polite">
      {logs.slice(0, visibleCount).map((entry) => (
        <motion.div
          key={entry.timestamp}
          className="ql-log__line"
          initial={{ opacity: 0, x: -6 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.22 }}
        >
          <span className="ql-log__ts">{entry.timestamp}</span>
          <span>{entry.line}</span>
        </motion.div>
      ))}
    </div>
  );
}

export function OffClockModal({
  file,
  originRect,
  onClose,
}: {
  file: OffClockItem;
  originRect: DOMRect | null;
  onClose: () => void;
}) {
  const [activeTrackIdx, setActiveTrackIdx] = useState(0);

  useEffect(() => {
    setActiveTrackIdx(0);
  }, [file.id]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 640;
  const originDelta =
    !isMobile && originRect
      ? {
          x: originRect.left + originRect.width / 2 - window.innerWidth / 2,
          y: originRect.top + originRect.height / 2 - window.innerHeight / 2,
          scale: 0.24,
          opacity: 0.4,
        }
      : { y: 80, opacity: 0, scale: isMobile ? 1 : 0.92 };

  return (
    <motion.div
      className="contact-backdrop ql-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={file.filename}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        className="quicklook-win"
        initial={originDelta}
        animate={{ x: 0, y: 0, scale: 1, opacity: 1 }}
        exit={originDelta}
        transition={{ type: 'spring', stiffness: 260, damping: 25 }}
      >
        <div className="contact-sheet__bar">
          <div className="macos-lights">
            <button
              type="button"
              className="macos-light macos-light--close"
              onClick={onClose}
              aria-label="Close preview"
            />
            <span className="macos-light macos-light--min" />
            <span className="macos-light macos-light--max" />
          </div>
          <span className="contact-sheet__title">{file.filename}</span>
          <button type="button" className="macos-bar__esc" onClick={onClose}>
            Esc
          </button>
        </div>

        <div className="quicklook-win__body">
          {file.id === 'reading' && (
            <div className="ql-reading">
              <div className="ql-block">
                <span className="ql-label">Current Read</span>
                <p className="ql-value">{file.currentRead}</p>
              </div>
              <div className="ql-block">
                <span className="ql-label">Favourites</span>
                <ol className="ql-fav-list">
                  {file.favourites.map((fav) => (
                    <li key={fav}>{fav}</li>
                  ))}
                </ol>
              </div>
              <a
                href={file.pubooksUrl}
                target="_blank"
                rel="noreferrer"
                className="mac-btn mac-btn--primary"
              >
                Read reviews on Pubooks ↗
              </a>
            </div>
          )}

          {file.id === 'music' && (
            <div className="ql-music">
              <div className="ql-tracklist">
                {file.tracks.map((t, idx) => {
                  const isActive = idx === activeTrackIdx;
                  return (
                    <button
                      key={t.track}
                      type="button"
                      className={`ql-track-row${isActive ? ' is-active' : ''}`}
                      onClick={() => setActiveTrackIdx(idx)}
                    >
                      <span className="ql-track-num">0{idx + 1}</span>
                      <div>
                        <strong>{t.track}</strong>
                        <span>{t.artist}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
              <iframe
                key={file.tracks[activeTrackIdx]?.embedUrl}
                className="ql-spotify"
                src={file.tracks[activeTrackIdx]?.embedUrl}
                title={`${file.tracks[activeTrackIdx]?.track} on Spotify`}
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
              />
            </div>
          )}

          {file.id === 'sports' && (
            <pre className="ql-sports">
              {file.entries
                .map((e) => `${e.team} (${e.league})\n${e.note}`)
                .join('\n\n---\n\n')}
            </pre>
          )}

          {file.id === 'nerdery' && <NerderyLogViewer logs={file.logs} />}
        </div>
      </motion.div>
    </motion.div>
  );
}
