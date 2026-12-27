import { Link } from 'react-router-dom';
import { Icon } from './Icon.jsx';
import { useLinks } from './LinksContext.jsx';
import { trackEvent } from '../lib/analytics.js';

export function Footer() {
  const links = useLinks();
  return (
    <footer className="bg-abyss text-ivory">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <img src="/logo.png" alt="AJ Home Spa Services" className="h-20 w-auto mb-4 rounded-xl bg-ivory/95 px-3 py-2" />
          <p className="text-sm text-ivory/60 leading-relaxed">
            Massage at your home, spa at your doorstep — ultra-luxury 24/7 home spa rituals delivered anywhere across Dubai.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold text-brassLight mb-4 tracking-wide uppercase">Explore</p>
          <ul className="space-y-2 text-sm text-ivory/70">
            <li><Link to="/about" className="hover:text-brassLight">About Us</Link></li>
            <li><Link to="/services" className="hover:text-brassLight">Services</Link></li>
            <li><Link to="/areas" className="hover:text-brassLight">Areas We Cover</Link></li>
            <li><Link to="/rate-list" className="hover:text-brassLight">Rate List</Link></li>
            <li><Link to="/blog" className="hover:text-brassLight">Blog</Link></li>
            <li><Link to="/case-studies" className="hover:text-brassLight">Case Studies</Link></li>
            <li><Link to="/contact#faq" className="hover:text-brassLight">FAQs</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-brassLight mb-4 tracking-wide uppercase">Contact</p>
          <ul className="space-y-3 text-sm text-ivory/70">
            <li className="flex items-center gap-2">
              <Icon name="phone" className="w-4 h-4 text-brass" />
              <a
                href={`tel:${links.phone.replace(/\s/g, '')}`}
                onClick={() => trackEvent('phone_click', { source: 'footer' })}
                className="hover:text-brassLight"
              >
                {links.phone}
              </a>
            </li>
            <li className="flex items-center gap-2"><Icon name="mapPin" className="w-4 h-4 text-brass" /> {links.address}</li>
            <li>{links.email}</li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-brassLight mb-4 tracking-wide uppercase">Follow</p>
          <ul className="space-y-2 text-sm text-ivory/70">
            <li>{links.instagram}</li>
            <li>{links.facebook}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 flex flex-col sm:flex-row items-center justify-center gap-2 text-center text-xs text-ivory/40">
        <span>© {new Date().getFullYear()} AJ Home Spa Services. All rights reserved.</span>
        <span className="hidden sm:inline">·</span>
        <Link to="/admin" className="hover:text-ivory/70">Admin Login</Link>
      </div>
    </footer>
  );
}
