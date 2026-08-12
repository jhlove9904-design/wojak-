import { useEffect, useMemo, useState } from 'react';
import type { Feel, Mood } from '../shared/types.ts';
import { MOODS } from '../shared/types.ts';
import { createFeel, fetchFeels } from './api.ts';
import './App.css';

const MOOD_META: Record<Mood, { emoji: string; label: string }> = {
  comfy: { emoji: '☕', label: 'Comfy' },
  stonks: { emoji: '📈', label: 'Stonks' },
  'not-stonks': { emoji: '📉', label: 'Not Stonks' },
  doomer: { emoji: '🌧️', label: 'Doomer' },
  based: { emoji: '🗿', label: 'Based' },
};

function formatTime(iso: string): string {
  return new Date(iso).toLocaleString();
}

export default function App() {
  const [feels, setFeels] = useState<Feel[]>([]);
  const [mood, setMood] = useState<Mood>('comfy');
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchFeels()
      .then(setFeels)
      .catch((err: unknown) =>
        setError(err instanceof Error ? err.message : 'Failed to load feels'),
      )
      .finally(() => setLoading(false));
  }, []);

  const counts = useMemo(() => {
    const acc: Partial<Record<Mood, number>> = {};
    for (const feel of feels) acc[feel.mood] = (acc[feel.mood] ?? 0) + 1;
    return acc;
  }, [feels]);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (note.trim().length === 0) return;
    setSubmitting(true);
    setError(null);
    try {
      const created = await createFeel({ mood, note: note.trim() });
      setFeels((prev) => [created, ...prev]);
      setNote('');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to save feel');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="app">
      <header className="hero">
        <div className="hero-badge">🗿</div>
        <h1>Wojak Feels Tracker</h1>
        <p className="subtitle">
          Log how you feel. React frontend, Express backend, one honest request cycle.
        </p>
      </header>

      <section className="card form-card">
        <h2>How do you feel right now?</h2>
        <form onSubmit={handleSubmit}>
          <div className="mood-grid" role="radiogroup" aria-label="Mood">
            {MOODS.map((m) => (
              <button
                type="button"
                key={m}
                className={`mood-chip ${mood === m ? 'selected' : ''}`}
                aria-pressed={mood === m}
                onClick={() => setMood(m)}
              >
                <span className="mood-emoji">{MOOD_META[m].emoji}</span>
                <span>{MOOD_META[m].label}</span>
              </button>
            ))}
          </div>

          <label className="note-label" htmlFor="note">
            What's the story?
          </label>
          <textarea
            id="note"
            value={note}
            maxLength={280}
            placeholder="e.g. shipped the environment setup, feeling based"
            onChange={(e) => setNote(e.target.value)}
          />

          <div className="form-footer">
            <span className="char-count">{note.length}/280</span>
            <button
              type="submit"
              className="submit-btn"
              disabled={submitting || note.trim().length === 0}
            >
              {submitting ? 'Saving…' : 'Add feel'}
            </button>
          </div>
        </form>
        {error && <p className="error">⚠️ {error}</p>}
      </section>

      <section className="card">
        <div className="feed-header">
          <h2>Recent feels</h2>
          <div className="counts">
            {MOODS.filter((m) => counts[m]).map((m) => (
              <span className="count-pill" key={m}>
                {MOOD_META[m].emoji} {counts[m]}
              </span>
            ))}
          </div>
        </div>

        {loading ? (
          <p className="muted">Loading feels…</p>
        ) : feels.length === 0 ? (
          <p className="muted">No feels yet. Be the first to log one.</p>
        ) : (
          <ul className="feed">
            {feels.map((feel) => (
              <li className="feel" key={feel.id}>
                <span className="feel-emoji" title={MOOD_META[feel.mood].label}>
                  {MOOD_META[feel.mood].emoji}
                </span>
                <div className="feel-body">
                  <p className="feel-note">{feel.note}</p>
                  <p className="feel-meta">
                    {MOOD_META[feel.mood].label} · {formatTime(feel.createdAt)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
