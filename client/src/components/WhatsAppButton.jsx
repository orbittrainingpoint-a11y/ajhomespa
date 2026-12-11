import { Icon } from './Icon.jsx';
import { useLinks } from './LinksContext.jsx';
import { trackEvent } from '../lib/analytics.js';

export function WhatsAppButton() {
  const links = useLinks();
  return (
    <a
      href={`https://wa.me/${links.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent('whatsapp_click', { source: 'floating_button' })}
      className="wa-ring fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-whatsapp text-white flex items-center justify-center shadow-xl"
      aria-label="Chat on WhatsApp"
    >
      <Icon name="whatsapp" className="w-7 h-7" />
    </a>
  );
}
