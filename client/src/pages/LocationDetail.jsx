import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../lib/api.js';
import { Icon } from '../components/Icon.jsx';
import { Seo } from '../components/Seo.jsx';
import { FaqAccordion } from '../components/FaqAccordion.jsx';
import { useBooking } from '../components/BookingContext.jsx';
import { useLinks } from '../components/LinksContext.jsx';
import { breadcrumbSchema, locationSchema, faqSchema } from '../lib/schema.js';
import { trackEvent } from '../lib/analytics.js';

const TRUST_STRIP = [
  { icon: 'clock', text: 'Honest Arrival Estimates' },
  { icon: 'shield', text: 'DHA & MOHAP Compliant' },
  { icon: 'star', text: '4.9 Google Rating' },
  { icon: 'check', text: '24/7 Availability' },
];

const HERO_IMAGE = '/images/services/full-body-massage.jpg';

export default function LocationDetail() {
  const { slug } = useParams();
  const { openBooking } = useBooking();
  const links = useLinks();
  const [location, setLocation] = useState(null);
  const [allServices, setAllServices] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    setStatus('loading');
    api.getLocation(slug)
      .then((l) => {
        setLocation(l);
        setStatus('ok');
        window.scrollTo(0, 0);
      })
      .catch(() => setStatus('notfound'));
  }, [slug]);

  useEffect(() => {
    api.getServices().then(setAllServices).catch(() => {});
  }, []);

  if (status === 'loading') {
    return <div className="py-32 text-center text-sm text-stone">Loading…</div>;
  }

  if (status === 'notfound' || !location) {
    return (
      <div className="py-32 text-center">
        <p className="text-sm text-stone mb-4">We couldn't find that area.</p>
        <Link to="/areas" className="text-sm font-semibold text-abyss hairline-strong px-6 py-3 rounded-full inline-flex items-center gap-2 hover:bg-sand/60">
          <Icon name="arrowRight" className="w-4 h-4 rotate-180" /> Back to All Areas
        </Link>
      </div>
    );
  }

  const popularServices = (location.popularServiceSlugs || [])
    .map((s) => allServices.find((svc) => svc.slug === s))
    .filter(Boolean);

  const faqs = (location.faqs || []).map((f) => ({ id: f.id, question: f.question, answer: f.answer }));

  const schema = [
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Areas We Cover', path: '/areas' },
      { name: location.areaName, path: `/areas/${location.slug}` },
    ]),
    locationSchema(location),
  ];
  if (faqs.length) schema.push(faqSchema(location.faqs.map((f) => ({ q: f.question, a: f.answer }))));

  return (
    <div>
      <Seo title={location.metaTitle} description={location.metaDescription} path={`/areas/${location.slug}`} schema={schema} image={HERO_IMAGE} />

      <section className="relative overflow-hidden py-24">
        <img src={HERO_IMAGE} alt={`Home massage in ${location.areaName}, Dubai`} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-abyss/85 via-abyss/70 to-abyss/90" />
        <div className="max-w-4xl mx-auto px-5 sm:px-8 relative z-10">
          <nav className="text-xs text-ivory/60 mb-5 flex items-center gap-1.5 flex-wrap">
            <Link to="/" className="hover:text-ivory">Home</Link>
            <Icon name="chevronRight" className="w-3 h-3" />
            <Link to="/areas" className="hover:text-ivory">Areas We Cover</Link>
            <Icon name="chevronRight" className="w-3 h-3" />
            <span className="text-ivory/90">{location.areaName}</span>
          </nav>
          <div className="ornament mb-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassLight">{location.etaText} Arrival</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-ivory mb-5">{location.heroTagline}</h1>
          <p className="text-ivory/70 text-lg leading-relaxed max-w-2xl mb-7">{location.intro}</p>
          <div className="flex flex-wrap items-center gap-4">
            <button onClick={() => openBooking({ area: location.areaName })} className="brass-btn px-7 py-3.5 rounded-full font-semibold text-sm inline-flex items-center gap-2">
              Book in {location.areaName} <Icon name="arrowRight" className="w-4 h-4" />
            </button>
            <a
              href={`https://wa.me/${(links.whatsapp || '').replace(/\D/g, '')}?text=${encodeURIComponent(`Hi! I'd like to book a home massage in ${location.areaName}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { source: 'location_detail', area: location.areaName })}
              className="text-sm text-ivory/70 hover:text-ivory flex items-center gap-1.5"
            >
              <Icon name="whatsapp" className="w-4 h-4 text-brassLight" /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      <div className="bg-white hairline border-x-0 py-4">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
          {TRUST_STRIP.map((t) => (
            <span key={t.text} className="flex items-center gap-2 text-xs sm:text-sm font-medium text-stone">
              <Icon name={t.icon} className="w-4 h-4 text-brassDark" /> {t.text}
            </span>
          ))}
        </div>
      </div>

      <section className="max-w-4xl mx-auto px-5 sm:px-8 py-16">
        <div className="mb-14">
          <h2 className="font-serif text-2xl text-abyss mb-4 flex items-center gap-2">
            <Icon name="mapPin" className="w-5 h-5 text-brassDark" /> Landmarks & Coverage
          </h2>
          <p className="text-stone leading-relaxed text-sm">{location.landmarks}</p>
        </div>

        <div className="mb-14">
          <h2 className="font-serif text-2xl text-abyss mb-4">Who Books Us in {location.areaName}</h2>
          <p className="text-stone leading-relaxed text-sm">{location.localLife}</p>
        </div>

        <div className="mb-14 hairline rounded-2xl p-6 bg-sand/40 flex gap-3">
          <Icon name="shield" className="w-5 h-5 text-brassDark shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-ink mb-1">Arrival & Access in {location.areaName}</p>
            <p className="text-sm text-stone leading-relaxed">{location.accessNotes}</p>
          </div>
        </div>

        {popularServices.length > 0 && (
          <div className="mb-14">
            <h2 className="font-serif text-2xl text-abyss mb-6">What {location.areaName} Books Most</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {popularServices.map((s) => (
                <Link
                  key={s.slug}
                  to={`/services/${s.slug}`}
                  className="group hairline rounded-2xl overflow-hidden bg-white shadow-sm hover:border-brass transition-colors"
                >
                  <div className="relative h-32 overflow-hidden">
                    <img src={s.imageUrl} alt={s.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <div className="p-4">
                    <p className="text-sm font-semibold text-ink">{s.title}</p>
                    <p className="text-xs text-brassDark mt-1">From AED {s.priceFrom}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {faqs.length > 0 && (
          <div className="mb-14">
            <h2 className="font-serif text-2xl text-abyss mb-6">{location.areaName} FAQs</h2>
            <FaqAccordion faqs={faqs} />
          </div>
        )}

        <div className="hairline-strong rounded-3xl p-8 text-center bg-white">
          <h2 className="font-serif text-2xl text-abyss mb-3">Ready to Book in {location.areaName}?</h2>
          <p className="text-stone text-sm mb-6 max-w-md mx-auto">
            Message our 24/7 concierge on WhatsApp or fill in the form — we'll confirm your appointment and arrival window in minutes.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button onClick={() => openBooking({ area: location.areaName })} className="brass-btn px-7 py-3.5 rounded-full font-semibold text-sm inline-flex items-center gap-2">
              Book Now <Icon name="arrowRight" className="w-4 h-4" />
            </button>
            <a
              href={`https://wa.me/${(links.whatsapp || '').replace(/\D/g, '')}?text=${encodeURIComponent(`Hi! I'd like to book a home massage in ${location.areaName}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { source: 'location_detail_cta', area: location.areaName })}
              className="hairline-strong px-7 py-3.5 rounded-full font-semibold text-sm inline-flex items-center gap-2 hover:bg-sand/60"
            >
              <Icon name="whatsapp" className="w-4 h-4" /> WhatsApp Us
            </a>
          </div>
        </div>

        <div className="mt-14 text-center">
          <Link to="/areas" className="text-sm font-semibold text-abyss hairline-strong px-6 py-3 rounded-full inline-flex items-center gap-2 hover:bg-sand/60">
            <Icon name="arrowRight" className="w-4 h-4 rotate-180" /> View All Areas We Cover
          </Link>
        </div>
      </section>
    </div>
  );
}
