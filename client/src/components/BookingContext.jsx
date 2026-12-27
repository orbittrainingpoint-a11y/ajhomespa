import { createContext, useContext, useCallback } from 'react';
import { useLinks } from './LinksContext.jsx';
import { trackEvent } from '../lib/analytics.js';

const BookingContext = createContext(null);

function buildMessage({ service, therapist, area }) {
  const lines = ["Hi! I'd like to book a massage with AJ Home Spa Services."];
  if (service) lines.push(`Treatment: ${service}`);
  if (therapist) lines.push(`Therapist Preference: ${therapist}`);
  if (area) lines.push(`Area: ${area}`);
  lines.push('', 'Please let me know availability and pricing.');
  return lines.join('\n');
}

export function BookingProvider({ children }) {
  const links = useLinks();

  const openBooking = useCallback((data = {}) => {
    trackEvent('book_now_click', {
      service: data.service || '',
      therapist: data.therapist || '',
      area: data.area || '',
    });
    const message = buildMessage(data);
    const url = `https://wa.me/${(links.whatsapp || '').replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener');
  }, [links.whatsapp]);

  return (
    <BookingContext.Provider value={{ openBooking }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBooking must be used within BookingProvider');
  return ctx;
}
