import { useEffect, useRef, useState } from 'react';
import { adminApi } from '../lib/api.js';
import { Icon } from '../components/Icon.jsx';

export default function MediaLibraryPage() {
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const fileInputRef = useRef(null);

  function load() {
    setLoading(true);
    adminApi.getMedia().then((rows) => {
      setMedia(rows);
      setLoading(false);
    }).catch((err) => {
      setError(err.message);
      setLoading(false);
    });
  }

  useEffect(load, []);

  async function handleUpload(files) {
    if (!files?.length) return;
    setUploading(true);
    setError('');
    try {
      for (const file of files) {
        await adminApi.uploadMedia(file);
      }
      load();
    } catch (err) {
      setError(err.message || 'Upload failed.');
    } finally {
      setUploading(false);
    }
  }

  async function handleDelete(item) {
    if (!window.confirm(`Delete "${item.originalName}"? This cannot be undone, and any page still using it will show a broken image.`)) return;
    try {
      await adminApi.deleteMedia(item.id);
      load();
    } catch (err) {
      alert(err.message || 'Could not delete this file.');
    }
  }

  function copyUrl(item) {
    navigator.clipboard?.writeText(item.url);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 1500);
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <h1 className="font-serif text-2xl text-abyss">Media Library</h1>
        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          className="brass-btn px-5 py-2.5 rounded-full font-semibold text-sm disabled:opacity-60"
        >
          {uploading ? 'Uploading…' : '+ Upload Images'}
        </button>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
          className="hidden"
          onChange={(e) => handleUpload(Array.from(e.target.files || []))}
        />
      </div>
      <p className="text-sm text-stone mb-8">
        Every file uploaded here becomes available to pick from anywhere an image can be changed — services, page hero images, and blog covers.
      </p>

      {error && <p className="text-sm text-oxblood mb-4">{error}</p>}

      {loading ? (
        <p className="text-sm text-stone">Loading…</p>
      ) : media.length ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {media.map((m) => (
            <div key={m.id} className="bg-white rounded-2xl hairline shadow-sm overflow-hidden group">
              <div className="aspect-square bg-sand/40">
                <img src={m.url} alt={m.originalName} className="w-full h-full object-cover" />
              </div>
              <div className="p-3">
                <p className="text-xs font-semibold text-ink truncate" title={m.originalName}>{m.originalName}</p>
                <p className="text-[11px] text-stone">{(m.sizeBytes / 1024).toFixed(0)} KB</p>
                <div className="flex gap-2 mt-2">
                  <button onClick={() => copyUrl(m)} className="text-[11px] font-semibold text-abyss px-2 py-1 hairline rounded-full hover:bg-sand/50 flex-1">
                    {copiedId === m.id ? 'Copied!' : 'Copy URL'}
                  </button>
                  <button onClick={() => handleDelete(m)} aria-label="Delete image" className="text-[11px] font-semibold text-oxblood px-2 py-1 hairline rounded-full hover:bg-oxblood/5">
                    <Icon name="trash" className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl hairline shadow-sm p-10 text-center">
          <p className="text-sm text-stone">No uploads yet. Upload your first image above.</p>
        </div>
      )}
    </div>
  );
}
