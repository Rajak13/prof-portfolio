import { useRef, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { AboutPage } from './components/AboutPage';
import { ContactModal } from './components/ContactModal';
import { FolderDetailModal } from './components/FolderDetailModal';
import { HeroStickers } from './components/HeroStickers';
import { IsometricFolders } from './components/IsometricFolders';
import { MacWidgets } from './components/MacWidgets';
import { PubooksModal } from './components/PubooksModal';
import { ResumeModal } from './components/ResumeModal';
import { JournalsPage } from './components/JournalsPage';
import { JournalStudio } from './components/JournalStudio';
import { TopBar, type ActiveRoute } from './components/TopBar';
import { PORTFOLIO_CONFIG, type FolderItem } from './config/portfolio';

export function App() {
  const workRef = useRef<HTMLElement | null>(null);
  const [isStudio, setIsStudio] = useState(
    () =>
      window.location.pathname === '/journal-studio' ||
      window.location.hash === '#journal-studio'
  );
  const [route, setRoute] = useState<ActiveRoute>(() => {
    if (window.location.pathname.startsWith('/journals')) return 'journals';
    if (window.location.pathname === '/about') return 'about';
    return 'work';
  });
  const [initialJournalId] = useState<string | null>(() => {
    const match = window.location.pathname.match(/^\/journals\/([^/]+)$/);
    return match ? match[1] : null;
  });
  const [contactOpen, setContactOpen] = useState(false);
  const [pubooksOpen, setPubooksOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [openedFolder, setOpenedFolder] = useState<{
    folder: FolderItem;
    originRect: DOMRect | null;
  } | null>(null);

  if (isStudio) {
    return (
      <div className="mac-shell">
        <JournalStudio
          onBack={() => {
            window.history.replaceState(null, '', '/');
            setIsStudio(false);
            setRoute('journals');
          }}
        />
      </div>
    );
  }

  return (
    <div className={`mac-shell${route === 'work' ? ' mac-shell--work' : ''}`}>
      <TopBar
        route={route}
        onNavigate={(next) => {
          setOpenedFolder(null);
          setRoute(next);
          window.history.replaceState(null, '', next === 'work' ? '/' : `/${next}`);
        }}
        onOpenContact={() => setContactOpen(true)}
        onOpenPubooks={() => setPubooksOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
        startLabel={route === 'about' ? 'Get in touch' : 'Start a project'}
      />

      {route === 'work' ? (
        <main ref={workRef} className="mac-work">
          <HeroStickers boundsRef={workRef} />

          <section className="mac-hero" aria-label="Introduction">
            <h1 className="mac-hero__headline">
              {PORTFOLIO_CONFIG.headlineLead}{' '}
              <span className="mac-hero__muted">{PORTFOLIO_CONFIG.headlineMuted}</span>
            </h1>

            <a
              href={`mailto:${PORTFOLIO_CONFIG.email}`}
              className="mac-btn mac-btn--primary"
            >
              Get in touch
            </a>

            <MacWidgets />
          </section>

          <IsometricFolders
            onOpenFolder={(folder, originRect) =>
              setOpenedFolder({ folder, originRect })
            }
          />
        </main>
      ) : route === 'about' ? (
        <AboutPage
          onOpenContact={() => setContactOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />
      ) : (
        <JournalsPage
          initialNoteId={initialJournalId}
          onOpenProject={(projectId, rect) => {
            const match = PORTFOLIO_CONFIG.folders.find((f) => f.id === projectId);
            if (match) setOpenedFolder({ folder: match, originRect: rect });
          }}
        />
      )}

      <AnimatePresence>
        {openedFolder && (
          <FolderDetailModal
            key={openedFolder.folder.id}
            folder={openedFolder.folder}
            originRect={openedFolder.originRect}
            onSelectFolder={(next, rect) =>
              setOpenedFolder({ folder: next, originRect: rect })
            }
            onClose={() => setOpenedFolder(null)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {contactOpen && <ContactModal onClose={() => setContactOpen(false)} />}
      </AnimatePresence>

      <AnimatePresence>
        {pubooksOpen && <PubooksModal onClose={() => setPubooksOpen(false)} />}
      </AnimatePresence>

      <AnimatePresence>
        {resumeOpen && <ResumeModal onClose={() => setResumeOpen(false)} />}
      </AnimatePresence>
    </div>
  );
}

export default App;
