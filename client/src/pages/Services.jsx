import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api.js';
import { Icon } from '../components/Icon.jsx';
import { ServiceCard } from '../components/ServiceCard.jsx';
import { Seo } from '../components/Seo.jsx';
import { breadcrumbSchema, serviceListSchema } from '../lib/schema.js';

const FILTERS = [
  { key: 'all', label: 'All Treatments' },
  { key: 'relaxation', label: 'Relaxation & Spa' },
  { key: 'therapeutic', label: 'Deep Therapeutic' },
  { key: 'specialty', label: 'Specialty & Couples' },
];

const HERO_IMG = 'https://images.unsplash.com/photo-1519824145371-296894a0daa9?auto=format&fit=crop&w=1600&q=80';

const DEFAULT_CONTENT = {
  seoEyebrow: 'Massage Services in Dubai',
  seoHeadline: 'Every Home Massage & Spa at Home Service We Offer in Dubai',
  seoParagraph1:
    "From a traditional Thai massage at home to a clinical deep tissue massage at home, AJ Home Spa Services brings every treatment on this page to your door as a genuine outcall and in-home massage service — no studio visit required. We're booked by hotel guests for in-room hotel massage, couples for a shared date-night ritual, and offices for corporate wellness massage days, with a male or female therapist for every booking and your gender preference always respected.",
  seoParagraph2:
    'Our full menu covers Thai massage, male / female massage, deep tissue massage, relaxation massage, full body massage, couple massage, four hands massage, Swedish massage, aromatherapy massage, sports massage, foot massage, and hot oil massage — the most searched home massage services in Dubai, all delivered with hotel-grade equipment, hospital-grade linens, and warm therapeutic oils, whether you book for your villa, apartment, hotel room, or office.',
  seoParagraph3:
    'Looking for a massage near me, an outcall therapist near me, in-room hotel massage, or a same-day spa at home in Dubai? Every AJ Home Spa Services therapist is background-verified, fully insured, and trained to DHA and MOHAP wellness standards. We serve Dubai Marina, Downtown Dubai, JBR, Business Bay, Palm Jumeirah, Jumeirah, JLT, Al Barsha, JVC, Silicon Oasis, Karama, Deira, Satwa, and Damac Hills 2 with a 20–35 minute arrival window, 24 hours a day — book online or message us on WhatsApp for 20% off your first booking.',
};

export default function Services() {
  const [services, setServices] = useState([]);
  const [filter, setFilter] = useState('all');
  const [images, setImages] = useState({ services_hero: HERO_IMG });
  const [content, setContent] = useState(DEFAULT_CONTENT);

  useEffect(() => {
    api.getServices(filter).then(setServices).catch(() => {});
  }, [filter]);

  useEffect(() => {
    api.getImages().then((img) => setImages((d) => ({ ...d, ...img }))).catch(() => {});
  }, []);

  useEffect(() => {
    api.getContent('services').then((c) => setContent((d) => ({ ...d, ...c }))).catch(() => {});
  }, []);

  const schema = [
    breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }]),
    ...(services.length ? [serviceListSchema(services)] : []),
  ];

  return (
    <div>
      <Seo
        title="Massage at Home & Spa at Your Doorstep in Dubai — All 12 Treatments | AJ Home Spa Services"
        description="Explore all 12 massage at home and spa at your doorstep treatments in Dubai — Thai, deep tissue, couple, Swedish, sports, hot oil and more. Male or female therapist, 24/7, 20% off your first booking."
        path="/services"
        schema={schema}
      />
      <section className="relative overflow-hidden py-28">
        <img src={images.services_hero} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-abyss/80 via-abyss/70 to-abyss/90" />
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center relative z-10">
          <div className="ornament mb-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassLight">Our Treatments</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-ivory mb-5">Twelve Rituals, One Standard of Excellence</h1>
          <p className="text-ivory/70 text-lg leading-relaxed max-w-2xl mx-auto">
            From deep clinical bodywork to indulgent couple's rituals, every massage at your home and spa at your
            doorstep is delivered with hotel-grade equipment and uncompromising care.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="flex flex-wrap gap-3 justify-center mb-10">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium hairline ${filter === f.key ? 'tab-active' : 'bg-white text-ink hover:bg-sand/60'}`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <ServiceCard key={s.id} service={s} />
          ))}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-5 sm:px-8 py-20">
        <div className="text-center mb-8">
          <div className="ornament mb-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassDark">{content.seoEyebrow}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-abyss">{content.seoHeadline}</h2>
        </div>
        <div className="space-y-5 text-stone leading-relaxed text-[15px] sm:text-base">
          <p>{content.seoParagraph1}</p>
          <p>{content.seoParagraph2}</p>
          <p>{content.seoParagraph3}</p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-5 sm:px-8 py-20 text-center">
        <h2 className="font-serif text-3xl text-abyss mb-4">Available at Your Hotel or Residence</h2>
        <p className="text-stone leading-relaxed max-w-xl mx-auto mb-8">
          We visit all Dubai hotels, serviced apartments and private homes with zero extra travel charges.
        </p>
        <Link to="/contact#faq" className="hairline-strong px-7 py-3.5 rounded-full font-semibold text-sm inline-flex items-center gap-2 hover:bg-sand/60">
          Read Our FAQs <Icon name="arrowRight" className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
}
