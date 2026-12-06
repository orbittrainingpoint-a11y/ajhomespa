import { useEffect, useState } from 'react';
import { adminApi } from '../lib/api.js';
import ImagePicker from './ImagePicker.jsx';

const BLANK = {
  title: '', excerpt: '', content: '', coverImageUrl: '', authorName: 'AJ Home Spa Services', isPublished: true,
};

export default function BlogAdmin() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null); // null | 'new' | post object
  const [form, setForm] = useState(BLANK);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  function load() {
    setLoading(true);
    adminApi.getBlogPosts().then((rows) => {
      setPosts(rows);
      setLoading(false);
    }).catch(() => setLoading(false));
  }

  useEffect(load, []);

  function startNew() {
    setForm(BLANK);
    setError('');
    setEditing('new');
  }

  function startEdit(post) {
    setForm({ ...post });
    setError('');
    setEditing(post.id);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      if (editing === 'new') {
        await adminApi.createBlogPost(form);
      } else {
        await adminApi.updateBlogPost(editing, form);
      }
      setEditing(null);
      load();
    } catch (err) {
      setError(err.message || 'Could not save this post.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(post) {
    if (!window.confirm(`Delete "${post.title}"? This cannot be undone.`)) return;
    try {
      await adminApi.deleteBlogPost(post.id);
      load();
    } catch (err) {
      alert(err.message || 'Could not delete this post.');
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <h1 className="font-serif text-2xl text-abyss">Blog</h1>
        <button onClick={startNew} className="brass-btn px-5 py-2.5 rounded-full font-semibold text-sm">+ New Post</button>
      </div>
      <p className="text-sm text-stone mb-8">Posts here appear on the public /blog page once published.</p>

      {editing && (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl hairline p-6 shadow-sm mb-8 space-y-4">
          <h2 className="font-serif text-lg text-ink mb-2">{editing === 'new' ? 'New Post' : `Edit: ${form.title}`}</h2>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wide text-stone">Title</label>
            <input className="mt-1 w-full border border-sand rounded-xl px-3 py-2.5 text-sm" value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wide text-stone">Excerpt (shown on the blog list)</label>
            <textarea rows={2} className="mt-1 w-full border border-sand rounded-xl px-3 py-2.5 text-sm" value={form.excerpt} onChange={(e) => setForm((f) => ({ ...f, excerpt: e.target.value }))} />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wide text-stone">Content</label>
            <textarea rows={10} className="mt-1 w-full border border-sand rounded-xl px-3 py-2.5 text-sm font-mono" value={form.content} onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))} placeholder="Separate paragraphs with a blank line." />
          </div>
          <ImagePicker label="Cover Image" value={form.coverImageUrl} onChange={(url) => setForm((f) => ({ ...f, coverImageUrl: url }))} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-stone">Author Name</label>
              <input className="mt-1 w-full border border-sand rounded-xl px-3 py-2.5 text-sm" value={form.authorName} onChange={(e) => setForm((f) => ({ ...f, authorName: e.target.value }))} />
            </div>
            <label className="flex items-center gap-2 text-sm text-stone self-end pb-2.5">
              <input type="checkbox" checked={form.isPublished} onChange={(e) => setForm((f) => ({ ...f, isPublished: e.target.checked }))} />
              Published (visible on the live site)
            </label>
          </div>

          {error && <p className="text-sm text-oxblood">{error}</p>}

          <div className="flex gap-3">
            <button type="submit" disabled={saving} className="brass-btn px-6 py-2.5 rounded-full font-semibold text-sm disabled:opacity-60">
              {saving ? 'Saving…' : 'Save Post'}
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
          {posts.map((p) => (
            <div key={p.id} className="flex items-center gap-4 px-5 py-4 hairline border-x-0 border-t-0 last:border-b-0">
              <img src={p.coverImageUrl} alt="" className="w-14 h-14 rounded-xl object-cover shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-ink truncate">{p.title} {!p.isPublished && <span className="text-xs text-oxblood font-normal">(draft)</span>}</p>
                <p className="text-xs text-stone truncate">{new Date(p.publishedAt).toLocaleDateString()} · {p.authorName}</p>
              </div>
              <button onClick={() => startEdit(p)} className="text-sm font-semibold text-abyss px-3 py-1.5 hairline rounded-full hover:bg-sand/50">Edit</button>
              <button onClick={() => handleDelete(p)} className="text-sm font-semibold text-oxblood px-3 py-1.5 hairline rounded-full hover:bg-oxblood/5">Delete</button>
            </div>
          ))}
          {!posts.length && <p className="p-5 text-sm text-stone">No posts yet — write your first one above.</p>}
        </div>
      )}
    </div>
  );
}
