import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api.js';
import { Icon, GoogleGMark } from '../components/Icon.jsx';
import { ServiceCard } from '../components/ServiceCard.jsx';
import { ReviewCard } from '../components/ReviewCard.jsx';
import { RateListRow } from '../components/RateListRow.jsx';
import { FaqAccordion } from '../components/FaqAccordion.jsx';
import { useBooking } from '../components/BookingContext.jsx';
import { useLinks } from '../components/LinksContext.jsx';
import { Seo } from '../components/Seo.jsx';
import { businessSchema, serviceListSchema, faqSchema } from '../lib/schema.js';

const COMPARISON = [
  { topic: 'Travel time', home: 'None — the therapist comes to you', spa: 'Round trip plus parking or a taxi both ways' },
  { topic: 'Waiting room', home: 'Never — you start at the time confirmed', spa: 'Common if the spa is running behind' },
  { topic: 'Privacy', home: 'Your own room, your own pace', spa: 'Shared facilities, treatment-room turnover' },
  { topic: 'Hours', home: 'True 24/7, including 2am arrivals', spa: 'Fixed opening hours, usually closed by 10–11pm' },
  { topic: 'Couples sessions', home: 'Two therapists, one room, your choice of space', spa: 'Subject to a couples suite being free' },
  { topic: 'Pricing', home: 'One transparent figure, no tipping expected', spa: 'Listed price plus travel, parking, and a tip' },
];

const TRUST = [
  { icon: 'clock', title: '20–35 Min Arrival', text: 'Dispatched from hubs across Dubai' },
  { icon: 'shield', title: 'DHA Compliant', text: 'Fully licensed & background-checked' },
  { icon: 'star', title: '4.9 Google Rating', text: 'From 300+ verified reviews' },
  { icon: 'check', title: '24/7 Availability', text: 'Every day, every hour, no exceptions' },
];

const PILLARS = [
  { icon: 'bed', title: 'Hotel-Grade Setup', text: 'Cushioned portable bed, hospital-grade linens, and warm botanical oils, arranged in minutes.' },
  { icon: 'shield', title: 'Verified Therapists', text: 'Every practitioner is identity-checked, DHA-compliant, and handpicked for technical mastery.' },
  { icon: 'clock', title: 'True 24/7 Dispatch', text: 'Midnight after a flight or a Sunday morning — our concierge team never sleeps.' },
  { icon: 'heart', title: 'Total Discretion', text: 'Quiet arrivals, modest presentation, and complete privacy in your own space.' },
];

const PROCESS = [
  { step: '01', title: 'Choose Your Ritual', text: 'Browse 12 signature treatments and select duration, therapist preference, and timing.' },
  { step: '02', title: 'Confirm on WhatsApp', text: 'Our concierge confirms price and arrival window within minutes, any hour of the day.' },
  { step: '03', title: 'Therapist Arrives', text: 'A fully equipped specialist reaches your door in 20–35 minutes, discreetly and on time.' },
  { step: '04', title: 'Relax & Restore', text: 'Settle into your private sanctuary while we handle every detail of the setup and departure.' },
];

const MARQUEE_ITEMS = ['24/7 Availability', 'Certified Therapists', 'Dubai-Wide Coverage', '20% Off Your First Booking', 'Hotel-Grade Equipment', 'Female & Male Therapists'];

const AUDIENCES = [
  { icon: 'clock', title: 'Busy Professionals', text: 'Switch off after a long day with a massage at home — no commute, no waiting room.' },
  { icon: 'bed', title: 'Hotel Guests & Tourists', text: 'In-room hotel massage anywhere in Dubai — we visit guests at every major hotel.' },
  { icon: 'heart', title: 'Couples', text: 'Share a synchronized couple or four hands massage for a date night or anniversary.' },
  { icon: 'shield', title: 'Offices & Teams', text: 'Corporate wellness and office massage days to help your team recharge together.' },
  { icon: 'genderBoth', title: 'Any Gender Combination', text: 'Female-to-male, male-to-female, female-to-female, or male-to-male — free to request.' },
  { icon: 'bolt', title: 'Late-Night & Jet-Lagged Travelers', text: '2am arrivals, red-eye landings, last-minute plans — we never close.' },
];

const FEATURED_TILE_TITLES = ['Swedish Massage', 'Deep Tissue Massage', 'Four Hands Massage', 'Couple Massage', 'Thai Massage'];

const DEFAULT_CONTENT = {
  heroEyebrow: 'The Sanctuary Edit',
  heroHeadline: 'Massage at Your Home, Spa at Your Doorstep — 24/7, Anywhere in Dubai',
  heroSubtext: 'AJ Home Spa Services brings five-star therapeutic and relaxation rituals — spa at your home — by certified therapists, to your home, villa, or hotel suite, day or night, in 20 to 35 minutes.',
  heroPrimaryCtaLabel: 'Book Your Ritual',
  heroSecondaryCtaLabel: 'Explore Treatments',
  sanctuaryEyebrow: 'The Private Sanctuary',
  sanctuaryHeadline: 'A Five-Star Spa, Rebuilt Entirely Around Your Own Four Walls',
  sanctuaryQuote: "We don't bring a massage to your home — we bring the entire sanctuary: the bed, the linens, the scent, the silence, and a specialist trained to read exactly what your body needs.",
  heritageEyebrow: 'A Decade of Trust',
  heritageQuote: "What began as a two-therapist outcall service has grown into Dubai's most trusted name in home spa luxury wellness — without losing the personal touch that started it all.",
  finalCtaQuote: 'Your sanctuary is only a WhatsApp message away — any hour, any day.',
  finalCtaButtonLabel: 'Book Your Ritual Now',
  seoEyebrow: 'Massage At Your Home, Dubai',
  seoHeadline: 'Massage at Your Home & Spa at Your Doorstep, Anywhere in Dubai',
  seoParagraph1:
    "AJ Home Spa Services is Dubai's premier home spa — the trusted name for massage at your home and spa at your doorstep. Whether you need a relaxing Swedish massage at home, a deep tissue massage at home for muscle recovery, or a romantic couples massage at home, our certified therapists bring a full five-star spa setup directly to your home, villa, hotel room, or office — a true outcall and in-home massage service, anywhere in Dubai, 24 hours a day.",
  seoParagraph2:
    'Our most requested home massage services in Dubai include Thai massage, deep tissue massage, relaxation massage, full body massage, couple massage, four hands massage, Swedish massage, aromatherapy massage, sports massage, foot massage, and hot oil massage — with male or female massage therapists available and your gender preference always respected. Every session is delivered as a true in-home massage service with hotel-grade equipment, warm oils, and hospital-grade linens.',
  seoParagraph3:
    'Searching for home massage near me, an outcall therapist near me, in-room hotel massage, or same-day spa at home in Dubai? Book online or message us on WhatsApp — our 24/7 concierge confirms every appointment within minutes, with 20% off your first booking. We also welcome corporate wellness and office massage bookings for teams.',
  seoParagraph4:
    'We proudly serve Dubai Marina, Downtown Dubai, JBR, Business Bay, Palm Jumeirah, Jumeirah, JLT, Al Barsha, JVC, Silicon Oasis, Karama, Deira, Satwa, and Damac Hills 2 with a 20–35 minute arrival window. Every therapist is background-verified, fully insured, and trained to DHA and MOHAP wellness standards, so your home massage or outcall massage in Dubai is always safe, hygienic, and professional.',
};

export default function Home() {
  const [content, setContent] = useState(DEFAULT_CONTENT);
  const [services, setServices] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [areas, setAreas] = useState([]);
  const [therapists, setTherapists] = useState([]);
  const [packages, setPackages] = useState([]);
  const [locations, setLocations] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [caseStudies, setCaseStudies] = useState([]);
  const { openBooking } = useBooking();
  const links = useLinks();

  useEffect(() => {
    api.getServices().then(setServices).catch(() => {});
    api.getReviews().then((r) => setReviews(r.slice(0, 3))).catch(() => {});
    api.getAreas().then(setAreas).catch(() => {});
    api.getTherapists().then(setTherapists).catch(() => {});
    api.getPackages().then(setPackages).catch(() => {});
    api.getLocations().then(setLocations).catch(() => {});
    api.getFaqs().then((f) => setFaqs(f.slice(0, 8))).catch(() => {});
    api.getCaseStudies().then((c) => setCaseStudies(c.slice(0, 3))).catch(() => {});
    api.getContent('home').then((c) => setContent((d) => ({ ...d, ...c }))).catch(() => {});
  }, []);

  const bannerService = services.find((s) => s.title === 'Full Body Massage');
  const tileServices = services.filter((s) => FEATURED_TILE_TITLES.includes(s.title));

  const schema = [
    businessSchema(links),
    ...(services.length ? [serviceListSchema(services)] : []),
    ...(faqs.length ? [faqSchema(faqs.map((f) => ({ q: f.question, a: f.answer })))] : []),
  ];

  return (
    <div>
      <Seo
        title="AJ Home Spa Services — Massage at Your Home, Spa at Your Doorstep, Dubai"
        description="AJ Home Spa Services brings five-star massage at your home and spa at your doorstep, anywhere in Dubai — 24/7, DHA-trained, fully insured therapists, male or female on request, 20–35 minute arrival."
        path="/"
        schema={schema}
      />
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-gradient-to-b from-sand/60 to-linen">
        <div className="motif-bloom top-0 right-0 w-[460px] h-[460px] opacity-60" />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 sm:pt-20 pb-28 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="ornament justify-start mb-6">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassDark">{content.heroEyebrow}</span>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[60px] leading-[1.08] text-abyss mb-6">
                {content.heroHeadline}
              </h1>
              <p className="text-stone text-lg leading-relaxed max-w-xl mb-8">
                {content.heroSubtext}
              </p>
              <div className="flex flex-wrap gap-4 mb-10">
                <button onClick={() => openBooking({})} className="brass-btn px-7 py-4 rounded-full font-semibold text-sm">
                  {content.heroPrimaryCtaLabel}
                </button>
                <Link to="/services" className="px-7 py-4 rounded-full font-semibold text-sm hairline-strong text-ink hover:bg-sand/60">
                  {content.heroSecondaryCtaLabel}
                </Link>
              </div>
              <div className="flex items-center gap-5 text-sm text-stone">
                <span className="flex items-center gap-2"><Icon name="star" solid className="w-4 h-4 text-brass" /> 4.9 rated</span>
                <span className="w-1 h-1 rounded-full bg-stone/40" />
                <span>{services.length || 12} signature treatments</span>
                <span className="w-1 h-1 rounded-full bg-stone/40" />
                <span>{areas.length || 12}+ Dubai areas</span>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center relative w-full h-80 sm:h-[420px] lg:h-[480px] mt-4 lg:mt-0">
              {bannerService && (
                <div className="absolute inset-0 sm:inset-x-6 rounded-3xl overflow-hidden hairline-strong shadow-2xl z-10">
                  <img src={bannerService.imageUrl} alt="Full body massage at home in Dubai" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-abyss/50 to-transparent" />
                </div>
              )}
              <div className="absolute top-2 right-2 sm:top-0 sm:right-0 w-32 sm:w-52 lg:w-60 bg-white rounded-xl sm:rounded-2xl p-2.5 sm:p-5 hairline-strong shadow-xl -rotate-2 z-20">
                <div className="flex items-center gap-1.5 sm:gap-2 mb-1 sm:mb-2">
                  <GoogleGMark className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="text-[10px] sm:text-xs font-semibold text-stone">Google Rating</span>
                </div>
                <p className="font-serif text-lg sm:text-3xl text-abyss mb-0.5 sm:mb-1">4.9 / 5</p>
                <div className="hidden sm:flex gap-0.5 text-brass">
                  {Array.from({ length: 5 }).map((_, i) => <Icon key={i} name="star" solid className="w-3.5 h-3.5" />)}
                </div>
              </div>

              <div className="absolute bottom-14 left-2 sm:bottom-6 sm:left-0 w-40 sm:w-64 bg-abyss text-ivory rounded-xl sm:rounded-2xl p-3 sm:p-6 hairline-strong shadow-2xl rotate-1 grain overflow-hidden z-20">
                <div className="relative z-10">
                  <span className="wa-ring relative inline-block w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-whatsapp mb-1.5 sm:mb-3" />
                  <p className="text-[9px] sm:text-xs uppercase tracking-wide text-brassLight/80 mb-0.5 sm:mb-1">Live Dispatch</p>
                  <p className="font-serif text-base sm:text-2xl mb-0.5 sm:mb-1">~22 Minutes</p>
                  <p className="hidden sm:block text-ivory/60 text-xs leading-relaxed">Average therapist arrival across Dubai Marina & Downtown</p>
                </div>
              </div>

              <div className="absolute bottom-2 right-2 sm:bottom-0 sm:right-6 brass-btn rounded-xl sm:rounded-2xl px-3 py-2 sm:px-6 sm:py-4 shadow-xl rotate-2 text-[10px] sm:text-sm font-semibold z-20">
                {services.length || 12} Treatments · {areas.length || 12}+ Dubai Areas
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MARQUEE ================= */}
      <div className="hairline border-x-0 bg-sand/40 py-4 overflow-hidden relative">
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="flex items-center gap-10 px-5 text-sm font-medium text-stone uppercase tracking-wide whitespace-nowrap">
              {item} <Icon name="sparkle" className="w-3.5 h-3.5 text-brass" />
            </span>
          ))}
        </div>
      </div>

      {/* ================= TRUST STRIP ================= */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-10 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-white rounded-3xl shadow-xl hairline p-6">
          {TRUST.map((t) => (
            <div key={t.title} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-sand flex items-center justify-center text-brassDark shrink-0">
                <Icon name={t.icon} className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-ink leading-tight">{t.title}</p>
                <p className="text-xs text-stone">{t.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= SEO / KEYWORD-RICH SERVICES OVERVIEW ================= */}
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
          <p>{content.seoParagraph4}</p>
        </div>

        <div className="mt-14">
          <h3 className="text-center font-serif text-xl text-abyss mb-6">Who Books With Us</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {AUDIENCES.map((a) => (
              <div key={a.title} className="hairline rounded-2xl p-5 bg-white shadow-sm text-center">
                <div className="w-11 h-11 rounded-full bg-sand flex items-center justify-center text-brassDark mx-auto mb-3">
                  <Icon name={a.icon} className="w-5 h-5" />
                </div>
                <p className="text-sm font-semibold text-ink mb-1">{a.title}</p>
                <p className="text-xs text-stone leading-relaxed">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PRIVATE SANCTUARY INTRO ================= */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-24 relative overflow-hidden">
        <span className="ghost-numeral text-[220px] sm:text-[280px] -top-10 -left-6 select-none">01</span>
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14">
          <div className="lg:col-span-5">
            <div className="ornament justify-start mb-4">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassDark">{content.sanctuaryEyebrow}</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-abyss leading-tight">
              {content.sanctuaryHeadline}
            </h2>
          </div>
          <div className="lg:col-span-7 corner-frame bg-white rounded-3xl p-8 hairline-strong shadow-sm flex items-center">
            <p className="pull-quote font-serif text-xl italic text-ink leading-relaxed">
              {content.sanctuaryQuote}
            </p>
          </div>
        </div>
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map((p) => (
            <div key={p.title} className="hairline rounded-2xl p-6 bg-white shadow-sm">
              <div className="w-11 h-11 rounded-full bg-sand flex items-center justify-center text-brassDark mb-4">
                <Icon name={p.icon} className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg text-ink mb-2">{p.title}</h3>
              <p className="text-sm text-stone leading-relaxed">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= SIGNATURE RITUALS ================= */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20">
        <div className="text-center mb-12">
          <div className="ornament mb-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassDark">Signature Rituals</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-abyss">Treatments Crafted for Deep Restoration</h2>
        </div>

        {bannerService && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 overflow-hidden rounded-3xl hairline shadow-[0_24px_60px_-15px_rgba(10,22,19,0.1)] mb-6">
            <div className="lg:col-span-5 relative h-56 lg:h-auto overflow-hidden">
              <img src={bannerService.imageUrl} alt={bannerService.title} className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-abyss/85 via-abyss/20 to-transparent" />
              <span className="absolute top-4 left-4 z-10 text-[11px] uppercase tracking-wide font-semibold text-brassLight bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full hairline">
                Most Requested Ritual
              </span>
              <div className="absolute bottom-4 right-4 z-10 w-14 h-14 rounded-full bg-white/15 border border-brass/40 backdrop-blur-sm flex items-center justify-center text-brassLight">
                <Icon name={bannerService.icon} className="w-6 h-6" />
              </div>
            </div>
            <div className="lg:col-span-7 bg-white p-8 sm:p-10 flex flex-col justify-center">
              <span className="text-xs font-semibold uppercase tracking-wide text-brassDark mb-2">{bannerService.categoryLabel}</span>
              <h3 className="font-serif text-2xl sm:text-3xl text-ink mb-3">{bannerService.title}</h3>
              <p className="text-stone leading-relaxed mb-5">{bannerService.fullDesc}</p>
              <div className="flex items-center justify-between flex-wrap gap-4">
                <span className="font-serif text-2xl text-abyss flex items-center gap-2">
                  <Icon name="sparkle" className="w-5 h-5 text-brassDark" /> 20% Off
                </span>
                <button onClick={() => openBooking({ service: bannerService.title })} className="brass-btn px-6 py-3 rounded-full font-semibold text-sm">
                  Reserve This Ritual
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {tileServices.map((s) => (
            <Link
              key={s.id}
              to={`/services/${s.slug}`}
              className="group text-left bg-white rounded-2xl p-5 hairline hover:border-brass shadow-sm transition flex items-center gap-4"
            >
              <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0">
                <img src={s.imageUrl} alt={s.title} className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-abyss/30 flex items-center justify-center text-brassLight">
                  <Icon name={s.icon} className="w-5 h-5" />
                </div>
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-ink leading-tight">{s.title}</p>
                <p className="text-xs text-brassDark">20% Off</p>
              </div>
              <Icon name="arrowRight" className="w-4 h-4 text-stone group-hover:text-brassDark transition-colors" />
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/services" className="text-sm font-semibold text-abyss hairline-strong px-6 py-3 rounded-full inline-flex items-center gap-2 hover:bg-sand/60">
            View All 12 Treatments <Icon name="arrowRight" className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ================= AREAS WE COVER ================= */}
      {locations.length > 0 && (
        <section className="bg-sand/40 py-20">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="text-center mb-12">
              <div className="ornament mb-4">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassDark">Dubai-Wide Coverage</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl text-abyss">Areas We Cover Across Dubai</h2>
              <p className="text-stone text-sm max-w-xl mx-auto mt-4">
                Each area has its own page — local landmarks, building access notes, and the treatments booked
                most often there.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {locations.map((loc) => (
                <Link
                  key={loc.id}
                  to={`/areas/${loc.slug}`}
                  className="group bg-white rounded-2xl p-4 hairline hover:border-brass shadow-sm transition text-center"
                >
                  <Icon name="mapPin" className="w-5 h-5 text-brassDark mx-auto mb-2" />
                  <p className="text-sm font-semibold text-ink leading-tight">{loc.areaName}</p>
                  <p className="text-xs text-stone mt-1">{loc.etaText}</p>
                </Link>
              ))}
            </div>
            <div className="text-center mt-10">
              <Link to="/areas" className="text-sm font-semibold text-abyss hairline-strong px-6 py-3 rounded-full inline-flex items-center gap-2 hover:bg-white">
                View All Area Pages <Icon name="arrowRight" className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ================= RATE LIST ================= */}
      {packages.length > 0 && (
        <section className="bg-abyss text-ivory py-20">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="text-center mb-12">
              <div className="ornament mb-4">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassLight">Transparent Pricing</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl">Our Full Rate List</h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12">
              <div className="divide-y divide-ivory/10">
                {packages.slice(0, 4).map((p) => (
                  <RateListRow key={p.id} pkg={p} />
                ))}
              </div>
              <div className="divide-y divide-ivory/10">
                {packages.slice(4, 8).map((p) => (
                  <RateListRow key={p.id} pkg={p} />
                ))}
              </div>
            </div>
            <div className="text-center mt-10">
              <Link to="/rate-list" className="text-sm font-semibold text-brassLight hairline-strong px-6 py-3 rounded-full inline-flex items-center gap-2 hover:bg-white/5">
                View Full Rate List ({packages.length} Treatments) <Icon name="arrowRight" className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ================= PRICING OVERVIEW ================= */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 py-20">
        <div className="text-center mb-10">
          <div className="ornament mb-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassDark">Pricing, Explained</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-abyss">How Much Does a Home Massage Cost in Dubai?</h2>
        </div>
        <div className="space-y-5 text-stone leading-relaxed text-[15px] sm:text-base">
          <p>
            Home massage prices in Dubai with AJ Home Spa Services start from AED 155 for a 30-minute foot massage and run
            from roughly AED 195 to AED 215 for a 30-minute session on most full-body treatments — Swedish, relaxation,
            full body, aromatherapy, hot oil, Thai, deep tissue, and sports massage — scaling up to AED 574 for a full
            120-minute session. Two-person treatments such as couple massage and four hands massage start from AED 365
            for 30 minutes and reach AED 955 for 120 minutes, since two therapists and two full setups are included in
            that single rate.
          </p>
          <p>
            Every price already includes the therapist's travel to your home, villa, hotel, or office anywhere in Dubai,
            the full hotel-grade bed and linen setup, warmed oils, and your choice of a male or female therapist — there
            is no separate call-out fee, no area surcharge for Palm Jumeirah or Damac Hills 2 versus Karama or Deira, and
            no tip expected on top of the quoted rate. Payment is settled after your session is complete, never before,
            so you know exactly what a home massage near you will cost before your therapist ever arrives.
          </p>
          <p>
            First-time clients receive 20% off their very first booking across any treatment on our menu, and we welcome
            recurring weekly or biweekly bookings for clients building a regular wellness routine. See our full{' '}
            <Link to="/rate-list" className="underline hover:text-brassDark font-medium">rate list</Link> for every
            duration and treatment, or message our 24/7 WhatsApp concierge for an exact, no-obligation quote for your
            specific area and preferred time before you book.
          </p>
        </div>
      </section>

      {/* ================= SAFETY & LEGALITY ================= */}
      <section className="bg-sand/40 py-20">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-10">
            <div className="ornament mb-4">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassDark">Licensed & Insured</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-abyss">Is Home Massage Legal and Safe in Dubai?</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-5 text-stone leading-relaxed text-[15px] sm:text-base">
              <p>
                Yes — home massage in Dubai is legal and widely practiced when delivered by a properly licensed operator.
                AJ Home Spa Services therapists are trained to Dubai Health Authority (DHA) and Ministry of Health and
                Prevention (MOHAP) wellness standards, background-verified before joining our roster, and fully insured
                for every single appointment, whether delivered at a private home, villa, hotel suite, or serviced
                apartment anywhere in Dubai.
              </p>
              <p>
                Each therapist carries verified identification you can check on arrival, brings freshly sanitized
                equipment and hospital-grade linens to every appointment, and never reuses oils, towels, or tools between
                clients. We also respect every client's therapist-gender preference at no extra cost, offer a joint
                consultation before any session begins, and welcome feedback after every visit to keep our standard
                consistent across all twelve treatments we offer.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 content-start">
              {[
                { icon: 'shield', title: 'DHA & MOHAP Trained', text: 'Every therapist meets Dubai\'s official wellness and safety standards.' },
                { icon: 'check', title: 'Background-Verified', text: 'Identity and certification checked before anyone joins our roster.' },
                { icon: 'star', title: 'Fully Insured', text: 'Every appointment, every treatment, every Dubai area we serve.' },
                { icon: 'heart', title: 'Gender Choice Respected', text: 'Request a male or female therapist at no additional charge.' },
              ].map((b) => (
                <div key={b.title} className="hairline rounded-2xl p-4 bg-white shadow-sm">
                  <div className="w-9 h-9 rounded-full bg-sand flex items-center justify-center text-brassDark mb-3">
                    <Icon name={b.icon} className="w-4 h-4" />
                  </div>
                  <p className="text-sm font-semibold text-ink mb-1">{b.title}</p>
                  <p className="text-xs text-stone leading-relaxed">{b.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= GENDER PREFERENCE ================= */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 py-20">
        <div className="text-center mb-10">
          <div className="ornament mb-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassDark">Your Comfort First</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-abyss">Choose Your Therapist: Any Gender Combination, Free of Charge</h2>
        </div>
        <div className="space-y-5 text-stone leading-relaxed text-[15px] sm:text-base mb-10">
          <p>
            Every booking with AJ Home Spa Services lets you choose exactly which therapist gender you're most
            comfortable with, and this choice never costs extra or limits which of our 12 treatments you can book.
            The most requested combination among our Dubai clients is a female therapist for a male client or a male
            therapist for a female client — a preference many residents and visitors have for comfort, modesty, or
            simply variety — and we match it as standard practice, not as a special request.
          </p>
          <p>
            Prefer a female massage therapist for a female client, or a male massage therapist for a male client?
            That is equally available on every visit, with the same certified, background-verified, DHA-trained
            specialist standard across our entire roster. Simply tell our WhatsApp concierge your preferred match when
            you message us — female to male, male to female, female to female, or male to male — and we confirm a
            therapist who fits that exact preference before your appointment is locked in.
          </p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Female Therapist for Male Client', pref: 'Female Therapist (for a male client)' },
            { label: 'Male Therapist for Female Client', pref: 'Male Therapist (for a female client)' },
            { label: 'Female Therapist for Female Client', pref: 'Female Therapist (for a female client)' },
            { label: 'Male Therapist for Male Client', pref: 'Male Therapist (for a male client)' },
          ].map((opt) => (
            <button
              key={opt.label}
              onClick={() => openBooking({ therapist: opt.pref })}
              className="hairline rounded-2xl p-5 bg-white shadow-sm hover:border-brass transition text-center flex flex-col items-center"
            >
              <div className="w-11 h-11 rounded-full bg-sand flex items-center justify-center text-brassDark mb-3">
                <Icon name="genderBoth" className="w-5 h-5" />
              </div>
              <p className="text-sm font-semibold text-ink leading-tight">{opt.label}</p>
              <span className="text-xs text-brassDark mt-2">Book This Match →</span>
            </button>
          ))}
        </div>
      </section>

      {/* ================= HOTEL & TOURIST ================= */}
      <section className="bg-sand/40 py-20">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-10">
            <div className="ornament mb-4">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassDark">For Guests & Visitors</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-abyss">In-Room Hotel Massage for Tourists & Guests Across Dubai</h2>
          </div>
          <div className="space-y-5 text-stone leading-relaxed text-[15px] sm:text-base">
            <p>
              If you're visiting Dubai for a holiday, a stopover, or a work trip, you don't need to leave your hotel
              room to unwind — AJ Home Spa Services delivers full in-room hotel massage to guests at every major
              hotel, resort, and serviced apartment across the city, from Downtown Dubai and Dubai Marina to JBR,
              Business Bay, Palm Jumeirah, and Deira. Our therapists coordinate quietly with hotel reception, bring
              the full portable setup in a single discreet bag, and are in and out of the lobby without disturbing
              your stay.
            </p>
            <p>
              Tourists book us most often for pure relaxation and satisfaction after a long-haul flight, a day of
              sightseeing in Dubai's heat, or simply to make a short trip feel like a proper holiday — a relaxation
              massage, Swedish massage, or aromatherapy massage at home are the three most requested by hotel guests.
              Jet lag, swollen feet from a long flight, and sore legs after a desert safari or a day at the beach all
              respond well to a warm-oil full body massage in the privacy of your own suite, with zero travel
              required on your part.
            </p>
            <p>
              We welcome both solo travelers and couples, respect every guest's therapist-gender preference, and can
              confirm a same-day in-room appointment within minutes on WhatsApp — most tourists message us the same
              afternoon they want to be treated, and we're able to accommodate that in the vast majority of cases
              across Dubai's main hotel districts.
            </p>
          </div>
        </div>
      </section>

      {/* ================= 24/7 INSTANT BOOKING ================= */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 py-20">
        <div className="text-center mb-10">
          <div className="ornament mb-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassDark">No Advance Notice Needed</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-abyss">Need a Massage Right Now? We're Available 24/7</h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-5 text-stone leading-relaxed text-[15px] sm:text-base">
            <p>
              A huge share of our bookings come in with little or no advance notice — a 2am arrival after a
              long-haul flight, a sudden backache at midnight, or simply someone deciding they want a massage right
              now rather than tomorrow. AJ Home Spa Services operates a genuine 24-hour, 7-day-a-week dispatch across
              Dubai, including public holidays, so "massage near me now" and "late night massage Dubai" are searches
              we're built to answer, not just advertise.
            </p>
            <p>
              Message our WhatsApp concierge any hour of the day or night with your area and preferred treatment, and
              we typically confirm a therapist and an arrival window within a few minutes — most same-day and
              last-minute requests across central Dubai are matched with a therapist arriving in 20 to 35 minutes.
              There's no form to fill out days in advance and no fixed appointment slots to wait for; just an instant
              WhatsApp message away from booking.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: 'clock', title: '24/7, Every Day', text: 'Weekends, holidays, and every hour in between.' },
              { icon: 'bolt', title: 'Instant Confirmation', text: 'Most WhatsApp requests confirmed within minutes.' },
              { icon: 'check', title: 'No Advance Booking', text: 'Message us now — same-day is the norm, not the exception.' },
              { icon: 'mapPin', title: '20–35 Min Arrival', text: 'Across every Dubai district we dispatch to.' },
            ].map((b) => (
              <div key={b.title} className="hairline rounded-2xl p-4 bg-white shadow-sm">
                <div className="w-9 h-9 rounded-full bg-sand flex items-center justify-center text-brassDark mb-3">
                  <Icon name={b.icon} className="w-4 h-4" />
                </div>
                <p className="text-sm font-semibold text-ink mb-1">{b.title}</p>
                <p className="text-xs text-stone leading-relaxed">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="text-center mt-10">
          <button onClick={() => openBooking({})} className="brass-btn px-7 py-4 rounded-full font-semibold text-sm">
            Book Instantly on WhatsApp
          </button>
        </div>
      </section>

      {/* ================= THERAPISTS ================= */}
      {therapists.length > 0 && (
        <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20">
          <div className="text-center mb-12">
            <div className="ornament mb-4">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassDark">Our Specialists</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-abyss">Meet the Therapists Behind Your Ritual</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {therapists.map((t) => (
              <div key={t.id} className="bg-white rounded-2xl hairline overflow-hidden shadow-sm flex flex-col">
                <div className="relative h-56 overflow-hidden">
                  <img src={t.imageUrl} alt={`${t.name || t.role} — ${t.role} at AJ Home Spa Services`} className="absolute inset-0 w-full h-full object-cover object-top" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-abyss/70 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 text-[11px] uppercase tracking-wide text-brassLight font-semibold z-10 bg-black/30 px-2.5 py-1 rounded-full backdrop-blur-sm">
                    {t.years} yrs experience
                  </span>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  {t.name && <h3 className="font-serif text-lg text-ink">{t.name}</h3>}
                  <p className={t.name ? 'text-xs uppercase tracking-wide text-brassDark font-semibold' : 'font-serif text-lg text-ink'}>{t.role}</p>
                  <p className="text-sm text-brassDark font-medium mb-2">{t.title}</p>
                  <p className="text-sm text-stone leading-relaxed mb-4 flex-1">{t.bio}</p>
                  <button
                    onClick={() => openBooking({ therapist: `${t.name} (${t.title})` })}
                    className="brass-btn w-full py-2.5 rounded-full font-semibold text-sm"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ================= HERITAGE / STATS BAND ================= */}
      <section className="relative overflow-hidden bg-abyss text-ivory py-24">
        <div className="motif-bloom bottom-0 left-0 w-[420px] h-[420px] opacity-30 -rotate-90" />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="ornament justify-start mb-4">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassLight">{content.heritageEyebrow}</span>
              </div>
              <p className="pull-quote font-serif text-2xl sm:text-3xl italic leading-relaxed mb-6">
                {content.heritageQuote}
              </p>
              <Link to="/about" className="text-sm font-semibold text-brassLight hairline-strong px-6 py-3 rounded-full inline-flex items-center gap-2 hover:bg-white/5">
                Read Our Full Story <Icon name="arrowRight" className="w-4 h-4" />
              </Link>
            </div>
            <div className="lg:col-span-6 grid grid-cols-2 gap-5">
              {[
                { value: '10+', label: 'Years of Experience' },
                { value: `${services.length || 12}`, label: 'Signature Treatments' },
                { value: `${areas.length || 12}+`, label: 'Dubai Districts Covered' },
                { value: '4.9', label: 'Average Google Rating' },
              ].map((s) => (
                <div key={s.label} className="hairline rounded-2xl p-6 bg-white/5 text-center">
                  <p className="font-serif text-3xl sm:text-4xl text-brassLight mb-1">{s.value}</p>
                  <p className="text-xs text-ivory/60 uppercase tracking-wide">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= HOME MASSAGE VS SPA ================= */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 py-20">
        <div className="text-center mb-12">
          <div className="ornament mb-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassDark">An Honest Comparison</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-abyss">Home Massage vs. a Spa Visit</h2>
        </div>
        <div className="rounded-3xl overflow-hidden hairline-strong shadow-sm">
          <div className="grid grid-cols-3 bg-abyss text-ivory text-xs sm:text-sm font-semibold uppercase tracking-wide">
            <div className="p-4"> </div>
            <div className="p-4 text-brassLight">At Home With Us</div>
            <div className="p-4 text-ivory/60">A Spa Visit</div>
          </div>
          {COMPARISON.map((row, i) => (
            <div key={row.topic} className={`grid grid-cols-3 text-xs sm:text-sm ${i % 2 === 0 ? 'bg-white' : 'bg-sand/30'}`}>
              <div className="p-4 font-semibold text-ink">{row.topic}</div>
              <div className="p-4 text-stone flex items-start gap-2">
                <Icon name="check" className="w-4 h-4 text-brassDark shrink-0 mt-0.5" /> {row.home}
              </div>
              <div className="p-4 text-stone/70">{row.spa}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= REVIEWS SHOWCASE ================= */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20">
        <div className="text-center mb-10">
          <div className="ornament mb-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassDark">Verified Reviews</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-abyss">Loved Across Dubai</h2>
        </div>
        <div className="flex items-center justify-center gap-3 mb-10">
          <GoogleGMark className="w-6 h-6" />
          <span className="font-serif text-2xl text-abyss">4.9</span>
          <div className="flex gap-0.5 text-brass">
            {Array.from({ length: 5 }).map((_, i) => <Icon key={i} name="star" solid className="w-4 h-4" />)}
          </div>
          <span className="text-sm text-stone">from 300+ verified reviews</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <ReviewCard key={r.id} review={r} />
          ))}
        </div>
      </section>

      {/* ================= CASE STUDIES TEASER ================= */}
      {caseStudies.length > 0 && (
        <section className="bg-sand/40 py-20">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="text-center mb-12">
              <div className="ornament mb-4">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassDark">Real Client Journeys</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl text-abyss">How Clients Across Dubai Use Home Massage</h2>
              <p className="text-stone text-sm max-w-xl mx-auto mt-4">
                Illustrative scenarios showing how different clients — from jet-lagged travelers to busy parents — fit
                a home massage into their routine.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {caseStudies.map((cs) => (
                <Link key={cs.slug} to={`/case-studies/${cs.slug}`} className="group hairline rounded-2xl overflow-hidden bg-white shadow-sm hover:border-brass transition-colors flex flex-col">
                  {cs.coverImageUrl && (
                    <div className="relative h-40 overflow-hidden">
                      <img src={cs.coverImageUrl} alt={cs.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    </div>
                  )}
                  <div className="p-5 flex flex-col flex-1">
                    <span className="text-xs font-semibold uppercase tracking-wide text-brassDark mb-1">{cs.areaName} · {cs.serviceName}</span>
                    <p className="font-serif text-lg text-ink mb-2">{cs.title}</p>
                    <p className="text-sm text-stone leading-relaxed flex-1">{cs.summary}</p>
                  </div>
                </Link>
              ))}
            </div>
            <div className="text-center mt-10">
              <Link to="/case-studies" className="text-sm font-semibold text-abyss hairline-strong px-6 py-3 rounded-full inline-flex items-center gap-2 hover:bg-white">
                View All Case Studies <Icon name="arrowRight" className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ================= FAQ ================= */}
      {faqs.length > 0 && (
        <section className="max-w-3xl mx-auto px-5 sm:px-8 py-20">
          <div className="text-center mb-10">
            <div className="ornament mb-4">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassDark">Common Questions</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-abyss">Frequently Asked Questions</h2>
          </div>
          <FaqAccordion faqs={faqs} />
          <div className="text-center mt-10">
            <Link to="/contact#faq" className="text-sm font-semibold text-abyss hairline-strong px-6 py-3 rounded-full inline-flex items-center gap-2 hover:bg-sand/60">
              View All FAQs <Icon name="arrowRight" className="w-4 h-4" />
            </Link>
          </div>
        </section>
      )}

      {/* ================= BOOKING PROCESS ================= */}
      <section className="bg-sand/50 py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-14">
            <div className="ornament mb-4">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassDark">How It Works</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-abyss">Four Steps to Total Relaxation</h2>
          </div>
          <div className="timeline-rail timeline-rail-h grid grid-cols-1 lg:grid-cols-4 gap-10 pl-10 lg:pl-0">
            {PROCESS.map((p) => (
              <div key={p.step} className="relative">
                <div className="w-10 h-10 rounded-full bg-abyss text-brassLight font-serif flex items-center justify-center mb-4 relative z-10 lg:mx-auto">
                  {p.step}
                </div>
                <h3 className="font-serif text-lg text-ink mb-2 lg:text-center">{p.title}</h3>
                <p className="text-sm text-stone leading-relaxed lg:text-center">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 py-24">
        <div className="pull-quote bg-sand/60 rounded-3xl p-10 sm:p-14 text-center hairline-strong relative overflow-hidden">
          <div className="motif-bloom top-0 right-0 w-56 h-56 opacity-20" />
          <p className="relative z-10 font-serif text-2xl sm:text-3xl text-abyss italic mb-6">
            {content.finalCtaQuote}
          </p>
          <button onClick={() => openBooking({})} className="relative z-10 brass-btn px-8 py-4 rounded-full font-semibold text-sm">
            {content.finalCtaButtonLabel}
          </button>
        </div>
      </section>
    </div>
  );
}
