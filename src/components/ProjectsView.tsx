import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PORTFOLIO_CONFIG, type ProjectItem } from '../config/portfolio';

const PROJECT_THEMES: Record<string, { bg: string; accent: string }> = {
  Elevare: { bg: '#1e1b4b', accent: '#9b63e6' },
  Basai: { bg: '#1e1b19', accent: '#d4af37' },
  Veltro: { bg: '#18181b', accent: '#4f7df3' },
  'Arena-X': { bg: '#14281d', accent: '#65db6c' },
};

function ProjectDetailView({
  project,
  index,
  total,
  accentColor,
  onBack,
}: {
  project: ProjectItem;
  index: number;
  total: number;
  accentColor: string;
  onBack: () => void;
}) {
  const [openRow, setOpenRow] = useState<'stack' | 'architecture' | 'highlights'>('stack');
  const theme = PROJECT_THEMES[project.name] ?? { bg: '#1e1b4b', accent: accentColor };

  return (
    <motion.div
      key={`detail-${project.name}`}
      className="mac-detail"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ type: 'spring', stiffness: 240, damping: 26 }}
    >
      <div className="mac-detail__top">
        <button type="button" className="mac-back-btn" onClick={onBack}>
          ← Back to Projects
        </button>
        <div className="mac-index" style={{ marginBottom: 0 }}>
          <span className="mac-square" style={{ background: accentColor }} aria-hidden="true" />
          <span>{`{0${index + 1}—0${total}}`}</span>
        </div>
      </div>

      <div className="mac-detail__grid">
        {/* Left Accordion Column */}
        <div className="mac-detail__left">
          <div className="mac-acc">
            <button
              type="button"
              className="mac-acc__head"
              onClick={() => setOpenRow(openRow === 'stack' ? 'highlights' : 'stack')}
              aria-expanded={openRow === 'stack'}
            >
              <span>Tech Stack</span>
              <span>{openRow === 'stack' ? '▴' : '▾'}</span>
            </button>
            {openRow === 'stack' && (
              <div className="mac-acc__body">{project.stack.join(', ')}</div>
            )}
          </div>

          <div className="mac-acc">
            <button
              type="button"
              className="mac-acc__head"
              onClick={() => setOpenRow(openRow === 'architecture' ? 'stack' : 'architecture')}
              aria-expanded={openRow === 'architecture'}
            >
              <span>Architecture</span>
              <span>{openRow === 'architecture' ? '▴' : '▾'}</span>
            </button>
            {openRow === 'architecture' && (
              <div className="mac-acc__body">{project.architecture}</div>
            )}
          </div>

          <div className="mac-acc">
            <button
              type="button"
              className="mac-acc__head"
              onClick={() => setOpenRow(openRow === 'highlights' ? 'stack' : 'highlights')}
              aria-expanded={openRow === 'highlights'}
            >
              <span>Key Deliverables</span>
              <span>{openRow === 'highlights' ? '▴' : '▾'}</span>
            </button>
            {openRow === 'highlights' && (
              <ul className="mac-acc__list">
                {project.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Center Narrative Column */}
        <div className="mac-detail__center">
          <div className="mac-detail__tags">{project.tags.join(' ')}</div>
          <p className="mac-detail__copy">{project.tagline}</p>
          <p className="mac-detail__copy">{project.highlights[0]}</p>

          <div className="mac-detail__links">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="mac-launch-link"
              >
                Launch Project ↗
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="mac-launch-link"
              >
                GitHub Repo ↗
              </a>
            )}
            {!project.liveUrl && (
              <span className="mac-detail__status">
                Built {project.period} · Local / Repository Build
              </span>
            )}
          </div>
        </div>

        {/* Right 5/7 Visual Panel */}
        <div
          className={`mac-detail__right${project.image ? ' has-image' : ''}`}
          style={{ background: theme.bg }}
        >
          {project.image ? (
            <img
              src={project.image}
              alt={project.name}
              className="mac-card__bg-img"
            />
          ) : (
            <>
              <div className="mac-card__mosaic" aria-hidden="true" />
              <div className="mac-detail__panel-top">
                <span>{project.name}</span>
                <span>{project.period}</span>
              </div>
              <div className="mac-detail__panel-stack">
                {project.stack.slice(0, 5).map((t) => (
                  <span key={t} className="mac-card__chip">
                    {t}
                  </span>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Bottom Oversized Editorial Title */}
      <div className="mac-detail__giant">{project.name.toUpperCase()}</div>
    </motion.div>
  );
}

export function ProjectsView({ accentColor }: { accentColor: string }) {
  const allProjects = PORTFOLIO_CONFIG.projects;
  const selectedProjects = allProjects.filter((p) => p.selected);

  const [mode, setMode] = useState<'selected' | 'all'>('selected');
  const [activeIdx, setActiveIdx] = useState(0);
  const [expandedProject, setExpandedProject] = useState<ProjectItem | null>(null);
  const wheelLockRef = useRef(0);

  const visibleList = mode === 'selected' ? selectedProjects : allProjects;
  const safeIdx = activeIdx % visibleList.length;
  const active = visibleList[safeIdx];
  const activeTheme = PROJECT_THEMES[active.name] ?? { bg: '#1e1b4b', accent: accentColor };

  useEffect(() => {
    if (mode !== 'selected' || expandedProject) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 18) return;
      const now = Date.now();
      if (now - wheelLockRef.current < 520) return;
      wheelLockRef.current = now;
      if (e.deltaY > 0) {
        setActiveIdx((prev) => (prev + 1) % selectedProjects.length);
      } else {
        setActiveIdx((prev) => (prev - 1 + selectedProjects.length) % selectedProjects.length);
      }
    };
    window.addEventListener('wheel', onWheel, { passive: true });
    return () => window.removeEventListener('wheel', onWheel);
  }, [mode, expandedProject, selectedProjects.length]);

  if (expandedProject) {
    const idx = allProjects.findIndex((p) => p.name === expandedProject.name);
    return (
      <ProjectDetailView
        project={expandedProject}
        index={idx === -1 ? 0 : idx}
        total={allProjects.length}
        accentColor={accentColor}
        onBack={() => setExpandedProject(null)}
      />
    );
  }

  return (
    <div className="mac-projects">
      <div className="mac-index" aria-live="polite">
        <span className="mac-square" style={{ background: accentColor }} aria-hidden="true" />
        <span>{`{0${safeIdx + 1}—0${visibleList.length}}`}</span>
      </div>

      {mode === 'selected' ? (
        <div className="mac-stage">
          <button
            type="button"
            className="mac-mode-btn is-active"
            onClick={() => {
              setMode('selected');
              setActiveIdx(0);
            }}
          >
            <span className="mac-square" style={{ background: accentColor }} aria-hidden="true" />
            <span>Selected Projects</span>
            <sup>{`{0${selectedProjects.length}}`}</sup>
          </button>

          <div className="mac-card-slot">
            <AnimatePresence mode="wait">
              <motion.article
                key={active.name}
                className={`mac-card${active.image ? ' has-image' : ''}`}
                style={{ background: activeTheme.bg }}
                initial={{ opacity: 0, y: 70, scale: 0.92, rotateX: 12 }}
                animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                exit={{ opacity: 0, y: -70, scale: 0.94, rotateX: -12 }}
                transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                onClick={() => setExpandedProject(active)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setExpandedProject(active);
                }}
              >
                {active.image ? (
                  <img
                    src={active.image}
                    alt={active.name}
                    className="mac-card__bg-img"
                  />
                ) : (
                  <>
                    <div className="mac-card__mosaic" aria-hidden="true" />
                    <div className="mac-card__top">
                      <span className="mac-card__name">{active.name}</span>
                    </div>
                    <div className="mac-card__center">
                      <p className="mac-card__summary">{active.tagline}</p>
                    </div>
                  </>
                )}

                <div className="mac-card__bottom">
                  <span className="mac-card__cta">{active.name}</span>
                  <span className="mac-card__period">{active.period}</span>
                </div>
              </motion.article>
            </AnimatePresence>

            <div className="mac-controls">
              <button
                type="button"
                className="mac-step-btn"
                onClick={() =>
                  setActiveIdx((p) => (p - 1 + selectedProjects.length) % selectedProjects.length)
                }
                aria-label="Previous project"
              >
                ↑
              </button>
              <span className="mac-hint">Scroll or click card</span>
              <button
                type="button"
                className="mac-step-btn"
                onClick={() => setActiveIdx((p) => (p + 1) % selectedProjects.length)}
                aria-label="Next project"
              >
                ↓
              </button>
            </div>
          </div>

          <button
            type="button"
            className="mac-mode-btn"
            onClick={() => setMode('all')}
          >
            <span>All Projects</span>
            <sup>{`{0${allProjects.length}}`}</sup>
          </button>
        </div>
      ) : (
        <div className="mac-all-wrap">
          <div className="mac-all-bar">
            <button
              type="button"
              className="mac-mode-btn"
              onClick={() => {
                setMode('selected');
                setActiveIdx(0);
              }}
            >
              <span>Selected Projects</span>
              <sup>{`{0${selectedProjects.length}}`}</sup>
            </button>
            <button
              type="button"
              className="mac-mode-btn is-active"
              onClick={() => setMode('all')}
            >
              <span className="mac-square" style={{ background: accentColor }} aria-hidden="true" />
              <span>All Projects</span>
              <sup>{`{0${allProjects.length}}`}</sup>
            </button>
          </div>

          <div className="mac-strip">
            {allProjects.map((proj, idx) => {
              const theme = PROJECT_THEMES[proj.name] ?? { bg: '#1e1b4b', accent: accentColor };
              return (
                <motion.article
                  key={proj.name}
                  className={`mac-card mac-card--strip${proj.image ? ' has-image' : ''}`}
                  style={{ background: theme.bg }}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.08, type: 'spring', stiffness: 240, damping: 24 }}
                  onClick={() => setExpandedProject(proj)}
                >
                  {proj.image ? (
                    <img
                      src={proj.image}
                      alt={proj.name}
                      className="mac-card__bg-img"
                    />
                  ) : (
                    <>
                      <div className="mac-card__mosaic" aria-hidden="true" />
                      <div className="mac-card__top">
                        <span className="mac-card__name">{proj.name}</span>
                      </div>
                      <div className="mac-card__center">
                        <p className="mac-card__summary">{proj.tagline}</p>
                      </div>
                    </>
                  )}
                  <div className="mac-card__bottom">
                    <span className="mac-card__cta">{proj.name}</span>
                    <span className="mac-card__period">{proj.period}</span>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
