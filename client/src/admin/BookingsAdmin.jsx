import { useEffect, useState } from 'react';
import { adminApi } from '../lib/api.js';

const STATUSES = ['new', 'confirmed', 'completed', 'cancelled'];
const STATUS_COLOR = { new: 'text-brassDark', confirmed: 'text-pine', completed: 'text-stone', cancelled: 'text-oxblood' };

export default function BookingsAdmin() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  function load() {
    adminApi.getBookings().then((rows) => {
      setBookings(rows);
      setLoading(false);
    }).catch(() => setLoading(false));
  }

  useEffect(load, []);

  async function handleStatusChange(id, status) {
    setBookings((rows) => rows.map((r) => (r.id === id ? { ...r, status } : r)));
    try {
      await adminApi.updateBookingStatus(id, status);
    } catch {
      load();
    }
  }

  return (
    <div>
      <h1 className="font-serif text-2xl text-abyss mb-1">Bookings</h1>
      <p className="text-sm text-stone mb-8">Every request submitted through the booking modal, newest first.</p>

      {loading ? (
        <p className="text-sm text-stone">Loading…</p>
      ) : !bookings.length ? (
        <p className="text-sm text-stone bg-white rounded-2xl hairline p-6">No bookings yet.</p>
      ) : (
        <div className="bg-white rounded-2xl hairline shadow-sm overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-stone hairline border-x-0 border-t-0">
                <th className="px-5 py-3">Treatment</th>
                <th className="px-5 py-3">Duration</th>
                <th className="px-5 py-3">Therapist</th>
                <th className="px-5 py-3">Area</th>
                <th className="px-5 py-3">Preferred Time</th>
                <th className="px-5 py-3">Price</th>
                <th className="px-5 py-3">Requested</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id} className="hairline border-x-0 border-t-0 last:border-b-0">
                  <td className="px-5 py-3 font-medium text-ink whitespace-nowrap">{b.serviceName}</td>
                  <td className="px-5 py-3 whitespace-nowrap">{b.durationMinutes}m</td>
                  <td className="px-5 py-3 whitespace-nowrap">{b.therapistPreference}</td>
                  <td className="px-5 py-3 whitespace-nowrap">{b.dubaiArea}</td>
                  <td className="px-5 py-3 whitespace-nowrap">{b.preferredTime}</td>
                  <td className="px-5 py-3 whitespace-nowrap font-semibold text-brassDark">{b.priceAed ? `AED ${b.priceAed}` : '—'}</td>
                  <td className="px-5 py-3 whitespace-nowrap text-stone">{new Date(b.createdAt).toLocaleString()}</td>
                  <td className="px-5 py-3">
                    <select
                      className={`border border-sand rounded-lg px-2 py-1.5 text-xs font-semibold bg-white ${STATUS_COLOR[b.status]}`}
                      value={b.status}
                      onChange={(e) => handleStatusChange(b.id, e.target.value)}
                    >
                      {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
