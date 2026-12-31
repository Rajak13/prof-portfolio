interface JournalEntry {
  id: string;
  title: string;
  date: string;
  readTime: string;
  summary: string;
  markdown: string;
}

const DEFAULT_REPO = 'Rajak13/prof-portfolio';
const FILE_PATH = 'portfolio/public/journals.json';

async function fetchFromGitHub(repo: string, token?: string) {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'portfolio-journal-studio',
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`https://api.github.com/repos/${repo}/contents/${FILE_PATH}`, {
    headers,
  });
  if (!res.ok) return null;
  const data = (await res.json()) as { content: string; sha: string };
  const decoded = Buffer.from(data.content, 'base64').toString('utf8');
  return { entries: JSON.parse(decoded) as JournalEntry[], sha: data.sha };
}

export default async function handler(req: any, res: any) {
  const repo = process.env.GITHUB_REPO || DEFAULT_REPO;
  const token = process.env.GITHUB_TOKEN;

  if (req.method === 'GET') {
    try {
      const gh = await fetchFromGitHub(repo, token);
      if (gh) {
        return res.status(200).json({ entries: gh.entries });
      }
      return res.status(404).json({ error: 'Journals not found' });
    } catch {
      return res.status(500).json({ error: 'Failed to load journals' });
    }
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const adminEmail = process.env.JOURNAL_ADMIN_EMAIL;
  const adminPassword = process.env.JOURNAL_ADMIN_PASSWORD;
  if (!adminEmail || !adminPassword) {
    return res.status(500).json({ error: 'Journal admin env vars are not configured' });
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
  const email = String(body.email || '').trim().toLowerCase();
  const password = String(body.password || '');

  if (email !== adminEmail.trim().toLowerCase() || password !== adminPassword) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  if (body.action === 'auth') {
    return res.status(200).json({ ok: true });
  }

  if (!token) {
    return res.status(500).json({ error: 'GITHUB_TOKEN is required to publish entries' });
  }

  try {
    const existing = await fetchFromGitHub(repo, token);
    let entries = existing?.entries ?? [];

    if (body.action === 'delete' && body.id) {
      entries = entries.filter((e) => e.id !== body.id);
    } else if (body.action === 'publish' && body.entry) {
      const entry = body.entry as JournalEntry;
      const idx = entries.findIndex((e) => e.id === entry.id);
      if (idx >= 0) {
        entries[idx] = entry;
      } else {
        entries = [entry, ...entries];
      }
    } else {
      return res.status(400).json({ error: 'Invalid action' });
    }

    const encoded = Buffer.from(JSON.stringify(entries, null, 2) + '\n', 'utf8').toString('base64');
    const putRes = await fetch(`https://api.github.com/repos/${repo}/contents/${FILE_PATH}`, {
      method: 'PUT',
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'User-Agent': 'portfolio-journal-studio',
      },
      body: JSON.stringify({
        message: `journal: ${body.action} ${body.entry?.title || body.id || ''}`.trim(),
        content: encoded,
        sha: existing?.sha,
      }),
    });

    if (!putRes.ok) {
      const errText = await putRes.text();
      return res.status(502).json({ error: errText || 'GitHub commit failed' });
    }

    return res.status(200).json({ ok: true, entries });
  } catch {
    return res.status(500).json({ error: 'Failed to publish journal' });
  }
}
