import { useEffect, type CSSProperties } from 'react';
import { motion } from 'motion/react';
import { PORTFOLIO_CONFIG, type FolderItem } from '../config/portfolio';

function getSurfaceTint(color: string) {
  const key = color.trim().toUpperCase();
  if (key === '#4DA1FF') return '#EAF3FF';
  if (key === '#E35336') return '#FCEEEB';
  if (key === '#F2B93B') return '#FDF5E0';
  return '#F7F7F8';
}

export function FolderDetailModal({
  folder,
  originRect,
  onSelectFolder,
  onClose,
}: {
  folder: FolderItem;
  originRect: DOMRect | null;
  onSelectFolder: (next: FolderItem, originRect: DOMRect | null) => void;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const surfaceBg = getSurfaceTint(folder.color);
  const moreProjects = PORTFOLIO_CONFIG.folders.filter((f) => f.id !== folder.id).slice(0, 4);

  const startBox = originRect
    ? {
        top: originRect.top,
        left: originRect.left,
        width: originRect.width,
        height: originRect.height,
        borderRadius: 16,
      }
    : {
        top: window.innerHeight * 0.45,
        left: window.innerWidth * 0.45,
        width: 140,
        height: 105,
        borderRadius: 16,
      };

  return (
    <div className="genie-root" role="dialog" aria-modal="true" aria-label={folder.name}>
      {/* Stage 1: Folder-colored Genie sweep out of the clicked folder, settling into subtle tinted macOS canvas */}
      <motion.div
        className="genie-flood"
        initial={{
          ...startBox,
          backgroundColor: folder.color,
        }}
        animate={{
          top: 0,
          left: 0,
          width: '100vw',
          height: '100svh',
          borderRadius: 0,
          backgroundColor: surfaceBg,
        }}
        exit={{
          ...startBox,
          backgroundColor: folder.color,
        }}
        transition={{
          duration: 0.44,
          ease: [0.16, 1, 0.3, 1],
        }}
      />

      {/* Stage 2: Clean macOS Window Content */}
      <motion.div
        className="genie-page"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 8, transition: { duration: 0.12 } }}
        transition={{ delay: 0.18, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Authentic macOS Window Titlebar */}
        <div className="macos-bar">
          <div className="macos-bar__left">
            <div className="macos-lights">
              <button
                type="button"
                className="macos-light macos-light--close"
                onClick={onClose}
                aria-label="Close window"
                title="Close"
              />
              <span className="macos-light macos-light--min" aria-hidden="true" />
              <span className="macos-light macos-light--max" aria-hidden="true" />
            </div>
            <button type="button" className="macos-bar__back" onClick={onClose}>
              ← Work
            </button>
          </div>

          <div className="macos-bar__crumb">
            <span
              className="macos-bar__dot"
              style={{ background: folder.color }}
              aria-hidden="true"
            />
            <span>{folder.name}</span>
          </div>

          <div className="macos-bar__right">
            <button type="button" className="macos-bar__esc" onClick={onClose}>
              Esc
            </button>
          </div>
        </div>

        <div className="spec-layout">
          {/* Left Sticky Showcase */}
          <div className="spec-left">
            <div className="spec-visual">
              <img src={folder.image} alt={folder.name} />
            </div>
          </div>

          {/* Right Editorial Spec Sheet */}
          <div className="spec-right">
            <div className="spec-meta-line">
              <span
                className="spec-meta-dot"
                style={{ background: folder.color }}
                aria-hidden="true"
              />
              <span>{folder.kind}</span>
              <span>·</span>
              <span>{folder.year}</span>
            </div>

            <h1 className="spec-title">{folder.name}</h1>

            <div className="spec-intro-row">
              <span className="spec-micro-label">What it is</span>
              <p className="spec-lead">{folder.tagline}</p>
            </div>

            {(folder.liveUrl || folder.githubUrl) && (
              <div className="spec-actions">
                {folder.liveUrl && (
                  <a
                    href={folder.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="spec-expand-btn spec-expand-btn--dark"
                    aria-label="Visit Live Site"
                  >
                    <span className="spec-expand-btn__icon" aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M2 12h20" />
                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                      </svg>
                    </span>
                    <span className="spec-expand-btn__label">Visit Live Site ↗</span>
                  </a>
                )}
                {folder.githubUrl && (
                  <a
                    href={folder.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="spec-expand-btn spec-expand-btn--light"
                    aria-label="View Code on GitHub"
                  >
                    <span className="spec-expand-btn__icon" aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="16 18 22 12 16 6" />
                        <polyline points="8 6 2 12 8 18" />
                      </svg>
                    </span>
                    <span className="spec-expand-btn__label">View Code ↗</span>
                  </a>
                )}
              </div>
            )}

            <dl className="spec-table">
              <div className="spec-row">
                <dt>Architecture</dt>
                <dd>{folder.architecture}</dd>
              </div>

              <div className="spec-row">
                <dt>Tech Stack</dt>
                <dd>
                  <div className="spec-stack-grid">
                    {folder.stack.map((tech) => (
                      <span key={tech} className="spec-stack-item">
                        <span
                          className="spec-stack-dot"
                          style={{ background: folder.color }}
                          aria-hidden="true"
                        />
                        {tech}
                      </span>
                    ))}
                  </div>
                </dd>
              </div>

              <div className="spec-row">
                <dt>Highlights</dt>
                <dd>
                  <ul className="spec-highlights">
                    {folder.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Bottom Collection Strip: Real macOS Folders */}
        <section className="spec-collection">
          <span className="spec-collection__label">More Folders</span>
          <div className="spec-collection__grid">
            {moreProjects.map((item) => (
              <button
                key={item.id}
                type="button"
                className="mini-mac-folder"
                style={
                  {
                    '--folder-color': item.color,
                    '--folder-dark': item.colorDark,
                  } as CSSProperties
                }
                onClick={(e) => {
                  const iconEl = e.currentTarget.querySelector('.mini-mac-folder__front');
                  onSelectFolder(
                    item,
                    iconEl
                      ? iconEl.getBoundingClientRect()
                      : e.currentTarget.getBoundingClientRect()
                  );
                }}
              >
                <div className="mini-mac-folder__icon" aria-hidden="true">
                  <div className="mini-mac-folder__back">
                    <span className="mini-mac-folder__tab" />
                  </div>
                  <div className="mini-mac-folder__peek">
                    <img src={item.image} alt="" loading="lazy" />
                  </div>
                  <div className="mini-mac-folder__front" />
                </div>
                <div className="mini-mac-folder__meta">
                  <strong>{item.name}</strong>
                  <span>{item.kind}</span>
                </div>
              </button>
            ))}
          </div>
        </section>
      </motion.div>
    </div>
  );
}
