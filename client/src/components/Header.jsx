import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Icon } from './Icon.jsx';
import { useBooking } from './BookingContext.jsx';
import { useLinks } from './LinksContext.jsx';
import { trackEvent } from '../lib/analytics.js';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/areas', label: 'Areas' },
  { to: '/rate-list', label: 'Rate List' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const { openBooking } = useBooking();
  const links = useLinks();

  return (
    <header className="sticky top-0 z-50 frosted-nav hairline border-t-0 border-x-0">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-24 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <img src="/logo.png" alt="AJ Home Spa Services" className="h-14 sm:h-20 w-auto" />
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-sm font-medium tracking-wide transition-colors ${isActive ? 'text-abyss' : 'text-stone hover:text-abyss'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href={`tel:${links.phone.replace(/\s/g, '')}`}
            onClick={() => trackEvent('phone_click', { source: 'header' })}
            className="flex items-center gap-2 text-sm font-medium text-ink"
          >
            <Icon name="phone" className="w-4 h-4 text-brassDark" /> {links.phone}
          </a>
          <button onClick={() => openBooking({})} className="brass-btn px-5 py-2.5 rounded-full text-sm font-semibold">
            Book Now
          </button>
        </div>

        <button
          className="lg:hidden w-10 h-10 flex items-center justify-center"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          <Icon name={open ? 'close' : 'menu'} className="w-6 h-6 text-abyss" />
        </button>
      </div>

      {open && (
        <div className="lg:hidden hairline border-x-0 border-b-0 bg-linen px-5 pb-6 pt-2">
          <nav className="flex flex-col gap-4">
            {LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)} className="text-base font-medium text-ink">
                {l.label}
              </NavLink>
            ))}
            <button
              onClick={() => { setOpen(false); openBooking({}); }}
              className="brass-btn w-full py-3 rounded-full text-sm font-semibold mt-2"
            >
              Book Now
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
