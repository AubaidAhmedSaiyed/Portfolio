import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { RETROSPECTIVES_DATA } from '../data/retrospectives';

function renderTextWithTodos(text) {
  if (typeof text !== 'string') return text;
  const parts = text.split(/(\[[^\]]+\])/g);
  return parts.map((part, idx) => {
    if (part.startsWith('[') && part.endsWith(']')) {
      return (
        <span key={idx} className="todo-inline">
          TODO: {part}
        </span>
      );
    }
    return part;
  });
}

function renderProofItem(item, idx) {
  if (typeof item === 'string') {
    return (
      <span key={idx} className="todo-link">
        TODO: {item}
      </span>
    );
  }
  if (item && item.url) {
    return (
      <a
        key={idx}
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className="retro-link"
      >
        {item.label}
      </a>
    );
  }
  return (
    <span key={idx} className="todo-link">
      TODO: {item?.label || ''}
    </span>
  );
}

export default function Retrospectives() {
  useEffect(() => {
    document.title = 'Retrospectives — Aubaid Ahmed Saiyed';
    window.scrollTo(0, 0);
  }, []);

  return (
    <main>
      <section className="veil retro-page">
        {/* Breadcrumb / Back link */}
        <nav aria-label="Breadcrumb" style={{ marginBottom: '36px' }}>
          <Link
            to="/"
            className="cta"
            style={{
              display: 'inline-flex',
              gap: '8px',
              padding: '8px 20px',
              fontSize: '14px'
            }}
          >
            <span>←</span> Back to home
          </Link>
        </nav>

        {/* Page Header */}
        <header className="retro-header" style={{ marginBottom: '64px' }}>
          <span
            className="mono"
            style={{ color: 'var(--muted)', display: 'block', marginBottom: '14px' }}
          >
            Retrospectives
          </span>
          <h1>{RETROSPECTIVES_DATA.pageTitle}</h1>
          <p className="retro-intro">{RETROSPECTIVES_DATA.intro}</p>
        </header>

        {/* Entries List */}
        <div className="retro-list" style={{ maxWidth: '980px' }}>
          {RETROSPECTIVES_DATA.entries.map((entry) => (
            <article key={entry.id} className="retro-entry">
              <div className="retro-entry-hd">
                <h2>{entry.title}</h2>
                <span className="retro-tag">{entry.tag}</span>
              </div>

              <div className="retro-grid">
                <div className="retro-part">
                  <h3>What happened</h3>
                  <p>{renderTextWithTodos(entry.whatHappened)}</p>
                </div>

                <div className="retro-part">
                  <h3>What I got wrong</h3>
                  <p>{renderTextWithTodos(entry.whatIGotWrong)}</p>
                </div>

                <div className="retro-part">
                  <h3>What I do now</h3>
                  <p>{renderTextWithTodos(entry.whatIDoNow)}</p>
                </div>

                <div className="retro-part">
                  <h3>Proof</h3>
                  <div className="retro-proof-links">
                    {entry.proof.map((p, pIdx) => renderProofItem(p, pIdx))}
                  </div>
                </div>
              </div>

              {entry.outcomeNote && (
                <div className="retro-outcome-note">
                  <p>
                    <strong>Outcome note:</strong>{' '}
                    {renderTextWithTodos(entry.outcomeNote)}
                  </p>
                </div>
              )}
            </article>
          ))}
        </div>

        <footer style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', color: 'var(--muted)', fontSize: '13px', marginTop: '12vh', paddingTop: '24px', borderTop: '1px solid var(--line)' }}>
          <span>© 2026 Aubaid Ahmed Saiyed</span>
          <Link to="/" style={{ color: 'var(--acc)', textDecoration: 'none' }}>Back to top ↑</Link>
        </footer>
      </section>
    </main>
  );
}
