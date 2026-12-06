import { useEffect, useState } from 'react';
import { adminApi } from '../lib/api.js';

const FIELDS = [
  { key: 'phone', label: 'Phone Number (shown & used for tel: links)', placeholder: '+971 50 357 8416' },
  { key: 'whatsapp', label: 'WhatsApp Number (digits only, used for wa.me links and the floating button)', placeholder: '971503578416' },
  { key: 'email', label: 'Email Address', placeholder: 'info@homemassagedubai.io' },
  { key: 'instagram', label: 'Instagram Handle', placeholder: '@homemassagedubaii' },
  { key: 'facebook', label: 'Facebook Handle', placeholder: '@homemassagedubai' },
  { key: 'address', label: 'Dispatch Address', placeholder: 'Dubai Marina Dispatch Hub, Dubai — United Arab Emirates' },
];

export default function LinksEditor() {
  const [values, setValues] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    adminApi.getLinks().then((links) => {
      setValues(links || {});
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      const updated = await adminApi.updateLinks(values);
      setValues(updated);
      setMessage('Saved — every "Call", "WhatsApp" and contact button site-wide now uses these details.');
    } catch (err) {
      setMessage(err.message || 'Could not save changes.');
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p className="text-sm text-stone">Loading…</p>;

  return (
    <div className="max-w-2xl">
      <h1 className="font-serif text-2xl text-abyss mb-1">Contact Links & Action Buttons</h1>
      <p className="text-sm text-stone mb-8">
        This drives the header's call button, the floating WhatsApp button, the footer, and every contact card site-wide.
      </p>

      <form onSubmit={handleSubmit} className="space-y-5 bg-white rounded-2xl hairline p-6 shadow-sm">
        {FIELDS.map((f) => (
          <div key={f.key}>
            <label className="text-xs font-semibold uppercase tracking-wide text-stone">{f.label}</label>
            <input
              className="mt-1 w-full border border-sand rounded-xl px-3 py-2.5 text-sm"
              placeholder={f.placeholder}
              value={values[f.key] || ''}
              onChange={(e) => setValues((v) => ({ ...v, [f.key]: e.target.value }))}
            />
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
