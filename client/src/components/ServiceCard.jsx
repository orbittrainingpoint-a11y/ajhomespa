import { Link } from 'react-router-dom';
import { Icon } from './Icon.jsx';
import { useBooking } from './BookingContext.jsx';

export function ServiceCard({ service }) {
  const { openBooking } = useBooking();
  const detailHref = `/services/${service.slug}`;

  return (
    <div className="group bg-white rounded-2xl hairline overflow-hidden hover:border-brass transition-colors shadow-sm">
      <Link to={detailHref} className="relative h-48 overflow-hidden block">
        <img
          src={service.imageUrl}
          alt={service.title}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-abyss/80 via-abyss/10 to-transparent" />
        <span className="absolute top-3 left-3 text-[11px] uppercase tracking-wide text-brassLight font-semibold z-10 bg-black/30 px-2.5 py-1 rounded-full backdrop-blur-sm">
          {service.categoryLabel}
        </span>
        <div className="absolute bottom-3 right-3 z-10 w-10 h-10 rounded-full bg-white/15 border border-brass/40 backdrop-blur-sm flex items-center justify-center text-brassLight">
          <Icon name={service.icon} className="w-4.5 h-4.5" />
        </div>
      </Link>
      <div className="p-5">
        <Link to={detailHref}>
          <h3 className="font-serif text-lg text-ink mb-1 hover:text-brassDark transition-colors">{service.title}</h3>
        </Link>
        <p className="text-sm text-stone leading-relaxed mb-4">{service.shortDesc}</p>
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-brassDark flex items-center gap-1.5">
            <Icon name="sparkle" className="w-3.5 h-3.5" /> 20% Off
          </span>
          <div className="flex items-center gap-4">
            <Link to={detailHref} className="text-sm font-semibold text-stone hover:text-ink flex items-center gap-1">
              Details
            </Link>
            <button
              onClick={() => openBooking({ service: service.title })}
              className="text-sm font-semibold text-abyss flex items-center gap-1 hover:gap-2 transition-all"
            >
              Book <Icon name="arrowRight" className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
