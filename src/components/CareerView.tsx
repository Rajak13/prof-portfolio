import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';

type CareerTab = 'wabu' | 'shabnam' | 'jersey-hub' | 'n-bites';
const TAB_ORDER: CareerTab[] = ['wabu', 'shabnam', 'jersey-hub', 'n-bites'];

export function CareerView({ accentColor }: { accentColor: string }) {
  const [activeId, setActiveId] = useState<CareerTab>('wabu');
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const id = window.setInterval(() => {
      setActiveId((prev) => {
        const idx = TAB_ORDER.indexOf(prev);
        return TAB_ORDER[(idx + 1) % TAB_ORDER.length];
      });
    }, 4500);
    return () => window.clearInterval(id);
  }, [isPaused]);

  const exp = PORTFOLIO_CONFIG.experience[0];
  const freelance = PORTFOLIO_CONFIG.freelance;
  const activeFreelance = freelance.find((f) => f.id === activeId);

  const navItems: { id: CareerTab; label: string; tag: string }[] = [
    { id: 'wabu', label: 'Wabu Tech', tag: 'Internship' },
    ...freelance.map((f) => ({
      id: f.id as CareerTab,
      label: f.name,
      tag: 'Freelance',
    })),
  ];

  return (
    <div
      className="career-layout"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Sticky Left Sidebar (Afternow-inspired, borderless) */}
      <aside className="career-sidebar">
        <div className="career-sidebar__head">
          <span className="section-page__eyebrow" style={{ color: accentColor }}>
            02 / Career
          </span>
          <h1 className="career-sidebar__title">
            {activeId === 'wabu' ? exp.company : activeFreelance?.name}
          </h1>
          <p className="career-sidebar__lead">
            {activeId === 'wabu'
              ? 'Production React and Next.js engineering internship in Dharan, Nepal.'
              : activeFreelance?.summary}
          </p>
        </div>

        <nav className="career-chapters" aria-label="Career chapters">
          {navItems.map((item) => {
            const isActive = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                className={`career-chapter${isActive ? ' is-active' : ''}`}
                onClick={() => setActiveId(item.id)}
              >
                <span className="career-chapter__label">{item.label}</span>
                <span className="career-chapter__tag">{item.tag}</span>
              </button>
            );
          })}
        </nav>

        <dl className="career-specs">
          <div className="career-specs__row">
            <dt>Role</dt>
            <dd>{activeId === 'wabu' ? exp.role : activeFreelance?.category}</dd>
          </div>
          <div className="career-specs__row">
            <dt>{activeId === 'wabu' ? 'Period' : 'Status'}</dt>
            <dd>{activeId === 'wabu' ? exp.period : 'Live in production'}</dd>
          </div>
          <div className="career-specs__row">
            <dt>{activeId === 'wabu' ? 'Location' : 'Website'}</dt>
            <dd>
              {activeId === 'wabu' ? (
                exp.location
              ) : (
                <a
                  href={activeFreelance?.url}
                  target="_blank"
                  rel="noreferrer"
                  className="career-specs__link"
                >
                  {activeFreelance?.domain} ↗
                </a>
              )}
            </dd>
          </div>
        </dl>
      </aside>

      {/* Right Visual Bento Showcase */}
      <div className="career-stage">
        <AnimatePresence mode="wait">
          {activeId === 'wabu' ? (
            <motion.div
              key="wabu"
              className="career-bento"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ type: 'spring', stiffness: 240, damping: 24 }}
            >
              <div className="career-visual">
                <img
                  src="/images/wabu-tech.png"
                  alt="Wabu Tech React Internship"
                  className="career-visual__img"
                />
              </div>

              <div className="career-notes">
                {exp.highlights.map((item, idx) => (
                  <div key={item} className="career-note">
                    <span className="career-note__num" style={{ color: accentColor }}>
                      0{idx + 1}
                    </span>
                    <p className="career-note__text">{item}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            activeFreelance && (
              <motion.div
                key={activeFreelance.id}
                className="career-bento"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ type: 'spring', stiffness: 240, damping: 24 }}
              >
                <a
                  href={activeFreelance.url}
                  target="_blank"
                  rel="noreferrer"
                  className="career-visual career-visual--link"
                >
                  <img
                    src={activeFreelance.image}
                    alt={activeFreelance.name}
                    className="career-visual__img"
                  />
                  <span className="career-visual__pill">
                    Visit {activeFreelance.domain} ↗
                  </span>
                </a>

                <div className="career-stack-strip">
                  {activeFreelance.stack.map((tech) => (
                    <span key={tech} className="section-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
