import { useEffect, useState, type FormEvent } from 'react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';
import { MarkdownBody } from './MarkdownBody';
import type { PublishedJournal } from './JournalsPage';

const FOLDER_SWATCHES = [
  { name: 'Blue', color: '#4DA1FF', dark: '#2E7CE0' },
  { name: 'Terracotta', color: '#E35336', dark: '#C13B20' },
  { name: 'Amber', color: '#F2B93B', dark: '#D2981C' },
] as const;

function estimateReadTime(text: string) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 180))} min read`;
}

function slugify(title: string) {
  return (
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || `journal-${Date.now()}`
  );
}

export function JournalStudio({ onBack }: { onBack: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authed, setAuthed] = useState(false);
  const [authError, setAuthError] = useState('');
  const [checking, setChecking] = useState(false);

  const [entries, setEntries] = useState<PublishedJournal[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(String(new Date().getFullYear()));
  const [summary, setSummary] = useState('');
  const [projectId, setProjectId] = useState('elevare');
  const [folderColor, setFolderColor] = useState('#4DA1FF');
  const [folderDark, setFolderDark] = useState('#2E7CE0');
  const [markdown, setMarkdown] = useState(
    '## Context\n\nWrite your thoughts here using **bold**, `inline code`, lists, or `>` quotes.\n\n- Key takeaway one\n- Key takeaway two'
  );
  const [publishState, setPublishState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [publishMsg, setPublishMsg] = useState('');

  useEffect(() => {
    if (!authed) return;
    const load = async () => {
      try {
        const res = await fetch('/api/journals');
        if (res.ok) {
          const data = (await res.json()) as { entries?: PublishedJournal[] };
          if (data.entries) setEntries(data.entries);
          return;
        }
      } catch {
        // Fallback
      }
      try {
        const res = await fetch('/journals.json');
        if (res.ok) setEntries((await res.json()) as PublishedJournal[]);
      } catch {
        // Ignore
      }
    };
    void load();
  }, [authed]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setChecking(true);
    setAuthError('');

    try {
      const res = await fetch('/api/journals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'auth', email, password }),
      });

      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        setAuthError(err.error || 'Invalid credentials');
        setChecking(false);
        return;
      }

      setAuthed(true);
    } catch {
      setAuthError('Could not reach /api/journals (deploy on Vercel with env vars).');
    } finally {
      setChecking(false);
    }
  };

  const handlePublish = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !markdown.trim()) return;
    setPublishState('saving');
    setPublishMsg('');

    const entry: PublishedJournal = {
      id: editingId || slugify(title),
      title: title.trim(),
      date: date.trim() || String(new Date().getFullYear()),
      readTime: estimateReadTime(markdown),
      summary: summary.trim() || title.trim(),
      markdown: markdown.trim(),
      projectId: projectId || undefined,
      folderColor,
      folderDark,
    };

    try {
      const res = await fetch('/api/journals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'publish', email, password, entry }),
      });

      const data = (await res.json()) as { entries?: PublishedJournal[]; error?: string };
      if (!res.ok) {
        setPublishState('error');
        setPublishMsg(data.error || 'Publish failed');
        return;
      }

      if (data.entries) setEntries(data.entries);
      setEditingId(entry.id);
      setPublishState('saved');
      setPublishMsg('Published & committed to GitHub.');
    } catch {
      setPublishState('error');
      setPublishMsg('Failed to publish');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch('/api/journals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'delete', email, password, id }),
      });
      const data = (await res.json()) as { entries?: PublishedJournal[] };
      if (res.ok && data.entries) {
        setEntries(data.entries);
        if (editingId === id) {
          setEditingId(null);
          setTitle('');
          setSummary('');
        }
      }
    } catch {
      // Ignore
    }
  };

  const startNew = () => {
    setEditingId(null);
    setTitle('');
    setDate(String(new Date().getFullYear()));
    setSummary('');
    setMarkdown('## Context\n\nWrite here...');
    setPublishState('idle');
    setPublishMsg('');
  };

  const loadEntry = (entry: PublishedJournal) => {
    setEditingId(entry.id);
    setTitle(entry.title);
    setDate(entry.date);
    setSummary(entry.summary);
    setMarkdown(entry.markdown);
    setProjectId(entry.projectId || '');
    setFolderColor(entry.folderColor || '#4DA1FF');
    setFolderDark(entry.folderDark || '#2E7CE0');
    setPublishState('idle');
    setPublishMsg('');
  };

  if (!authed) {
    return (
      <main className="studio-auth-wrap">
        <form className="contact-sheet studio-auth-card" onSubmit={handleLogin}>
          <div className="contact-sheet__bar">
            <div className="macos-lights">
              <button type="button" className="macos-light macos-light--close" onClick={onBack} aria-label="Back" />
              <span className="macos-light macos-light--min" />
              <span className="macos-light macos-light--max" />
            </div>
            <span className="contact-sheet__title">Journal Studio</span>
            <span />
          </div>

          <div className="contact-form">
            <div className="contact-form__head">
              <h2>Sign in to write.</h2>
              <p>Protected by JOURNAL_ADMIN_EMAIL &amp; JOURNAL_ADMIN_PASSWORD.</p>
            </div>

            <div className="contact-fields">
              <label className="contact-field">
                <span>Admin Email</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                />
              </label>

              <label className="contact-field">
                <span>Password</span>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                />
              </label>
            </div>

            {authError && <p className="studio-error">{authError}</p>}

            <div className="contact-form__foot">
              <button type="submit" className="mac-btn mac-btn--primary" disabled={checking}>
                {checking ? 'Checking…' : 'Unlock Studio →'}
              </button>
              <button type="button" className="contact-copy-btn" onClick={onBack}>
                ← Back to portfolio
              </button>
            </div>
          </div>
        </form>
      </main>
    );
  }

  return (
    <main className="studio-writer">
      <div className="studio-writer__bar">
        <div className="studio-writer__left">
          <button type="button" className="mac-btn mac-btn--ghost" onClick={onBack}>
            ← Portfolio
          </button>
          <button type="button" className="mac-btn mac-btn--ghost" onClick={startNew}>
            + New Entry
          </button>
        </div>

        <div className="studio-writer__right">
          {publishMsg && <span className="studio-status">{publishMsg}</span>}
          <button
            type="button"
            className="mac-btn mac-btn--primary"
            onClick={handlePublish}
            disabled={publishState === 'saving'}
          >
            {publishState === 'saving' ? 'Publishing…' : editingId ? 'Update & Publish' : 'Publish Journal'}
          </button>
        </div>
      </div>

      <div className="studio-writer__grid">
        <aside className="studio-sidebar">
          <span className="about-section-label">Published ({entries.length})</span>
          {entries.map((entry) => (
            <div key={entry.id} className={`studio-sidebar__item${editingId === entry.id ? ' is-active' : ''}`}>
              <button type="button" onClick={() => loadEntry(entry)}>
                <strong>{entry.title}</strong>
                <span>{entry.date} · {entry.readTime}</span>
              </button>
              <button
                type="button"
                className="studio-del"
                onClick={() => handleDelete(entry.id)}
                aria-label={`Delete ${entry.title}`}
              >
                ✕
              </button>
            </div>
          ))}
        </aside>

        <form className="studio-editor" onSubmit={handlePublish}>
          <div className="studio-editor__meta">
            <input
              type="text"
              className="studio-input-title"
              placeholder="Journal title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <input
              type="text"
              className="studio-input-date"
              placeholder="2026"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          <input
            type="text"
            className="studio-input-summary"
            placeholder="One-line summary..."
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
          />

          <div className="studio-options">
            <label className="studio-option">
              <span>Project</span>
              <select
                value={projectId}
                onChange={(e) => setProjectId(e.target.value)}
              >
                <option value="">None</option>
                {PORTFOLIO_CONFIG.folders.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.name}
                  </option>
                ))}
              </select>
            </label>

            <div className="studio-option">
              <span>Folder Color</span>
              <div className="studio-swatches">
                {FOLDER_SWATCHES.map((sw) => (
                  <button
                    key={sw.color}
                    type="button"
                    className={`studio-swatch${folderColor === sw.color ? ' is-active' : ''}`}
                    style={{ background: sw.color }}
                    title={sw.name}
                    aria-label={sw.name}
                    onClick={() => {
                      setFolderColor(sw.color);
                      setFolderDark(sw.dark);
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          <textarea
            className="studio-textarea"
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            placeholder="Write in Markdown (## Heading, **bold**, `code`, > quote, - list)..."
          />
        </form>

        <section className="studio-preview" aria-label="Live preview">
          <span className="about-section-label">Live Preview · {estimateReadTime(markdown)}</span>
          <h2 className="journal-article__title">{title || 'Untitled Journal'}</h2>
          {summary && <p className="journal-article__lead">{summary}</p>}
          <div className="journal-article__divider" />
          <MarkdownBody markdown={markdown} />
        </section>
      </div>
    </main>
  );
}
