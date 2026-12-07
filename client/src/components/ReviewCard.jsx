import { useState } from 'react';
import { Icon, GoogleGMark } from './Icon.jsx';
import { api } from '../lib/api.js';

export function ReviewCard({ review }) {
  const [helpful, setHelpful] = useState(review.helpful);
  const [clicked, setClicked] = useState(false);

  async function markHelpful() {
    if (clicked) return;
    setClicked(true);
    setHelpful((h) => h + 1);
    try {
      await api.markHelpful(review.id);
    } catch {
      setHelpful((h) => h - 1);
      setClicked(false);
    }
  }

  return (
    <div className="bg-white rounded-2xl hairline p-6 shadow-sm flex flex-col h-full">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-11 h-11 rounded-full bg-sand flex items-center justify-center font-serif text-abyss text-sm font-semibold">
          {review.initials}
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">{review.name}</p>
          <p className="text-xs text-stone">{review.meta}</p>
        </div>
        <GoogleGMark className="w-5 h-5 opacity-60 ml-auto" />
      </div>
      <div className="flex gap-0.5 text-brass mb-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <Icon key={i} name="star" solid className="w-4 h-4" />
        ))}
      </div>
      <p className="text-sm text-stone leading-relaxed flex-1">{review.text}</p>
      <button onClick={markHelpful} className="mt-4 flex items-center gap-1.5 text-xs font-medium text-stone hover:text-brassDark self-start">
        <Icon name="thumbsUp" className="w-3.5 h-3.5 text-brass" /> Helpful ({helpful})
      </button>
    </div>
  );
}
