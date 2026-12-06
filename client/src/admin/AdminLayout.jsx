import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { auth } from '../lib/api.js';
import { Icon } from '../components/Icon.jsx';

const NAV = [
  { to: '/admin', label: 'Dashboard', icon: 'star', end: true },
  { to: '/admin/home', label: 'Home Page', icon: 'bed' },
  { to: '/admin/about', label: 'About Page', icon: 'heart' },
  { to: '/admin/contact-page', label: 'Contact Page', icon: 'mapPin' },
  { to: '/admin/services-page', label: 'Services Page Copy', icon: 'fileText' },
  { to: '/admin/links', label: 'Contact Links & Buttons', icon: 'phone' },
  { to: '/admin/services', label: 'Services', icon: 'gem' },
  { to: '/admin/images', label: 'Site Images', icon: 'image' },
  { to: '/admin/media', label: 'Media Library', icon: 'sparkle' },
  { to: '/admin/blog', label: 'Blog', icon: 'fileText' },
  { to: '/admin/bookings', label: 'Bookings', icon: 'clock' },
  { to: '/admin/contact-requests', label: 'Contact Requests', icon: 'check' },
];

export default function AdminLayout() {
  const navigate = useNavigate();

  function handleLogout() {
    auth.logout();
    navigate('/admin/login');
  }

  return (
    <div className="min-h-screen flex bg-sand/40">
      <aside className="w-64 shrink-0 bg-abyss text-ivory flex flex-col">
        <div className="p-6 hairline border-x-0 border-t-0">
          <img src="/logo.png" alt="AJ Home Spa Services" className="w-full h-auto rounded-lg bg-ivory/95 p-2 mb-1" />
          <p className="text-xs text-ivory/50 mt-1">CMS Admin</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive ? 'bg-brass/15 text-brassLight' : 'text-ivory/70 hover:bg-white/5'
                }`
              }
            >
              <Icon name={n.icon} className="w-4 h-4" /> {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="p-4 hairline border-x-0 border-b-0 space-y-2">
          <a href="/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs text-ivory/60 hover:text-brassLight px-3 py-2">
            <Icon name="arrowRight" className="w-3.5 h-3.5" /> View Live Site
          </a>
          <button onClick={handleLogout} className="flex items-center gap-2 text-xs text-ivory/60 hover:text-oxblood px-3 py-2 w-full">
            <Icon name="close" className="w-3.5 h-3.5" /> Logout ({auth.getUsername()})
          </button>
        </div>
      </aside>
      <main className="flex-1 p-8 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
