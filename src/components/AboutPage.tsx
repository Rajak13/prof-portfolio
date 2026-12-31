import { useEffect, useState, type CSSProperties } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { OFF_THE_CLOCK_ITEMS, type OffClockItem } from '../config/offTheClock';
import { PORTFOLIO_CONFIG } from '../config/portfolio';
import { OffClockModal } from './OffClockModal';

interface TimelineEntry {
  id: string;
  name: string;
  kind: string;
  year: string;
  color: string;
  org: string;
  location: string;
  details: string[];
}

const TIMELINE_ROWS: TimelineEntry[] = [
  {
    id: 'wabu-tech',
    name: 'React Intern · Wabu Tech',
    kind: 'Experience',
    year: '2025',
    color: '#F2B93B',
    org: 'Wabu Tech',
    location: 'Dharan, Nepal · June 2025 - September 2025',
    details: PORTFOLIO_CONFIG.experience[0].highlights,
  },
  {
    id: 'bsc-computing',
    name: 'BSc (Hons) Computing',
    kind: 'First Class Honours',
    year: '2026',
    color: '#4DA1FF',
    org: 'Itahari International College, London Metropolitan University',
    location: 'Morang, Nepal',
    details: ['Graduated with First Class Honours.', 'Focused on full-stack web engineering, relational databases, and software architecture.'],
  },
  {
    id: 'plus-two',
    name: '+2 Higher Secondary',
    kind: 'Education',
    year: '2022',
    color: '#4DA1FF',
    org: 'Dharan Adarsha College',
    location: 'Dharan, Nepal',
    details: ['Completed higher secondary education in Science.'],
  },
  {
    id: 'see',
    name: 'SEE (Secondary Education)',
    kind: 'Education',
    year: '2020',
    color: '#4DA1FF',
    org: 'Summit Secondary Boarding School',
    location: 'Dharan, Nepal',
    details: ['Completed Secondary Education Examination in Dharan.'],
  },
];

const TOOLBOX_COLORS = [
  { color: '#4DA1FF', dark: '#2E7CE0' },
  { color: '#4DA1FF', dark: '#2E7CE0' },
  { color: '#E35336', dark: '#C13B20' },
  { color: '#F2B93B', dark: '#D2981C' },
];

function SkillLogo({ name }: { name: string }) {
  if (name === 'JavaScript') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" rx="5" fill="#F7DF1E" />
        <text x="12" y="17" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#111113" fontFamily="system-ui, sans-serif">JS</text>
      </svg>
    );
  }
  if (name === 'TypeScript') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" rx="5" fill="#3178C6" />
        <text x="12" y="17" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FFFFFF" fontFamily="system-ui, sans-serif">TS</text>
      </svg>
    );
  }
  if (name === 'Python') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2c-3.3 0-3 1.4-3 1.4V5h3v1H7.5S5 5.7 5 9.2c0 3.5 2.2 3.4 2.2 3.4H8.5v-1.7s-.1-2.2 2.2-2.2h3.6s2 0 2-1.9V3.8S16.6 2 12 2Z" fill="#3776AB" />
        <path d="M12 22c3.3 0 3-1.4 3-1.4V19h-3v-1h4.5s2.5.3 2.5-3.2c0-3.5-2.2-3.4-2.2-3.4h-1.3v1.7s.1 2.2-2.2 2.2H9.7s-2 0-2 1.9v3s-.3 1.8 4.3 1.8Z" fill="#FFD43B" />
      </svg>
    );
  }
  if (name === 'React') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#087EA4" strokeWidth="1.4" aria-hidden="true">
        <circle cx="12" cy="12" r="2.2" fill="#087EA4" stroke="none" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" />
      </svg>
    );
  }
  if (name === 'Next.js') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="10.5" fill="#111113" />
        <path d="M8.5 16V8l8.2 10.2M15.5 8v5.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (name === 'Vite') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M13.5 2L5 13h6l-1 9 9-11h-6l.5-9Z" fill="#646CFF" stroke="#FFCA28" strokeWidth="1.2" strokeLinejoin="round" />
      </svg>
    );
  }
  if (name === 'Node.js') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <polygon points="12,2 20.5,7 20.5,17 12,22 3.5,17 3.5,7" fill="#5FA04E" />
        <text x="12" y="15.2" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FFFFFF" fontFamily="system-ui, sans-serif">JS</text>
      </svg>
    );
  }
  if (name === 'Express') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" rx="5" fill="#18181B" />
        <text x="12" y="15.5" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#FFFFFF" fontFamily="system-ui, sans-serif">ex</text>
      </svg>
    );
  }
  if (name === 'FastAPI') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="10.5" fill="#009688" />
        <path d="M12.5 5.5 8 13h4l-.8 5.5L16 11h-4l.5-5.5Z" fill="#FFFFFF" />
      </svg>
    );
  }
  if (name === 'PostgreSQL') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#336791" strokeWidth="1.7" aria-hidden="true">
        <ellipse cx="12" cy="6.5" rx="7" ry="3" fill="#336791" fillOpacity="0.16" />
        <path d="M5 6.5v11c0 1.66 3.13 3 7 3s7-1.34 7-3v-11" />
        <path d="M5 12c0 1.66 3.13 3 7 3s7-1.34 7-3" />
      </svg>
    );
  }
  if (name === 'MySQL') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00758F" strokeWidth="1.7" aria-hidden="true">
        <ellipse cx="12" cy="6.5" rx="7" ry="3" fill="#F29111" fillOpacity="0.22" />
        <path d="M5 6.5v11c0 1.66 3.13 3 7 3s7-1.34 7-3v-11" />
      </svg>
    );
  }
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F05032" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <circle cx="7" cy="6" r="2.2" />
      <circle cx="17" cy="12" r="2.2" />
      <circle cx="7" cy="18" r="2.2" />
      <path d="M7 8.2v7.6M9 7.2c3 1.2 4.8 2.5 6 3.6" />
    </svg>
  );
}

function FooterIcon({ id }: { id: string }) {
  if (id === 'github') {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    );
  }
  if (id === 'linkedin') {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }
  if (id === 'leetcode') {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
      </svg>
    );
  }
  if (id === 'instagram') {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    );
  }
  if (id === 'youtube') {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3v6Z" />
      </svg>
    );
  }
  if (id === 'resume') {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    );
  }
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

export function AboutPage({
  onOpenContact,
  onOpenResume,
}: {
  onOpenContact: () => void;
  onOpenResume: () => void;
}) {
  const prefersReduced = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== 'undefined' && window.innerWidth > 640
  );
  const [mobileFocus, setMobileFocus] = useState<'photo' | 'index'>('photo');
  const [expandedRowId, setExpandedRowId] = useState<string | null>('wabu-tech');
  const [activeFolder, setActiveFolder] = useState<string | null>(null);
  const [previewFile, setPreviewFile] = useState<{
    file: OffClockItem;
    originRect: DOMRect | null;
  } | null>(null);

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth > 640);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <main className="about-mac">
      {/* 1. Centred Hero + Large Open Folder with 4 Peeking Items */}
      <section className="about-folder-hero">
        <h1 className="about-folder-hero__headline">
          I&apos;m Abdul, a <span className="no-wrap">full-stack</span> developer.{' '}
          <span className="about-mac__muted">Here&apos;s what&apos;s inside.</span>
        </h1>

        <div className="big-folder" aria-label="Developer folder overview">
          <div className="big-folder__back" aria-hidden="true">
            <span className="big-folder__tab" />
          </div>

          <div className="big-folder__items">
            {/* 1. Photo Print */}
            <motion.div
              className={`folder-item folder-item--photo${mobileFocus === 'photo' ? ' is-mobile-front' : ''}`}
              initial={prefersReduced ? { opacity: 1, y: 0, rotate: -7 } : { opacity: 0, y: 56, rotate: -3 }}
              animate={{ opacity: 1, y: 0, rotate: isDesktop ? -7 : -4 }}
              transition={prefersReduced ? { duration: 0 } : { type: 'spring', stiffness: 220, damping: 22, delay: 0.05 }}
              whileHover={isDesktop && !prefersReduced ? { y: -14, rotate: 0, zIndex: 20 } : undefined}
              drag={isDesktop && !prefersReduced}
              dragMomentum={false}
              onClick={() => {
                if (!isDesktop) setMobileFocus('photo');
              }}
            >
              <img src="/images/rajak.jpg" alt={PORTFOLIO_CONFIG.fullName} draggable={false} />
              <span>{PORTFOLIO_CONFIG.name}</span>
            </motion.div>

            {/* 2. Index Card */}
            <motion.div
              className={`folder-item folder-item--index${mobileFocus === 'index' ? ' is-mobile-front' : ''}`}
              initial={prefersReduced ? { opacity: 1, y: 0, rotate: -2 } : { opacity: 0, y: 64, rotate: 1 }}
              animate={{ opacity: 1, y: 0, rotate: isDesktop ? -2 : 5 }}
              transition={prefersReduced ? { duration: 0 } : { type: 'spring', stiffness: 220, damping: 22, delay: 0.12 }}
              whileHover={isDesktop && !prefersReduced ? { y: -14, rotate: 0, zIndex: 20 } : undefined}
              drag={isDesktop && !prefersReduced}
              dragMomentum={false}
              onClick={() => {
                if (!isDesktop) {
                  setMobileFocus((prev) => (prev === 'index' ? 'photo' : 'index'));
                }
              }}
            >
              <span className="index-card__title">Developer Index</span>
              <dl className="index-card__list">
                <div>
                  <dt>Experience</dt>
                  <dd>Wabu Tech · 12 features</dd>
                </div>
                <div>
                  <dt>Degree</dt>
                  <dd>BSc (Hons) Computing · First Class</dd>
                </div>
                <div>
                  <dt>Location</dt>
                  <dd>Dharan, Nepal</dd>
                </div>
              </dl>
            </motion.div>

            {/* 3. Yellow Sticky Note */}
            <motion.div
              className="folder-item folder-item--sticky"
              initial={prefersReduced ? { opacity: 1, y: 0, rotate: 4 } : { opacity: 0, y: 58, rotate: 1 }}
              animate={{ opacity: 1, y: 0, rotate: 4 }}
              transition={prefersReduced ? { duration: 0 } : { type: 'spring', stiffness: 220, damping: 22, delay: 0.18 }}
              whileHover={isDesktop && !prefersReduced ? { y: -14, rotate: 0, zIndex: 20 } : undefined}
              drag={isDesktop && !prefersReduced}
              dragMomentum={false}
            >
              <span className="sticky-status">
                <span className="about-status__dot" aria-hidden="true" />
                Status
              </span>
              <strong>Open to remote &amp; Nepal roles</strong>
            </motion.div>

            {/* 4. Mini Certificate */}
            <motion.div
              className="folder-item folder-item--cert"
              initial={prefersReduced ? { opacity: 1, y: 0, rotate: 8 } : { opacity: 0, y: 60, rotate: 3 }}
              animate={{ opacity: 1, y: 0, rotate: 8 }}
              transition={prefersReduced ? { duration: 0 } : { type: 'spring', stiffness: 220, damping: 22, delay: 0.24 }}
              whileHover={isDesktop && !prefersReduced ? { y: -14, rotate: 0, zIndex: 20 } : undefined}
              drag={isDesktop && !prefersReduced}
              dragMomentum={false}
            >
              <span className="cert-seal" aria-hidden="true">★</span>
              <span className="cert-kicker">BSc (Hons)</span>
              <strong>First Class Honours</strong>
              <span className="cert-sub">London Met · 2026</span>
            </motion.div>
          </div>

          <div className="big-folder__front">
            <dl className="big-folder__flap-info">
              <div>
                <dt>Experience</dt>
                <dd>Wabu Tech, 12 features</dd>
              </div>
              <div>
                <dt>Degree</dt>
                <dd>BSc Hons, First Class</dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>Dharan, Nepal</dd>
              </div>
            </dl>
          </div>
        </div>

        <p className="about-folder-hero__bio">{PORTFOLIO_CONFIG.bio}</p>
        <button type="button" className="mac-btn mac-btn--primary about-folder-hero__cta" onClick={onOpenContact}>
          Get in touch
        </button>
      </section>

      {/* 3. Experience + Education Finder List */}
      <section className="about-mac__section">
        <div className="about-mac__section-head">
          <h2>Experience &amp; Education</h2>
          <span>Click any row to expand details</span>
        </div>

        <div className="about-finder">
          <div className="about-finder__head">
            <span>Name</span>
            <span>Kind</span>
            <span>Year</span>
          </div>

          {TIMELINE_ROWS.map((row) => {
            const isOpen = expandedRowId === row.id;
            return (
              <div key={row.id} className="about-finder__group">
                <button
                  type="button"
                  className={`about-finder__row${isOpen ? ' is-selected' : ''}`}
                  onClick={() => setExpandedRowId(isOpen ? null : row.id)}
                  aria-expanded={isOpen}
                >
                  <span className="about-finder__name">
                    <span
                      className="about-finder__chevron"
                      aria-hidden="true"
                    >
                      {isOpen ? '▾' : '▸'}
                    </span>
                    <span
                      className="finder-list__mini-folder"
                      style={{ background: row.color }}
                      aria-hidden="true"
                    />
                    {row.name}
                  </span>
                  <span className="about-finder__kind">{row.kind}</span>
                  <span className="about-finder__year">{row.year}</span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="about-finder__details"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="about-finder__details-inner">
                        <p className="about-finder__org">
                          {row.org} · {row.location}
                        </p>
                        <ul>
                          {row.details.map((d) => (
                            <li key={d}>{d}</li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Toolbox: 4 macOS Folders */}
      <section className="about-mac__section">
        <div className="about-mac__section-head">
          <h2>Toolbox</h2>
          <span>Hover or tap a folder</span>
        </div>

        <div className="toolbox-folders">
          {PORTFOLIO_CONFIG.skills.map((group, i) => {
            const palette = TOOLBOX_COLORS[i % TOOLBOX_COLORS.length];
            const isOpen = activeFolder === group.group;
            return (
              <div
                key={group.group}
                className={`toolbox-folder${isOpen ? ' is-open' : ''}`}
                style={
                  {
                    '--folder-color': palette.color,
                    '--folder-dark': palette.dark,
                  } as CSSProperties
                }
                onMouseEnter={() => setActiveFolder(group.group)}
                onMouseLeave={() => setActiveFolder((prev) => (prev === group.group ? null : prev))}
                onClick={() =>
                  setActiveFolder((prev) => (prev === group.group ? null : group.group))
                }
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveFolder((prev) => (prev === group.group ? null : group.group));
                  }
                }}
              >
                <div className="toolbox-folder__shell">
                  <div className="toolbox-folder__back">
                    <span className="toolbox-folder__tab" />
                  </div>

                  {/* Fanned skill cards with language/tech logos on hover/tap */}
                  <div className="toolbox-folder__fan" aria-hidden="true">
                    {group.items.slice(0, 3).map((skill, idx) => (
                      <span
                        key={skill}
                        className={`toolbox-fan-card toolbox-fan-card--${idx}`}
                      >
                        <SkillLogo name={skill} />
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>

                  <div className="toolbox-folder__front" />
                </div>

                <div className="toolbox-folder__label">
                  <strong>{group.group}</strong>
                  <p>{group.items.join(' · ')}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Off the Clock: 4 macOS Files -> QuickLook Preview */}
      <section className="about-mac__section">
        <div className="about-mac__section-head">
          <h2>Off the Clock</h2>
          <span>Click any file to open preview</span>
        </div>

        <div className="clock-files">
          {OFF_THE_CLOCK_ITEMS.map((file) => (
            <button
              key={file.id}
              type="button"
              className="clock-file"
              onClick={(e) => {
                const sheet = e.currentTarget.querySelector('.clock-file__sheet');
                setPreviewFile({
                  file,
                  originRect: sheet
                    ? sheet.getBoundingClientRect()
                    : e.currentTarget.getBoundingClientRect(),
                });
              }}
            >
              <div className="clock-file__sheet" aria-hidden="true">
                <span className="clock-file__fold" />
                <span
                  className="clock-file__badge"
                  style={{ background: file.accent }}
                >
                  {file.ext}
                </span>
              </div>
              <div className="clock-file__text">
                <strong>{file.filename}</strong>
                <p>{file.teaser}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 6. Sans-serif Icon Footer with Visible Labels */}
      <footer className="about-mac__footer">
        <div className="about-mac__footer-links">
          {PORTFOLIO_CONFIG.socials.map((s) => (
            <a
              key={s.id}
              href={s.url}
              target={s.url.startsWith('http') ? '_blank' : undefined}
              rel={s.url.startsWith('http') ? 'noreferrer' : undefined}
              className="about-social-pill"
            >
              <FooterIcon id={s.id} />
              <span>{s.label}</span>
            </a>
          ))}
          <button
            type="button"
            className="about-social-pill about-social-pill--dark"
            onClick={onOpenResume}
          >
            <FooterIcon id="resume" />
            <span>Resume PDF</span>
          </button>
        </div>
      </footer>

      {/* QuickLook Preview Window for Off the Clock Files */}
      <AnimatePresence>
        {previewFile && (
          <OffClockModal
            file={previewFile.file}
            originRect={previewFile.originRect}
            onClose={() => setPreviewFile(null)}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
