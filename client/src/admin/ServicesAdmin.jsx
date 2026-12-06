import { useEffect, useState } from 'react';
import { adminApi } from '../lib/api.js';
import ImagePicker from './ImagePicker.jsx';

const CATEGORIES = ['relaxation', 'therapeutic', 'specialty'];
const ICONS = ['leaf', 'heart', 'bolt', 'bed', 'gem', 'droplet', 'genderBoth', 'sparkle', 'star', 'shield', 'clock', 'check'];

const BLANK = {
  title: '', category: 'relaxation', categoryLabel: '', priceFrom: '', icon: 'leaf',
  imageUrl: '', shortDesc: '', fullDesc: '', sortOrder: 0, isActive: true,
};

export default function ServicesAdmin() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null); // null | 'new' | service object
  const [form, setForm] = useState(BLANK);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  function load() {
    setLoading(true);
    adminApi.getServices().then((rows) => {
      setServices(rows);
      setLoading(false);
    }).catch(() => setLoading(false));
  }

  useEffect(load, []);

  function startNew() {
    setForm(BLANK);
    setError('');
    setEditing('new');
  }

  function startEdit(service) {
    setForm({ ...service });
    setError('');
    setEditing(service.id);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      if (editing === 'new') {
        await adminApi.createService(form);
      } else {
        await adminApi.updateService(editing, form);
      }
      setEditing(null);
      load();
    } catch (err) {
      setError(err.message || 'Could not save this service.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(service) {
    if (!window.confirm(`Delete "${service.title}"? This cannot be undone.`)) return;
    try {
      await adminApi.deleteService(service.id);
      load();
    } catch (err) {
      alert(err.message || 'Could not delete this service.');
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <h1 className="font-serif text-2xl text-abyss">Services</h1>
        <button onClick={startNew} className="brass-btn px-5 py-2.5 rounded-full font-semibold text-sm">+ Add Service</button>
      </div>
      <p className="text-sm text-stone mb-8">These power the Services page, the Home page rituals, and the booking modal's treatment list.</p>

      {editing && (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl hairline p-6 shadow-sm mb-8 space-y-4">
          <h2 className="font-serif text-lg text-ink mb-2">{editing === 'new' ? 'New Service' : `Edit: ${form.title}`}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-stone">Title</label>
              <input className="mt-1 w-full border border-sand rounded-xl px-3 py-2.5 text-sm" value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-stone">Category Label (shown on card)</label>
              <input className="mt-1 w-full border border-sand rounded-xl px-3 py-2.5 text-sm" value={form.categoryLabel} onChange={(e) => setForm((f) => ({ ...f, categoryLabel: e.target.value }))} />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-stone">Category</label>
              <select className="mt-1 w-full border border-sand rounded-xl px-3 py-2.5 text-sm bg-white" value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-stone">Price From (AED)</label>
              <input type="number" min="0" className="mt-1 w-full border border-sand rounded-xl px-3 py-2.5 text-sm" value={form.priceFrom} onChange={(e) => setForm((f) => ({ ...f, priceFrom: e.target.value }))} />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-stone">Icon</label>
              <select className="mt-1 w-full border border-sand rounded-xl px-3 py-2.5 text-sm bg-white" value={form.icon} onChange={(e) => setForm((f) => ({ ...f, icon: e.target.value }))}>
                {ICONS.map((i) => <option key={i} value={i}>{i}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-stone">Sort Order</label>
              <input type="number" className="mt-1 w-full border border-sand rounded-xl px-3 py-2.5 text-sm" value={form.sortOrder} onChange={(e) => setForm((f) => ({ ...f, sortOrder: e.target.value }))} />
            </div>
          </div>
          <ImagePicker label="Service Image" value={form.imageUrl} onChange={(url) => setForm((f) => ({ ...f, imageUrl: url }))} />
          <div>
            <label className="text-xs font-semibold uppercase tracking-wide text-stone">Short Description (card)</label>
            <textarea rows={2} className="mt-1 w-full border border-sand rounded-xl px-3 py-2.5 text-sm" value={form.shortDesc} onChange={(e) => setForm((f) => ({ ...f, shortDesc: e.target.value }))} />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wide text-stone">Full Description (booking modal)</label>
            <textarea rows={3} className="mt-1 w-full border border-sand rounded-xl px-3 py-2.5 text-sm" value={form.fullDesc} onChange={(e) => setForm((f) => ({ ...f, fullDesc: e.target.value }))} />
          </div>
          <label className="flex items-center gap-2 text-sm text-stone">
            <input type="checkbox" checked={form.isActive} onChange={(e) => setForm((f) => ({ ...f, isActive: e.target.checked }))} />
            Active (visible on the live site)
          </label>

          {error && <p className="text-sm text-oxblood">{error}</p>}

          <div className="flex gap-3">
            <button type="submit" disabled={saving} className="brass-btn px-6 py-2.5 rounded-full font-semibold text-sm disabled:opacity-60">
              {saving ? 'Saving…' : 'Save Service'}
            </button>
            <button type="button" onClick={() => setEditing(null)} className="hairline-strong px-6 py-2.5 rounded-full font-semibold text-sm">
              Cancel
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <p className="text-sm text-stone">Loading…</p>
      ) : (
        <div className="bg-white rounded-2xl hairline shadow-sm overflow-hidden">
          {services.map((s) => (
            <div key={s.id} className="flex items-center gap-4 px-5 py-4 hairline border-x-0 border-t-0 last:border-b-0">
              <img src={s.imageUrl} alt="" className="w-14 h-14 rounded-xl object-cover shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-ink truncate">{s.title} {!s.isActive && <span className="text-xs text-oxblood font-normal">(inactive)</span>}</p>
                <p className="text-xs text-stone truncate">{s.categoryLabel} · From AED {s.priceFrom}</p>
              </div>
              <button onClick={() => startEdit(s)} className="text-sm font-semibold text-abyss px-3 py-1.5 hairline rounded-full hover:bg-sand/50">Edit</button>
              <button onClick={() => handleDelete(s)} className="text-sm font-semibold text-oxblood px-3 py-1.5 hairline rounded-full hover:bg-oxblood/5">Delete</button>
            </div>
          ))}
          {!services.length && <p className="p-5 text-sm text-stone">No services yet — add your first one above.</p>}
        </div>
      )}
    </div>
  );
}
