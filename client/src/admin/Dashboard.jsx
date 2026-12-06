import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminApi } from '../lib/api.js';
import { Icon } from '../components/Icon.jsx';

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    Promise.all([adminApi.getBookings(), adminApi.getContactRequests(), adminApi.getServices()])
      .then(([bookings, contacts, services]) => {
        setStats({
          newBookings: bookings.filter((b) => b.status === 'new').length,
          totalBookings: bookings.length,
          newContacts: contacts.filter((c) => c.status === 'new').length,
          totalContacts: contacts.length,
          activeServices: services.filter((s) => s.isActive).length,
          totalServices: services.length,
        });
      })
      .catch(() => {});
  }, []);

  const CARDS = [
    { to: '/admin/bookings', label: 'New Bookings', value: stats?.newBookings, sub: `${stats?.totalBookings ?? '—'} total`, icon: 'clock' },
    { to: '/admin/contact-requests', label: 'New Contact Requests', value: stats?.newContacts, sub: `${stats?.totalContacts ?? '—'} total`, icon: 'mapPin' },
    { to: '/admin/services', label: 'Active Services', value: stats?.activeServices, sub: `${stats?.totalServices ?? '—'} total`, icon: 'gem' },
  ];

  return (
    <div>
      <h1 className="font-serif text-2xl text-abyss mb-1">Dashboard</h1>
      <p className="text-sm text-stone mb-8">Manage your site's content, services and incoming requests.</p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
        {CARDS.map((c) => (
          <Link key={c.to} to={c.to} className="bg-white rounded-2xl hairline p-6 shadow-sm hover:border-brass transition-colors">
            <div className="w-10 h-10 rounded-full bg-sand flex items-center justify-center text-brassDark mb-4">
              <Icon name={c.icon} className="w-5 h-5" />
            </div>
            <p className="font-serif text-3xl text-abyss">{c.value ?? '—'}</p>
            <p className="text-sm font-medium text-ink">{c.label}</p>
            <p className="text-xs text-stone">{c.sub}</p>
          </Link>
        ))}
      </div>

      <div className="bg-white rounded-2xl hairline p-6 shadow-sm">
        <h2 className="font-serif text-lg text-ink mb-4">Quick Links</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { to: '/admin/home', label: 'Edit Home Page Copy' },
            { to: '/admin/about', label: 'Edit About Page Copy' },
            { to: '/admin/contact-page', label: 'Edit Contact Page Copy' },
            { to: '/admin/services-page', label: 'Edit Services Page SEO Copy' },
            { to: '/admin/links', label: 'Edit Phone / WhatsApp / Email' },
            { to: '/admin/services', label: 'Add or Edit Services' },
            { to: '/admin/images', label: 'Change Site Images' },
            { to: '/admin/media', label: 'Open Media Library' },
            { to: '/admin/blog', label: 'Write or Edit a Blog Post' },
          ].map((l) => (
            <Link key={l.to} to={l.to} className="flex items-center justify-between hairline rounded-xl px-4 py-3 text-sm font-medium text-ink hover:bg-sand/40">
              {l.label} <Icon name="arrowRight" className="w-4 h-4 text-stone" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
