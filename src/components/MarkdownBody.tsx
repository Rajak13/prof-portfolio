import type { ReactNode } from 'react';

function renderInline(text: string): ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((tok, i) => {
    if (tok.startsWith('**') && tok.endsWith('**')) {
      return <strong key={i}>{tok.slice(2, -2)}</strong>;
    }
    if (tok.startsWith('`') && tok.endsWith('`')) {
      return (
        <code key={i} className="md-inline-code">
          {tok.slice(1, -1)}
        </code>
      );
    }
    return tok;
  });
}

export function MarkdownBody({ markdown }: { markdown: string }) {
  const blocks = markdown.trim().split(/\n\s*\n/);

  return (
    <div className="md-body">
      {blocks.map((block, idx) => {
        const trimmed = block.trim();
        if (!trimmed) return null;

        if (trimmed.startsWith('```')) {
          const lines = trimmed.split('\n');
          const code = lines.slice(1, lines[lines.length - 1] === '```' ? -1 : undefined).join('\n');
          return (
            <pre key={idx} className="md-pre">
              <code>{code}</code>
            </pre>
          );
        }

        if (trimmed.startsWith('### ')) {
          return <h3 key={idx}>{renderInline(trimmed.slice(4))}</h3>;
        }

        if (trimmed.startsWith('## ')) {
          return <h2 key={idx}>{renderInline(trimmed.slice(3))}</h2>;
        }

        if (trimmed.startsWith('> ')) {
          return (
            <blockquote key={idx} className="md-quote">
              {renderInline(trimmed.replace(/^>\s?/gm, ''))}
            </blockquote>
          );
        }

        const lines = trimmed.split('\n');
        if (lines.every((l) => l.trim().startsWith('- '))) {
          return (
            <ul key={idx} className="md-list">
              {lines.map((l, j) => (
                <li key={j}>{renderInline(l.trim().slice(2))}</li>
              ))}
            </ul>
          );
        }

        return <p key={idx}>{renderInline(trimmed)}</p>;
      })}
    </div>
  );
}
