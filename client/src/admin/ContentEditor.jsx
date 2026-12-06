import { useEffect, useState } from 'react';
import { adminApi } from '../lib/api.js';
import { CONTENT_FIELDS, PAGE_TITLES } from './contentFields.js';

export default function ContentEditor({ pageKey }) {
  const [values, setValues] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  const fields = CONTENT_FIELDS[pageKey] || [];

  useEffect(() => {
    setLoading(true);
    setMessage('');
    adminApi.getContent(pageKey).then((content) => {
      setValues(content || {});
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [pageKey]);

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      await adminApi.updateContent(pageKey, values);
      setMessage('Saved — changes are live on the site now.');
    } catch (err) {
      setMessage(err.message || 'Could not save changes.');
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p className="text-sm text-stone">Loading…</p>;

  return (
    <div className="max-w-2xl">
      <h1 className="font-serif text-2xl text-abyss mb-1">{PAGE_TITLES[pageKey] || 'Page Copy'}</h1>
      <p className="text-sm text-stone mb-8">Edits here publish immediately to the live site — no rebuild needed.</p>

      <form onSubmit={handleSubmit} className="space-y-5 bg-white rounded-2xl hairline p-6 shadow-sm">
        {fields.map((f) => (
          <div key={f.key}>
            <label className="text-xs font-semibold uppercase tracking-wide text-stone">{f.label}</label>
            {f.type === 'textarea' ? (
              <textarea
                rows={3}
                className="mt-1 w-full border border-sand rounded-xl px-3 py-2.5 text-sm"
                value={values[f.key] || ''}
                onChange={(e) => setValues((v) => ({ ...v, [f.key]: e.target.value }))}
              />
            ) : (
              <input
                className="mt-1 w-full border border-sand rounded-xl px-3 py-2.5 text-sm"
                value={values[f.key] || ''}
                onChange={(e) => setValues((v) => ({ ...v, [f.key]: e.target.value }))}
              />
            )}
          </div>
        ))}

        {message && <p className="text-sm text-brassDark">{message}</p>}

        <button type="submit" disabled={saving} className="brass-btn px-6 py-3 rounded-full font-semibold text-sm disabled:opacity-60">
          {saving ? 'Saving…' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
}
