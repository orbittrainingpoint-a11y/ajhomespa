import { useEffect, useState } from 'react';
import { adminApi } from '../lib/api.js';

const STATUSES = ['new', 'contacted', 'closed'];
const STATUS_COLOR = { new: 'text-brassDark', contacted: 'text-pine', closed: 'text-stone' };

export default function ContactsAdmin() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  function load() {
    adminApi.getContactRequests().then((rows) => {
      setRequests(rows);
      setLoading(false);
    }).catch(() => setLoading(false));
  }

  useEffect(load, []);

  async function handleStatusChange(id, status) {
    setRequests((rows) => rows.map((r) => (r.id === id ? { ...r, status } : r)));
    try {
      await adminApi.updateContactStatus(id, status);
    } catch {
      load();
    }
  }

  return (
    <div>
      <h1 className="font-serif text-2xl text-abyss mb-1">Contact Requests</h1>
      <p className="text-sm text-stone mb-8">Every submission from the Contact page's concierge form, newest first.</p>

      {loading ? (
        <p className="text-sm text-stone">Loading…</p>
      ) : !requests.length ? (
        <p className="text-sm text-stone bg-white rounded-2xl hairline p-6">No contact requests yet.</p>
      ) : (
        <div className="space-y-4">
          {requests.map((r) => (
            <div key={r.id} className="bg-white rounded-2xl hairline p-5 shadow-sm">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <p className="font-semibold text-ink">{r.fullName} <span className="text-stone font-normal">· {r.phone}</span></p>
                  <p className="text-sm text-stone">{r.serviceName} · {r.dubaiArea}</p>
                  {r.notes && <p className="text-sm text-ink mt-2 bg-sand/40 rounded-lg px-3 py-2">{r.notes}</p>}
                  <p className="text-xs text-stone mt-2">{new Date(r.createdAt).toLocaleString()}</p>
                </div>
                <select
                  className={`border border-sand rounded-lg px-2 py-1.5 text-xs font-semibold bg-white shrink-0 ${STATUS_COLOR[r.status]}`}
                  value={r.status}
                  onChange={(e) => handleStatusChange(r.id, e.target.value)}
                >
                  {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
