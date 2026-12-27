import { useEffect, useState } from 'react';
import { api } from '../lib/api.js';
import { trackEvent } from '../lib/analytics.js';
import { Icon } from './Icon.jsx';
import { useLinks } from './LinksContext.jsx';

const DURATIONS = [30, 60, 90, 120];

function specialtyWords(text) {
  return (text || '')
    .toLowerCase()
    .replace(/\bmassage\b/g, '')
    .replace(/[·,/]/g, ' ')
    .split(/\s+/)
    .map((w) => w.trim())
    .filter((w) => w.length > 2);
}

function matchesSpecialty(therapist, serviceName) {
  if (!serviceName || !therapist.title) return true;
  const a = specialtyWords(therapist.title);
  const b = specialtyWords(serviceName);
  return a.some((w1) => b.some((w2) => w1.includes(w2) || w2.includes(w1)));
}

function therapistsFor(therapists, serviceName) {
  if (!serviceName) return therapists;
  const matches = therapists.filter((t) => matchesSpecialty(t, serviceName));
  return matches.length > 0 ? matches : therapists;
}

function buildWhatsAppMessage(form) {
  return [
    'Hi! I would like to book a treatment with AJ Home Spa Services.',
    '',
    `Treatment: ${form.serviceName}`,
    `Duration: ${form.durationMinutes} minutes`,
    `Therapist Preference: ${form.therapistPreference}`,
    `Area: ${form.dubaiArea}`,
    `Preferred Time: ${form.preferredTime}`,
  ].join('\n');
}

export function BookingModal({ isOpen, prefill, onClose }) {
  const links = useLinks();
  const [services, setServices] = useState([]);
  const [therapists, setTherapists] = useState([]);
  const [areas, setAreas] = useState([]);
  const [form, setForm] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success
  const [errorMsg, setErrorMsg] = useState('');
  const [waUrl, setWaUrl] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    api.getServices().then(setServices).catch(() => {});
    api.getTherapists().then(setTherapists).catch(() => {});
    api.getAreas().then(setAreas).catch(() => {});
    setStatus('idle');
    setErrorMsg('');
    setForm({
      serviceName: prefill.service || '',
      durationMinutes: 60,
      therapistPreference: prefill.therapist || 'No Preference',
      dubaiArea: prefill.area || '',
      preferredTime: '',
    });
  }, [isOpen, prefill]);

  if (!isOpen) return null;

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.serviceName || !form.dubaiArea || !form.preferredTime) {
      setErrorMsg('Please complete every field so our concierge can confirm your booking on WhatsApp.');
      return;
    }
    setStatus('submitting');
    const message = buildWhatsAppMessage(form);
    const url = `https://wa.me/${(links.whatsapp || '').replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
    setWaUrl(url);
    trackEvent('book_now_submit', {
      service: form.serviceName,
      duration_minutes: form.durationMinutes,
      area: form.dubaiArea,
    });
    window.open(url, '_blank', 'noopener');
    setStatus('success');
    api.createBooking({ ...form, priceAed: null }).catch(() => {
      // the WhatsApp message is already sent; the admin record is best-effort
    });
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-abyss/70 backdrop-blur-sm" onClick={onClose}>
      <div
        className="relative w-full max-w-lg bg-linen rounded-3xl hairline-strong shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} aria-label="Close booking form" className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center hairline hover:bg-sand">
          <Icon name="close" className="w-4 h-4 text-ink" />
        </button>
        <div className="p-7 sm:p-9">
          {status === 'success' ? (
            <div className="text-center py-8">
              <div className="w-14 h-14 rounded-full bg-brass/15 border border-brass/40 flex items-center justify-center mx-auto mb-4 text-brassDark">
                <Icon name="check" className="w-7 h-7" />
              </div>
              <h3 className="font-serif text-2xl text-ink mb-2">Opening WhatsApp…</h3>
              <p className="text-stone text-sm mb-6">We've started a WhatsApp message with your booking details. Just hit send there to confirm with our concierge.</p>
              <a href={waUrl} target="_blank" rel="noopener noreferrer" className="brass-btn px-6 py-3 rounded-full font-semibold text-sm inline-block mb-3">
                Open WhatsApp
              </a>
              <button onClick={onClose} className="block mx-auto text-sm text-stone hover:text-ink">Close</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="font-serif text-2xl text-ink mb-1">Reserve Your Ritual</h3>
              <p className="text-stone text-sm mb-5">Fill this in and we'll open WhatsApp with your request ready to send to our concierge.</p>

              <div>
                <label htmlFor="booking-service" className="text-xs font-semibold uppercase tracking-wide text-stone">Treatment</label>
                <select
                  id="booking-service"
                  className="mt-1 w-full border border-sand rounded-xl px-3 py-2.5 bg-white text-sm"
                  value={form.serviceName || ''}
                  onChange={(e) => {
                    const serviceName = e.target.value;
                    setForm((f) => {
                      const stillValid = therapistsFor(therapists, serviceName).some(
                        (t) => `${t.name} (${t.title})` === f.therapistPreference
                      );
                      return {
                        ...f,
                        serviceName,
                        therapistPreference: stillValid ? f.therapistPreference : 'No Preference',
                      };
                    });
                  }}
                >
                  <option value="">Select a treatment…</option>
                  {services.map((s) => (
                    <option key={s.id} value={s.title}>{s.title}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-wide text-stone">Duration</label>
                <div className="mt-1 grid grid-cols-4 gap-2">
                  {DURATIONS.map((d) => (
                    <button
                      type="button"
                      key={d}
                      onClick={() => setForm((f) => ({ ...f, durationMinutes: d }))}
                      className={`py-2 rounded-xl text-sm border border-sand hairline ${form.durationMinutes === d ? 'tab-active' : 'bg-white text-ink'}`}
                    >
                      {d}m
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="booking-therapist" className="text-xs font-semibold uppercase tracking-wide text-stone">Therapist Preference</label>
                <select
                  id="booking-therapist"
                  className="mt-1 w-full border border-sand rounded-xl px-3 py-2.5 bg-white text-sm"
                  value={form.therapistPreference || 'No Preference'}
                  onChange={(e) => setForm((f) => ({ ...f, therapistPreference: e.target.value }))}
                >
                  <option>No Preference</option>
                  {therapistsFor(therapists, form.serviceName).map((t) => (
                    <option key={t.id} value={`${t.name} (${t.title})`}>
                      {t.name} — {t.role} ({t.years} yrs · {t.title})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="booking-area" className="text-xs font-semibold uppercase tracking-wide text-stone">Dubai Area</label>
                  <select
                    id="booking-area"
                    className="mt-1 w-full border border-sand rounded-xl px-3 py-2.5 bg-white text-sm"
                    value={form.dubaiArea || ''}
                    onChange={(e) => setForm((f) => ({ ...f, dubaiArea: e.target.value }))}
                  >
                    <option value="">Select area…</option>
                    {areas.map((a) => (
                      <option key={a.id} value={a.name}>{a.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="booking-time" className="text-xs font-semibold uppercase tracking-wide text-stone">Preferred Time</label>
                  <input
                    id="booking-time"
                    type="datetime-local"
                    className="mt-1 w-full border border-sand rounded-xl px-3 py-2.5 bg-white text-sm"
                    value={form.preferredTime || ''}
                    onChange={(e) => setForm((f) => ({ ...f, preferredTime: e.target.value }))}
                  />
                </div>
              </div>

              {errorMsg && <p className="text-sm text-oxblood">{errorMsg}</p>}

              <button type="submit" disabled={status === 'submitting'} className="brass-btn w-full py-3.5 rounded-full font-semibold text-sm disabled:opacity-60 flex items-center justify-center gap-2">
                <Icon name="whatsapp" className="w-4 h-4" />
                {status === 'submitting' ? 'Opening WhatsApp…' : 'Send Booking via WhatsApp'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
