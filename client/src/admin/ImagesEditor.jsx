import { useEffect, useState } from 'react';
import { adminApi } from '../lib/api.js';
import ImagePicker from './ImagePicker.jsx';

const SLOTS = [
  { key: 'about_hero', label: 'About Page — Hero Background' },
  { key: 'about_story', label: 'About Page — Our Story Photo' },
  { key: 'services_hero', label: 'Services Page — Hero Background' },
  { key: 'contact_hero', label: 'Contact Page — Hero Background' },
];

export default function ImagesEditor() {
  const [images, setImages] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState('');
  const [savedKey, setSavedKey] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    adminApi.getImages().then((data) => {
      setImages(data);
      setLoading(false);
    }).catch((err) => {
      setError(err.message);
      setLoading(false);
    });
  }, []);

  async function handleChange(slotKey, url) {
    setImages((prev) => ({ ...prev, [slotKey]: url }));
    setSaving(slotKey);
    setError('');
    try {
      await adminApi.updateImage(slotKey, url);
      setSavedKey(slotKey);
      setTimeout(() => setSavedKey(''), 1500);
    } catch (err) {
      setError(err.message || 'Could not save this image.');
    } finally {
      setSaving('');
    }
  }

  return (
    <div>
      <h1 className="font-serif text-2xl text-abyss mb-1">Site Images</h1>
      <p className="text-sm text-stone mb-8">
        These are the background and feature photos that aren't tied to a specific service. Changes save instantly and go live right away.
      </p>

      {loading ? (
        <p className="text-sm text-stone">Loading…</p>
      ) : (
        <div className="bg-white rounded-2xl hairline shadow-sm p-6 space-y-8">
          {SLOTS.map((slot) => (
            <div key={slot.key} className="pb-6 last:pb-0 border-b last:border-0 hairline border-x-0 border-t-0">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-semibold uppercase tracking-wide text-stone">{slot.label}</span>
                {saving === slot.key && <span className="text-xs text-stone">Saving…</span>}
                {savedKey === slot.key && <span className="text-xs text-emerald">Saved</span>}
              </div>
              <ImagePicker value={images[slot.key]} onChange={(url) => handleChange(slot.key, url)} />
            </div>
          ))}
        </div>
      )}

      {error && <p className="text-sm text-oxblood mt-4">{error}</p>}
    </div>
  );
}
