import { useEffect, useRef, useState } from 'react';
import { adminApi } from '../lib/api.js';
import { Icon } from '../components/Icon.jsx';

export default function ImagePicker({ value, onChange, label }) {
  const [libraryOpen, setLibraryOpen] = useState(false);
  const [media, setMedia] = useState([]);
  const [loadingMedia, setLoadingMedia] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  function openLibrary() {
    setError('');
    setLibraryOpen(true);
    setLoadingMedia(true);
    adminApi.getMedia().then(setMedia).catch((err) => setError(err.message)).finally(() => setLoadingMedia(false));
  }

  async function handleUploadFile(file) {
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const uploaded = await adminApi.uploadMedia(file);
      onChange(uploaded.url);
    } catch (err) {
      setError(err.message || 'Upload failed.');
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      {label && <label className="text-xs font-semibold uppercase tracking-wide text-stone">{label}</label>}
      <div className="mt-1 flex items-start gap-4">
        <div className="w-28 h-20 rounded-xl overflow-hidden bg-sand/60 shrink-0 hairline">
          {value ? <img src={value} alt="" className="w-full h-full object-cover" /> : null}
        </div>
        <div className="flex-1 min-w-0 space-y-2">
          <input
            className="w-full border border-sand rounded-xl px-3 py-2 text-xs text-stone"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder="https://images.unsplash.com/... or upload below"
          />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="flex items-center gap-1.5 text-xs font-semibold text-abyss px-3 py-1.5 hairline rounded-full hover:bg-sand/50 disabled:opacity-60"
            >
              <Icon name="upload" className="w-3.5 h-3.5" /> {uploading ? 'Uploading…' : 'Upload New'}
            </button>
            <button
              type="button"
              onClick={openLibrary}
              className="flex items-center gap-1.5 text-xs font-semibold text-abyss px-3 py-1.5 hairline rounded-full hover:bg-sand/50"
            >
              <Icon name="image" className="w-3.5 h-3.5" /> Choose from Library
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
              className="hidden"
              onChange={(e) => handleUploadFile(e.target.files?.[0])}
            />
          </div>
          {error && <p className="text-xs text-oxblood">{error}</p>}
        </div>
      </div>

      {libraryOpen && (
        <div className="fixed inset-0 bg-abyss/50 flex items-center justify-center z-50 p-6" onClick={() => setLibraryOpen(false)}>
          <div className="bg-white rounded-2xl shadow-xl max-w-3xl w-full max-h-[80vh] overflow-y-auto p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif text-lg text-ink">Media Library</h3>
              <button type="button" onClick={() => setLibraryOpen(false)} aria-label="Close media library" className="text-stone hover:text-ink">
                <Icon name="close" className="w-5 h-5" />
              </button>
            </div>
            {loadingMedia ? (
              <p className="text-sm text-stone">Loading…</p>
            ) : media.length ? (
              <div className="grid grid-cols-4 gap-3">
                {media.map((m) => (
                  <button
                    type="button"
                    key={m.id}
                    onClick={() => {
                      onChange(m.url);
                      setLibraryOpen(false);
                    }}
                    className="aspect-square rounded-xl overflow-hidden hairline hover:ring-2 hover:ring-brass transition-all"
                  >
                    <img src={m.url} alt={m.originalName} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-sm text-stone">No uploads yet. Close this and use "Upload New" instead.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
