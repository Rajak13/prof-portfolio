import { useEffect, useState, type CSSProperties } from 'react';
import { motion } from 'motion/react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';
import { MarkdownBody } from './MarkdownBody';

export interface MarginNote {
  label: 'Stack' | 'Tradeoff' | 'What broke';
  text: string;
}

export interface PublishedJournal {
  id: string;
  title: string;
  date: string;
  readTime: string;
  summary: string;
  markdown: string;
  projectId?: string;
  folderColor?: string;
  folderDark?: string;
  marginNotes?: MarginNote[];
}

const PROJECT_MAP: Record<string, string> = {
  'realtime-elevare': 'elevare',
  'multitenant-basai': 'basai',
  'wabu-internship': 'wabu-tech',
};

const MARGIN_NOTES: Record<string, MarginNote[]> = {
  'realtime-elevare': [
    { label: 'Stack', text: 'Next.js, Express, Socket.io, FastAPI, PostgreSQL.' },
    {
      label: 'Tradeoff',
      text: 'Separated real-time Socket.io rooms from Python AI summarization so LLM calls never block chat or whiteboard sync.',
    },
    {
      label: 'What broke',
      text: 'Mobile reconnect drops, stale room state, and un-debounced whiteboard snapshots under 30+ real users.',
    },
  ],
  'multitenant-basai': [
    { label: 'Stack', text: 'Next.js 16, Django REST Framework, PostgreSQL, eSewa & Khalti.' },
    {
      label: 'Tradeoff',
      text: 'Built a live reactive preview inside the onboarding wizard instead of static form steps.',
    },
  ],
  'wabu-internship': [
    { label: 'Stack', text: 'React, Next.js, TypeScript, feature-branch Git & PR reviews.' },
    {
      label: 'Tradeoff',
      text: 'Extracted reusable form and calendar primitives early to speed up later tickets.',
    },
  ],
};

function calcReadTime(markdown: string) {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 180))} min read`;
}

const FALLBACK_ENTRIES: PublishedJournal[] = PORTFOLIO_CONFIG.journals.map((j) => {
  const markdown = j.body.join('\n\n');
  return {
    id: j.id,
    title: j.title,
    date: j.date,
    readTime: calcReadTime(markdown),
    summary: j.summary,
    markdown,
    projectId: PROJECT_MAP[j.id],
  };
});

export function JournalsPage({
  initialNoteId,
  onOpenProject,
}: {
  initialNoteId?: string | null;
  onOpenProject: (projectId: string, rect: DOMRect | null) => void;
}) {
  const [entries, setEntries] = useState<PublishedJournal[]>(FALLBACK_ENTRIES);
  const [selectedId, setSelectedId] = useState<string | null>(initialNoteId ?? null);
  const [liftingId, setLiftingId] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const apiRes = await fetch('/api/journals');
        if (apiRes.ok) {
          const data = (await apiRes.json()) as { entries?: PublishedJournal[] };
          if (!cancelled && data.entries?.length) {
            setEntries(data.entries);
            return;
          }
        }
      } catch {
        // Fallback
      }
      try {
        const jsonRes = await fetch('/journals.json');
        if (jsonRes.ok) {
          const list = (await jsonRes.json()) as PublishedJournal[];
          if (!cancelled && list.length) setEntries(list);
        }
      } catch {
        // Keep config fallback
      }
    };
    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  const activeIndex = selectedId ? entries.findIndex((e) => e.id === selectedId) : -1;
  const activeEntry = activeIndex >= 0 ? entries[activeIndex] : null;
  const nextEntry =
    activeIndex >= 0 ? entries[(activeIndex + 1) % entries.length] : null;

  const openNote = (id: string) => {
    setSelectedId(id);
    window.history.replaceState(null, '', `/journals/${id}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const backToIndex = () => {
    setSelectedId(null);
    window.history.replaceState(null, '', '/journals');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (activeEntry) {
    const projectId = activeEntry.projectId || PROJECT_MAP[activeEntry.id];
    const folder = projectId
      ? PORTFOLIO_CONFIG.folders.find((f) => f.id === projectId)
      : undefined;
    const tabColor = activeEntry.folderColor || folder?.color || '#4DA1FF';
    const marginNotes = activeEntry.marginNotes?.length
      ? activeEntry.marginNotes
      : MARGIN_NOTES[activeEntry.id] ?? [];

    return (
      <main className="jarticle-page">
        <div className="jarticle-top">
          <button type="button" className="jarticle-back" onClick={backToIndex}>
            ← Back to all notes
          </button>
        </div>

        <motion.article
          key={activeEntry.id}
          className="jarticle-sheet"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Folder tab on top-left of the centred white sheet */}
          {folder && (
            <button
              type="button"
              className="jarticle-sheet__tab"
              style={{
                background: tabColor,
                color: tabColor.toUpperCase() === '#F2B93B' ? '#141110' : '#FFFFFF',
              }}
              onClick={(e) =>
                onOpenProject(folder.id, e.currentTarget.getBoundingClientRect())
              }
            >
              {folder.name} ↗
            </button>
          )}

          <div className="jarticle-sheet__grid">
            <div className="jarticle-sheet__main">
              <div className="jarticle-meta">
                <span>{activeEntry.date}</span>
                <span>·</span>
                <span>{calcReadTime(activeEntry.markdown)}</span>
              </div>

              <h1 className="jarticle-title">{activeEntry.title}</h1>
              <p className="jarticle-lead">{activeEntry.summary}</p>

              {/* Verified Elevare Architecture Diagram */}
              {activeEntry.id === 'realtime-elevare' && (
                <figure className="jarticle-diagram" aria-label="Elevare service architecture diagram">
                  <svg viewBox="0 0 680 236" className="jarticle-diagram__svg" fill="none">
                    {/* Browser */}
                    <rect x="16" y="88" width="132" height="56" rx="10" fill="#FFFFFF" stroke="#111113" strokeOpacity="0.18" />
                    <text x="82" y="112" textAnchor="middle" fontSize="12" fontWeight="600" fill="#111113">Browser</text>
                    <text x="82" y="128" textAnchor="middle" fontSize="10" fill="#8A8A92">React · Socket.io</text>

                    {/* Arrow Browser -> Next.js */}
                    <line x1="148" y1="116" x2="188" y2="116" stroke="#111113" strokeOpacity="0.4" strokeWidth="1.4" />
                    <polygon points="188,112 196,116 188,120" fill="#111113" fillOpacity="0.55" />

                    {/* Next.js */}
                    <rect x="196" y="76" width="142" height="80" rx="10" fill="#EAF3FF" stroke="#4DA1FF" strokeWidth="1.4" />
                    <text x="267" y="102" textAnchor="middle" fontSize="12" fontWeight="600" fill="#111113">Next.js Server</text>
                    <text x="267" y="118" textAnchor="middle" fontSize="10" fill="#5C5C64">/api/* rewrites</text>
                    <text x="267" y="133" textAnchor="middle" fontSize="10" fill="#5C5C64">/api/generate-summary</text>

                    {/* Arrow Next.js -> Express */}
                    <path d="M338 98 H392" stroke="#111113" strokeOpacity="0.4" strokeWidth="1.4" />
                    <polygon points="392,94 400,98 392,102" fill="#111113" fillOpacity="0.55" />
                    <text x="369" y="88" textAnchor="middle" fontSize="9.5" fill="#8A8A92">REST + WS</text>

                    {/* Express API */}
                    <rect x="400" y="34" width="136" height="68" rx="10" fill="#FFFFFF" stroke="#111113" strokeOpacity="0.22" />
                    <text x="468" y="59" textAnchor="middle" fontSize="12" fontWeight="600" fill="#111113">Express API</text>
                    <text x="468" y="75" textAnchor="middle" fontSize="10" fill="#8A8A92">Node.js · Socket.io</text>
                    <text x="468" y="89" textAnchor="middle" fontSize="9.5" fill="#8A8A92">POST /notes/:id/summary</text>

                    {/* Arrow Express -> PostgreSQL */}
                    <line x1="536" y1="68" x2="566" y2="68" stroke="#336791" strokeWidth="1.4" />
                    <polygon points="566,64 574,68 566,72" fill="#336791" />

                    {/* PostgreSQL */}
                    <rect x="574" y="40" width="94" height="56" rx="10" fill="#FFFFFF" stroke="#336791" strokeWidth="1.4" />
                    <text x="621" y="65" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#336791">PostgreSQL</text>
                    <text x="621" y="81" textAnchor="middle" fontSize="9.5" fill="#8A8A92">pg Pool (20)</text>

                    {/* Branch Next.js -> FastAPI (Dev) */}
                    <path d="M267 156 V190 H392" stroke="#009688" strokeWidth="1.4" strokeDasharray="4 3" />
                    <polygon points="392,186 400,190 392,194" fill="#009688" />
                    <text x="334" y="182" textAnchor="middle" fontSize="9.5" fill="#009688">Dev</text>

                    {/* FastAPI (Dev) */}
                    <rect x="400" y="160" width="136" height="58" rx="10" fill="#FFFFFF" stroke="#009688" strokeWidth="1.4" />
                    <text x="468" y="184" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#009688">FastAPI (:8001)</text>
                    <text x="468" y="200" textAnchor="middle" fontSize="9.5" fill="#8A8A92">BART / PEGASUS · LRU</text>

                    {/* Prod: Groq API */}
                    <path d="M536 189 H566" stroke="#E35336" strokeWidth="1.4" strokeDasharray="4 3" />
                    <rect x="574" y="164" width="94" height="50" rx="10" fill="#FCEEEB" stroke="#E35336" strokeWidth="1.3" />
                    <text x="621" y="186" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#E35336">Groq API</text>
                    <text x="621" y="201" textAnchor="middle" fontSize="9.5" fill="#8A8A92">Prod AI</text>
                  </svg>
                  <figcaption className="jarticle-diagram__cap">
                    Only Express connects to PostgreSQL. Next.js routes summarization to FastAPI in dev or Groq in prod, then saves the result via Express.
                  </figcaption>
                </figure>
              )}

              <div className="jarticle-divider" />
              <MarkdownBody markdown={activeEntry.markdown} />

              {nextEntry && nextEntry.id !== activeEntry.id && (
                <div className="jarticle-next">
                  <button
                    type="button"
                    className="jarticle-next__btn"
                    onClick={() => openNote(nextEntry.id)}
                  >
                    <span>Next note →</span>
                    <strong>{nextEntry.title}</strong>
                  </button>
                </div>
              )}
            </div>

            {/* Margin Notes beside paragraphs (move inline on mobile) */}
            {marginNotes.length > 0 && (
              <aside className="jarticle-margins" aria-label="Margin notes">
                {marginNotes.map((note) => (
                  <div key={note.label} className="jarticle-margin-note">
                    <span className="jarticle-margin-note__label">{note.label}</span>
                    <p>{note.text}</p>
                  </div>
                ))}
              </aside>
            )}
          </div>
        </motion.article>
      </main>
    );
  }

  return (
    <main className="jindex-page">
      <header className="jwin-header">
        <h1 className="jwin-headline">
          Notes from shipping.{' '}
          <span className="jwin-headline__muted">And breaking things.</span>
        </h1>
      </header>

      <section className="jindex-folders" aria-label="Journal folders">
        {entries.map((entry) => {
          const projectId = entry.projectId || PROJECT_MAP[entry.id];
          const folder = projectId
            ? PORTFOLIO_CONFIG.folders.find((f) => f.id === projectId)
            : undefined;
          const color = entry.folderColor || folder?.color || '#4DA1FF';
          const dark = entry.folderDark || folder?.colorDark || '#2E7CE0';
          const isYellow = color.toUpperCase() === '#F2B93B';
          const flapInk = isYellow ? '#141110' : '#FFFFFF';
          const flapMuted = isYellow ? 'rgba(20, 17, 16, 0.72)' : 'rgba(255, 255, 255, 0.85)';
          const readTime = calcReadTime(entry.markdown);

          return (
            <button
              key={entry.id}
              type="button"
              className={`jfolder${liftingId === entry.id ? ' is-lifting' : ''}`}
              style={
                {
                  '--folder-color': color,
                  '--folder-dark': dark,
                } as CSSProperties
              }
              onClick={() => {
                setLiftingId(entry.id);
                window.setTimeout(() => {
                  setLiftingId(null);
                  openNote(entry.id);
                }, 130);
              }}
            >
              <div className="jfolder__shell">
                <div className="jfolder__back">
                  <span className="jfolder__tab" />
                </div>

                {/* Peeking white paper sheet with title, year & project */}
                <div className="jfolder__sheet">
                  <div className="jfolder__sheet-top">
                    <span>{folder?.name ?? 'Note'}</span>
                    <span>{entry.date}</span>
                  </div>
                  <strong className="jfolder__sheet-title">{entry.title}</strong>
                </div>

                {/* Front flap with note summary and read time */}
                <div
                  className="jfolder__front"
                  style={{ color: flapInk }}
                >
                  <p className="jfolder__flap-summary">{entry.summary}</p>
                  <span
                    className="jfolder__flap-time"
                    style={{ color: flapMuted }}
                  >
                    {readTime}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </section>
    </main>
  );
}
