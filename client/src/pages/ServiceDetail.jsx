import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../lib/api.js';
import { Icon } from '../components/Icon.jsx';
import { Seo } from '../components/Seo.jsx';
import { FaqAccordion } from '../components/FaqAccordion.jsx';
import { ReviewCard } from '../components/ReviewCard.jsx';
import { useBooking } from '../components/BookingContext.jsx';
import { useLinks } from '../components/LinksContext.jsx';
import { SERVICE_DETAILS } from '../data/serviceDetails.js';
import { breadcrumbSchema, serviceSchema, faqSchema } from '../lib/schema.js';
import { trackEvent } from '../lib/analytics.js';

const TRUST_STRIP = [
  { icon: 'clock', text: '20–35 Min Arrival' },
  { icon: 'shield', text: 'DHA & MOHAP Compliant' },
  { icon: 'star', text: '4.9 Google Rating' },
  { icon: 'check', text: '24/7 Availability' },
];

const AREA_LINKS = [
  { slug: 'dubai-marina', name: 'Dubai Marina' },
  { slug: 'downtown-dubai', name: 'Downtown Dubai' },
  { slug: 'business-bay', name: 'Business Bay' },
  { slug: 'palm-jumeirah', name: 'Palm Jumeirah' },
  { slug: 'jlt', name: 'JLT' },
  { slug: 'al-barsha', name: 'Al Barsha' },
  { slug: 'jvc', name: 'JVC' },
  { slug: 'silicon-oasis', name: 'Silicon Oasis' },
  { slug: 'karama', name: 'Karama' },
  { slug: 'deira', name: 'Deira' },
  { slug: 'satwa', name: 'Satwa' },
  { slug: 'damac-hills-2', name: 'Damac Hills 2' },
];

export default function ServiceDetail() {
  const { slug } = useParams();
  const { openBooking } = useBooking();
  const links = useLinks();
  const [service, setService] = useState(null);
  const [allServices, setAllServices] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | ok | notfound

  useEffect(() => {
    setStatus('loading');
    api.getService(slug)
      .then((s) => {
        setService(s);
        setStatus('ok');
        window.scrollTo(0, 0);
      })
      .catch(() => setStatus('notfound'));
  }, [slug]);

  useEffect(() => {
    api.getServices().then(setAllServices).catch(() => {});
    api.getReviews().then((r) => setReviews(r.slice(0, 2))).catch(() => {});
  }, []);

  if (status === 'loading') {
    return <div className="py-32 text-center text-sm text-stone">Loading…</div>;
  }

  if (status === 'notfound' || !service) {
    return (
      <div className="py-32 text-center">
        <p className="text-sm text-stone mb-4">We couldn't find that treatment.</p>
        <Link to="/services" className="text-sm font-semibold text-abyss hairline-strong px-6 py-3 rounded-full inline-flex items-center gap-2 hover:bg-sand/60">
          <Icon name="arrowRight" className="w-4 h-4 rotate-180" /> Back to All Treatments
        </Link>
      </div>
    );
  }

  const extra = SERVICE_DETAILS[slug] || {};
  const keywords = extra.keywords || [service.title];
  const faqs = (extra.faqs || []).map((f, i) => ({ id: i, question: f.q, answer: f.a }));
  const metaTitle = `${service.title} at Home in Dubai | 20% Off | AJ Home Spa Services`;
  const metaDescription = `Book a ${service.title.toLowerCase()} at home in Dubai. ${service.shortDesc} Male or female therapist, 24/7, 20–35 minute arrival, 20% off your first booking.`;

  const relatedSlugs = extra.related || [];
  const related = relatedSlugs
    .map((s) => allServices.find((svc) => svc.slug === s))
    .filter(Boolean);

  const schema = [
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: service.title, path: `/services/${service.slug}` },
    ]),
    serviceSchema(service, metaDescription),
  ];
  if (faqs.length) schema.push(faqSchema(extra.faqs));

  return (
    <div>
      <Seo title={metaTitle} description={metaDescription} path={`/services/${service.slug}`} schema={schema} image={service.imageUrl} />

      <section className="relative overflow-hidden py-24">
        <img src={service.imageUrl} alt={`${service.title} at home in Dubai`} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-abyss/85 via-abyss/70 to-abyss/90" />
        <div className="max-w-4xl mx-auto px-5 sm:px-8 relative z-10">
          <nav className="text-xs text-ivory/60 mb-5 flex items-center gap-1.5 flex-wrap">
            <Link to="/" className="hover:text-ivory">Home</Link>
            <Icon name="chevronRight" className="w-3 h-3" />
            <Link to="/services" className="hover:text-ivory">Services</Link>
            <Icon name="chevronRight" className="w-3 h-3" />
            <span className="text-ivory/90">{service.title}</span>
          </nav>
          <div className="ornament mb-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassLight">{service.categoryLabel}</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-ivory mb-5">{service.title} at Home in Dubai</h1>
          <p className="text-ivory/70 text-lg leading-relaxed max-w-2xl mb-7">{service.shortDesc}</p>
          <div className="flex flex-wrap items-center gap-4">
            <button onClick={() => openBooking({ service: service.title })} className="brass-btn px-7 py-3.5 rounded-full font-semibold text-sm inline-flex items-center gap-2">
              Book Now <Icon name="arrowRight" className="w-4 h-4" />
            </button>
            <span className="text-sm text-ivory/70 flex items-center gap-1.5">
              <Icon name="sparkle" className="w-4 h-4 text-brassLight" /> 20% off your first booking
            </span>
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
        <p className="text-stone leading-relaxed text-base mb-5">{service.fullDesc}</p>
        {extra.durationNote && (
          <p className="text-sm text-brassDark font-medium flex items-center gap-2 mb-10">
            <Icon name="clock" className="w-4 h-4" /> {extra.durationNote}
          </p>
        )}

        {extra.benefits && (
          <div className="mb-14">
            <h2 className="font-serif text-2xl text-abyss mb-6">Why Book a {service.title}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {extra.benefits.map((b) => (
                <div key={b.title} className="hairline rounded-2xl p-5 bg-white shadow-sm flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-sand flex items-center justify-center text-brassDark shrink-0">
                    <Icon name="check" className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink mb-1">{b.title}</p>
                    <p className="text-xs text-stone leading-relaxed">{b.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {extra.audience && (
          <div className="mb-14">
            <h2 className="font-serif text-2xl text-abyss mb-6">Who Books a {service.title}</h2>
            <ul className="space-y-3">
              {extra.audience.map((a) => (
                <li key={a} className="flex items-start gap-3 text-sm text-stone leading-relaxed">
                  <Icon name="heart" className="w-4 h-4 text-brassDark shrink-0 mt-0.5" /> {a}
                </li>
              ))}
            </ul>
          </div>
        )}

        {extra.included && (
          <div className="mb-14">
            <h2 className="font-serif text-2xl text-abyss mb-6">What's Included</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {extra.included.map((i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-stone leading-relaxed bg-white hairline rounded-xl p-3.5">
                  <Icon name="sparkle" className="w-4 h-4 text-brassDark shrink-0 mt-0.5" /> {i}
                </li>
              ))}
            </ul>
          </div>
        )}

        {extra.sessionFlow && (
          <div className="mb-14">
            <h2 className="font-serif text-2xl text-abyss mb-6">What to Expect During Your Session</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {extra.sessionFlow.map((s, i) => (
                <div key={s.title} className="hairline rounded-2xl p-5 bg-white shadow-sm">
                  <span className="font-serif text-2xl text-brass">{String(i + 1).padStart(2, '0')}</span>
                  <p className="text-sm font-semibold text-ink mt-2 mb-1">{s.title}</p>
                  <p className="text-xs text-stone leading-relaxed">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {(extra.prepTips || extra.aftercare) && (
          <div className="mb-14 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {extra.prepTips && (
              <div>
                <h2 className="font-serif text-xl text-abyss mb-4 flex items-center gap-2">
                  <Icon name="check" className="w-5 h-5 text-brassDark" /> Before Your Session
                </h2>
                <ul className="space-y-2.5">
                  {extra.prepTips.map((p) => (
                    <li key={p} className="text-sm text-stone leading-relaxed flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-brass mt-1.5 shrink-0" /> {p}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {extra.aftercare && (
              <div>
                <h2 className="font-serif text-xl text-abyss mb-4 flex items-center gap-2">
                  <Icon name="thumbsUp" className="w-5 h-5 text-brassDark" /> After Your Session
                </h2>
                <ul className="space-y-2.5">
                  {extra.aftercare.map((p) => (
                    <li key={p} className="text-sm text-stone leading-relaxed flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-brass mt-1.5 shrink-0" /> {p}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {extra.goodToKnow && (
          <div className="mb-14 hairline rounded-2xl p-6 bg-sand/40 flex gap-3">
            <Icon name="shield" className="w-5 h-5 text-brassDark shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-ink mb-1">Good to Know</p>
              <p className="text-sm text-stone leading-relaxed">{extra.goodToKnow}</p>
            </div>
          </div>
        )}

        {extra.pricingTiers && (
          <div className="mb-14">
            <h2 className="font-serif text-2xl text-abyss mb-3">{service.title} Pricing Guide</h2>
            <p className="text-stone leading-relaxed text-sm mb-5">
              {extra.pricingNote || `Every ${service.title.toLowerCase()} session includes travel, full equipment, and setup — there is no call-out fee and no surcharge for any Dubai area. Payment is settled after your session, not before.`}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {extra.pricingTiers.map((t) => (
                <div key={t.minutes} className="hairline rounded-2xl p-4 bg-white shadow-sm text-center">
                  <p className="text-xs uppercase tracking-wide text-stone mb-1">{t.minutes} Minutes</p>
                  <p className="font-serif text-xl text-abyss">AED {t.priceAed}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-stone/70 mt-4">
              Rates shown are for a single-person session. See our <Link to="/rate-list" className="underline hover:text-brassDark">full rate list</Link> for every treatment and duration, or message our concierge to confirm your exact total before booking.
            </p>
          </div>
        )}

        {extra.deepDive && (
          <div className="mb-14">
            <h2 className="font-serif text-2xl text-abyss mb-6">Everything to Know About {service.title}</h2>
            <div className="space-y-8">
              {extra.deepDive.map((d) => (
                <div key={d.heading}>
                  <h3 className="font-serif text-lg text-ink mb-2">{d.heading}</h3>
                  <p className="text-stone leading-relaxed text-sm">{d.body}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mb-14">
          <h2 className="font-serif text-2xl text-abyss mb-6">{service.title} Near You in Dubai</h2>
          <p className="text-stone leading-relaxed text-sm mb-5">
            We deliver {service.title.toLowerCase()} at home across Dubai Marina, Downtown Dubai, JBR, Business Bay,
            Palm Jumeirah, Jumeirah, JLT, Al Barsha, JVC, Silicon Oasis, Karama, Deira, Satwa, and Damac Hills 2 — with
            a 20–35 minute arrival window, 24 hours a day. Every therapist is background-verified, fully insured, and
            trained to DHA and MOHAP wellness standards, with a male or female therapist available on request.
          </p>
          {extra.localNote && (
            <p className="text-stone leading-relaxed text-sm mb-5">{extra.localNote}</p>
          )}
          <p className="text-stone leading-relaxed text-sm mb-5">
            Whichever district you book from, pricing never changes — there is no Marina surcharge, no Palm Jumeirah
            premium, and no extra callout fee for Damac Hills 2 or Silicon Oasis. Each area page below covers the
            building-access notes and most-requested treatments specific to that neighborhood:
          </p>
          <div className="flex flex-wrap gap-2">
            {AREA_LINKS.map((a) => (
              <Link key={a.slug} to={`/areas/${a.slug}`} className="text-xs font-medium text-brassDark bg-sand/60 px-3 py-1.5 rounded-full hover:bg-sand">
                {service.title} in {a.name}
              </Link>
            ))}
          </div>
          <ul className="flex flex-wrap gap-2 mt-5">
            {keywords.map((k) => (
              <li key={k} className="text-xs text-brassDark bg-sand/60 px-3 py-1.5 rounded-full">{k}</li>
            ))}
          </ul>
        </div>

        {faqs.length > 0 && (
          <div className="mb-14">
            <h2 className="font-serif text-2xl text-abyss mb-6">{service.title} FAQs</h2>
            <FaqAccordion faqs={faqs} />
          </div>
        )}

        {reviews.length > 0 && (
          <div className="mb-14">
            <h2 className="font-serif text-2xl text-abyss mb-6 text-center">What Our Clients Say</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {reviews.map((r) => (
                <ReviewCard key={r.id} review={r} />
              ))}
            </div>
          </div>
        )}

        <div className="hairline-strong rounded-3xl p-8 text-center bg-white">
          <h2 className="font-serif text-2xl text-abyss mb-3">Ready to Book Your {service.title}?</h2>
          <p className="text-stone text-sm mb-6 max-w-md mx-auto">
            Message our 24/7 concierge on WhatsApp or fill in the form — we'll confirm your appointment in minutes.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button onClick={() => openBooking({ service: service.title })} className="brass-btn px-7 py-3.5 rounded-full font-semibold text-sm inline-flex items-center gap-2">
              Book Now <Icon name="arrowRight" className="w-4 h-4" />
            </button>
            <a
              href={`https://wa.me/${(links.whatsapp || '').replace(/\D/g, '')}?text=${encodeURIComponent(`Hi! I would like to book a ${service.title}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { source: 'service_detail', service: service.title })}
              className="hairline-strong px-7 py-3.5 rounded-full font-semibold text-sm inline-flex items-center gap-2 hover:bg-sand/60"
            >
              <Icon name="whatsapp" className="w-4 h-4" /> WhatsApp Us
            </a>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="font-serif text-2xl text-abyss mb-6 text-center">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {related.map((r) => (
                <Link key={r.slug} to={`/services/${r.slug}`} className="group hairline rounded-2xl overflow-hidden bg-white shadow-sm hover:border-brass transition-colors">
                  <div className="relative h-32 overflow-hidden">
                    <img src={r.imageUrl} alt={r.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <div className="p-4">
                    <p className="text-sm font-semibold text-ink">{r.title}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
