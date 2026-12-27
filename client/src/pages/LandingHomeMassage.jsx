import { useEffect, useState } from 'react';
import { Icon, GoogleGMark } from '../components/Icon.jsx';
import { ReviewCard } from '../components/ReviewCard.jsx';
import { RateListRow } from '../components/RateListRow.jsx';
import { FaqAccordion } from '../components/FaqAccordion.jsx';
import { WhatsAppButton } from '../components/WhatsAppButton.jsx';
import { LinksProvider, useLinks } from '../components/LinksContext.jsx';
import { BookingProvider, useBooking } from '../components/BookingContext.jsx';
import { ScrollToTop } from '../components/ScrollToTop.jsx';
import { PageViewTracker } from '../components/PageViewTracker.jsx';
import { Seo } from '../components/Seo.jsx';
import { api } from '../lib/api.js';
import { trackEvent } from '../lib/analytics.js';
import { businessSchema, faqSchema } from '../lib/schema.js';

const AREA_NAMES = [
  'Dubai Marina', 'Downtown Dubai', 'JBR', 'Business Bay', 'Palm Jumeirah', 'Jumeirah',
  'JLT', 'Al Barsha', 'JVC', 'Silicon Oasis', 'Karama', 'Deira', 'Satwa', 'Damac Hills 2',
];

const TRUST = [
  { icon: 'clock', title: '20–35 Min Arrival', text: 'Dispatched from hubs across Dubai' },
  { icon: 'shield', title: 'DHA & MOHAP Trained', text: 'Licensed, insured, background-checked' },
  { icon: 'star', title: '4.9 Google Rating', text: 'From 300+ verified reviews' },
  { icon: 'genderBoth', title: 'Any Gender Match', text: 'Female, male, or any combination' },
];

const WHY_BOOK = [
  'Transparent AED pricing with no hidden call-out, area, or hotel surcharge',
  'Choose any therapist-gender combination, free, on every one of our 12 treatments',
  'True 24/7 dispatch — same-day and late-night bookings confirmed in minutes',
  'In-room service at homes, villas, offices, and every major Dubai hotel',
  'DHA & MOHAP-trained, background-verified, fully insured on every appointment',
  'Pay after your session — nothing charged before your therapist arrives',
];

const GENDER_OPTIONS = [
  { label: 'Female Therapist for a Male Client', pref: 'Female Therapist (for a male client)' },
  { label: 'Male Therapist for a Female Client', pref: 'Male Therapist (for a female client)' },
  { label: 'Female Therapist for a Female Client', pref: 'Female Therapist (for a female client)' },
  { label: 'Male Therapist for a Male Client', pref: 'Male Therapist (for a male client)' },
];

const PROCESS = [
  { step: '01', title: 'Message Us on WhatsApp', text: 'Tell us your area, treatment, duration, and therapist-gender preference.' },
  { step: '02', title: 'Instant Confirmation', text: 'Our concierge confirms price and arrival window within minutes, any hour.' },
  { step: '03', title: 'Therapist Arrives & You Relax', text: 'A fully equipped specialist reaches your door in 20–35 minutes.' },
];

const FAQS = [
  {
    id: 1,
    question: 'Can I request a female therapist for a male client, or a male therapist for a female client in Dubai?',
    answer:
      "Yes, and it's actually the single most common request we receive. Many clients across Dubai prefer a therapist of the opposite gender for comfort, modesty, or simply variety, and we treat this as a standard option on every one of our 12 treatments, not a special request. Tell our WhatsApp concierge your exact preference — female therapist for a male client, or male therapist for a female client — when you book, and we confirm a matching, DHA-trained specialist before your appointment is locked in, at no extra charge.",
  },
  {
    id: 2,
    question: 'Do you also offer a female therapist for a female client, or a male therapist for a male client?',
    answer:
      'Yes. Alongside opposite-gender pairings, we equally support same-gender bookings — a female therapist for a female client or a male therapist for a male client — for clients who simply prefer that arrangement. Every therapist on our roster, regardless of which pairing you choose, holds the same DHA and MOHAP training, background verification, and insurance coverage, so the quality of the treatment itself never changes based on which gender combination you select. Just mention your preference on WhatsApp and our concierge matches you with an available specialist for your chosen time and area.',
  },
  {
    id: 3,
    question: 'Do you provide in-room massage for tourists and hotel guests staying in Dubai?',
    answer:
      "Yes, in-room hotel massage is one of our most popular services among tourists and business travelers. Our therapists coordinate discreetly with hotel reception or your room directly at properties across Downtown Dubai, Dubai Marina, JBR, Business Bay, Palm Jumeirah, and Deira, bringing a full portable setup — bed, linens, and warmed oils — in a single bag, so there's no disruption to your stay or need to leave your room. Relaxation, Swedish, and aromatherapy massages are the most requested treatments among hotel guests looking to unwind after a flight or a day of sightseeing.",
  },
  {
    id: 4,
    question: 'Can I book a massage after midnight or very early in the morning without advance notice?',
    answer:
      "Yes. AJ Home Spa Services runs a genuine 24-hour, 7-day dispatch across Dubai, including weekends and public holidays, so a 2am arrival after a long-haul flight is just as normal for us as a mid-afternoon booking. There's no cut-off time and no requirement to book a day in advance — message our WhatsApp concierge with your area, preferred treatment, and the time you'd like your therapist to arrive, and we'll confirm availability immediately, usually within a few minutes, even in the middle of the night.",
  },
  {
    id: 5,
    question: 'How quickly can you confirm a booking if I need a massage right now, with no advance notice?',
    answer:
      "Most instant, same-day requests are confirmed within a few minutes of messaging our WhatsApp concierge, and your therapist typically arrives within 20 to 35 minutes across central Dubai areas such as Downtown, Marina, JBR, and Business Bay — slightly longer for outer districts like Damac Hills 2 or Silicon Oasis. There's no booking form to complete days ahead and no fixed appointment calendar to work around; simply tell us your location, treatment, and preferred therapist gender, and we dispatch the next available specialist to you.",
  },
  {
    id: 6,
    question: 'Is a female-only massage service available for solo women travelers or residents in Dubai?',
    answer:
      "Yes. Solo female clients across Dubai — residents and travelers alike — regularly book with us specifically because they can request a female therapist for complete comfort and privacy, with no extra charge and no limit on which treatment they choose. Every therapist, male or female, passes the same identity verification and background check before joining our roster, and our WhatsApp concierge sends you your assigned therapist's name and photo ahead of arrival, so you always know exactly who is coming to your door.",
  },
  {
    id: 7,
    question: 'What does a home massage in Dubai typically cost, and are hotel or tourist bookings priced differently?',
    answer:
      "Pricing is identical whether you're booking from a private home, villa, office, or a hotel room anywhere in Dubai — there's no tourist surcharge and no separate hotel call-out fee. Prices start from AED 155 for a 30-minute foot massage and range from roughly AED 195 to AED 574 for most full-body treatments depending on duration, with two-person treatments like couple and four-hands massage from AED 365 up to AED 955. Every price already includes travel, full equipment setup, and your choice of therapist gender.",
  },
  {
    id: 8,
    question: 'Which areas of Dubai do you cover for home and hotel massage bookings?',
    answer:
      'We dispatch therapists across all of Dubai\'s major residential and hotel districts, including Dubai Marina, Downtown Dubai, JBR, Business Bay, Palm Jumeirah, Jumeirah, JLT, Al Barsha, JVC, Silicon Oasis, Karama, Deira, Satwa, and Damac Hills 2, with an average arrival window of 20 to 35 minutes depending on distance from our nearest hub. If your address or hotel falls just outside this list, message our concierge anyway — we frequently extend coverage on request with an adjusted estimated arrival time.',
  },
  {
    id: 9,
    question: 'Is home massage legal, safe, and properly licensed in Dubai?',
    answer:
      'Yes. AJ Home Spa Services therapists are trained to Dubai Health Authority (DHA) and Ministry of Health and Prevention (MOHAP) wellness standards, background-verified before joining our roster, and fully insured on every single appointment. Each therapist carries verified identification, brings freshly sanitized equipment and hospital-grade linens to every visit, and never reuses oils or towels between clients. We also respect every client\'s therapist-gender preference at no additional cost and welcome feedback after every session to keep our standard consistent.',
  },
  {
    id: 10,
    question: "What's the fastest way to book a massage right now instead of filling out a form?",
    answer:
      "WhatsApp is by far the fastest route — message our 24/7 concierge directly with your area, preferred treatment, duration, and therapist-gender preference, and you'll typically get a confirmed therapist and arrival window within a few minutes, any hour of the day or night. You can also tap the quick booking buttons on this page, which pre-fill a WhatsApp message with your chosen details so all you need to do is hit send to lock in your appointment.",
  },
];

function LandingContent() {
  const [reviews, setReviews] = useState([]);
  const [packages, setPackages] = useState([]);
  const { openBooking } = useBooking();
  const links = useLinks();

  useEffect(() => {
    api.getReviews().then((r) => setReviews(r.slice(0, 3))).catch(() => {});
    api.getPackages().then((p) => setPackages(p.slice(0, 8))).catch(() => {});
  }, []);

  const schema = [
    businessSchema(links),
    faqSchema(FAQS.map((f) => ({ q: f.question, a: f.answer }))),
  ];

  const telHref = `tel:${(links.phone || '').replace(/\s/g, '')}`;
  const waHref = `https://wa.me/${links.whatsapp}`;

  return (
    <div className="min-h-screen bg-linen text-ink">
      <Seo
        title="Book Home & Hotel Massage in Dubai 24/7 — Male or Female Therapist | AJ Home Spa Services"
        description="Book a DHA-licensed massage therapist to your home or hotel in Dubai, 24/7. Choose female-to-male, male-to-female, or same-gender therapist matching, free of charge. 20–35 min arrival, transparent AED pricing, instant WhatsApp booking."
        path="/book-home-massage-dubai"
        schema={schema}
      />
      <ScrollToTop />
      <PageViewTracker />

      {/* ================= MINIMAL TOP BAR ================= */}
      <div className="sticky top-0 z-40 bg-linen/95 backdrop-blur-sm hairline border-b border-sand">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-3 flex items-center justify-between gap-4">
          <img src="/logo.png" alt="AJ Home Spa Services" className="h-9 sm:h-10 w-auto rounded-lg" />
          <div className="flex items-center gap-2">
            <a
              href={telHref}
              onClick={() => trackEvent('phone_click', { source: 'landing_topbar' })}
              className="hairline-strong px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-ink hover:bg-sand/60 flex items-center gap-1.5"
            >
              <Icon name="phone" className="w-4 h-4" /> <span className="hidden sm:inline">Call Now</span>
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { source: 'landing_topbar' })}
              className="bg-whatsapp text-white px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold flex items-center gap-1.5"
            >
              <Icon name="whatsapp" className="w-4 h-4" /> WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-gradient-to-b from-sand/60 to-linen">
        <div className="motif-bloom top-0 right-0 w-[460px] h-[460px] opacity-60" />
        <div className="max-w-4xl mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-16 relative z-10 text-center">
          <div className="ornament justify-center mb-6">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassDark">24/7 Home &amp; Hotel Massage, Dubai-Wide</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] leading-[1.1] text-abyss mb-6">
            Book a DHA-Licensed Massage Therapist to Your Home or Hotel in Dubai — 20–35 Minute Arrival
          </h1>
          <p className="text-stone text-lg leading-relaxed max-w-2xl mx-auto mb-8">
            Choose your preferred therapist gender — female-to-male, male-to-female, or same-gender — at no extra
            cost. Available 24 hours a day, every day, for homes, villas, offices, and hotel rooms across Dubai, with
            transparent AED pricing and instant WhatsApp confirmation.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
            <button onClick={() => openBooking({})} className="brass-btn px-7 py-4 rounded-full font-semibold text-sm">
              Book Now on WhatsApp
            </button>
            <a
              href={telHref}
              onClick={() => trackEvent('phone_click', { source: 'landing_hero' })}
              className="px-7 py-4 rounded-full font-semibold text-sm hairline-strong text-ink hover:bg-sand/60 flex items-center gap-2"
            >
              <Icon name="phone" className="w-4 h-4" /> Call Now
            </a>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-5 text-sm text-stone">
            <span className="flex items-center gap-2"><Icon name="star" solid className="w-4 h-4 text-brass" /> 4.9 rated, 300+ reviews</span>
            <span className="w-1 h-1 rounded-full bg-stone/40" />
            <span>Male &amp; female therapists</span>
            <span className="w-1 h-1 rounded-full bg-stone/40" />
            <span>14 Dubai areas covered</span>
          </div>
        </div>
      </section>

      {/* ================= TRUST STRIP ================= */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 py-10 relative z-10">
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

      {/* ================= WHY BOOK ================= */}
      <section className="max-w-4xl mx-auto px-5 sm:px-8 py-10">
        <h2 className="text-center font-serif text-2xl sm:text-3xl text-abyss mb-8">Why Book Your Massage With Us</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {WHY_BOOK.map((text) => (
            <div key={text} className="flex items-start gap-3 bg-white rounded-2xl p-4 hairline shadow-sm">
              <Icon name="check" className="w-4 h-4 text-brassDark shrink-0 mt-1" />
              <p className="text-sm text-stone leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= GENDER PREFERENCE ================= */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 py-16">
        <div className="text-center mb-10">
          <div className="ornament mb-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassDark">Your Comfort First</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-abyss">Pick Your Therapist: Any Gender Combination, Free</h2>
        </div>
        <div className="space-y-5 text-stone leading-relaxed text-[15px] sm:text-base mb-10">
          <p>
            The combination we're asked for most often by clients across Dubai is a female therapist treating a male
            client, or a male therapist treating a female client — a preference many people have for comfort,
            modesty, or simply variety. We treat it as a standard, built-in choice on every one of our 12 treatments,
            not a special request that costs extra or limits which massage you can book.
          </p>
          <p>
            If you'd rather keep it to the same gender — a female therapist for a female client, or a male therapist
            for a male client — that's equally available, with the exact same DHA-trained, background-verified
            standard across the whole roster. Just tap one of the four combinations below, or tell our WhatsApp
            concierge directly, and we'll match you with an available specialist before your appointment is confirmed.
          </p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {GENDER_OPTIONS.map((opt) => (
            <button
              key={opt.label}
              onClick={() => {
                trackEvent('gender_preference_click', { preference: opt.pref });
                openBooking({ therapist: opt.pref });
              }}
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
      <section className="bg-sand/40 py-16">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-10">
            <div className="ornament mb-4">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassDark">For Guests &amp; Visitors</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-abyss">In-Room Hotel Massage for Tourists Across Dubai</h2>
          </div>
          <div className="space-y-5 text-stone leading-relaxed text-[15px] sm:text-base">
            <p>
              On holiday, on a stopover, or in Dubai for work — you don't need to leave your hotel room to unwind.
              Our therapists coordinate quietly with reception at properties across Downtown Dubai, Dubai Marina, JBR,
              Business Bay, Palm Jumeirah, and Deira, carrying the full setup in a single discreet bag so your stay is
              never disrupted.
            </p>
            <p>
              Tourists book us mainly for pure relaxation and satisfaction — after a long-haul flight, a day of
              sightseeing in Dubai's heat, or simply to make a short trip feel like a proper holiday. A relaxation,
              Swedish, or aromatherapy massage are the three most requested treatments among hotel guests, and work
              especially well on jet lag, swollen feet, and tired legs after a desert safari or a day at the beach.
            </p>
            <p>
              We welcome solo travelers and couples alike, respect every guest's therapist-gender preference, and can
              usually confirm a same-day in-room appointment within minutes on WhatsApp.
            </p>
          </div>
        </div>
      </section>

      {/* ================= 24/7 INSTANT BOOKING ================= */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 py-16">
        <div className="text-center mb-10">
          <div className="ornament mb-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassDark">No Advance Notice Needed</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-abyss">Need a Massage Right Now? We're Available 24/7</h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-5 text-stone leading-relaxed text-[15px] sm:text-base">
            <p>
              A huge share of our bookings arrive with little or no notice — a 2am landing after a long-haul flight, a
              sudden backache at midnight, or someone simply deciding they want a massage right now, not tomorrow. We
              run a genuine 24-hour, 7-day dispatch across Dubai, including public holidays, so searches like
              "massage near me now" and "late night massage Dubai" are something we're built to answer.
            </p>
            <p>
              Message our WhatsApp concierge any hour with your area and preferred treatment, and we typically
              confirm a therapist and arrival window within a few minutes — most same-day and last-minute requests
              across central Dubai are matched with a therapist arriving in 20 to 35 minutes.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: 'clock', title: '24/7, Every Day', text: 'Weekends, holidays, and every hour in between.' },
              { icon: 'bolt', title: 'Instant Confirmation', text: 'Most WhatsApp requests confirmed within minutes.' },
              { icon: 'check', title: 'No Advance Booking', text: 'Same-day is the norm, not the exception.' },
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

      {/* ================= PRICING SNAPSHOT ================= */}
      {packages.length > 0 && (
        <section className="bg-abyss text-ivory py-16">
          <div className="max-w-4xl mx-auto px-5 sm:px-8">
            <div className="text-center mb-10">
              <div className="ornament mb-4">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassLight">Transparent Pricing</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl">No Hidden Fees, No Tourist Surcharge</h2>
            </div>
            <div className="divide-y divide-ivory/10">
              {packages.map((p) => (
                <RateListRow key={p.id} pkg={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ================= HOW IT WORKS ================= */}
      <section className="bg-sand/50 py-16">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-12">
            <div className="ornament mb-4">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassDark">How It Works</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-abyss">Three Steps to Your Appointment</h2>
          </div>
          <div className="timeline-rail timeline-rail-h grid grid-cols-1 lg:grid-cols-3 gap-10 pl-10 lg:pl-0">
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

      {/* ================= AREAS WE COVER ================= */}
      <section className="max-w-4xl mx-auto px-5 sm:px-8 py-14 text-center">
        <h2 className="font-serif text-2xl sm:text-3xl text-abyss mb-6">Serving Every Major Dubai District</h2>
        <div className="flex flex-wrap justify-center gap-2">
          {AREA_NAMES.map((name) => (
            <span key={name} className="hairline rounded-full px-4 py-1.5 text-xs text-stone bg-white">{name}</span>
          ))}
        </div>
      </section>

      {/* ================= REVIEWS ================= */}
      {reviews.length > 0 && (
        <section className="max-w-5xl mx-auto px-5 sm:px-8 py-16">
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
      )}

      {/* ================= FAQ ================= */}
      <section className="max-w-3xl mx-auto px-5 sm:px-8 py-16">
        <div className="text-center mb-10">
          <div className="ornament mb-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassDark">Common Questions</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-abyss">Frequently Asked Questions</h2>
        </div>
        <FaqAccordion faqs={FAQS} />
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 py-16">
        <div className="pull-quote bg-sand/60 rounded-3xl p-10 sm:p-14 text-center hairline-strong relative overflow-hidden">
          <div className="motif-bloom top-0 right-0 w-56 h-56 opacity-20" />
          <p className="relative z-10 font-serif text-2xl sm:text-3xl text-abyss italic mb-6">
            Your therapist, your preferred gender, your home or hotel — any hour, any day.
          </p>
          <div className="relative z-10 flex flex-wrap items-center justify-center gap-4">
            <button onClick={() => openBooking({})} className="brass-btn px-8 py-4 rounded-full font-semibold text-sm">
              Book Now on WhatsApp
            </button>
            <a
              href={telHref}
              onClick={() => trackEvent('phone_click', { source: 'landing_final_cta' })}
              className="px-8 py-4 rounded-full font-semibold text-sm hairline-strong text-ink hover:bg-white flex items-center gap-2"
            >
              <Icon name="phone" className="w-4 h-4" /> Call Now
            </a>
          </div>
        </div>
      </section>

      {/* ================= MINIMAL FOOTER ================= */}
      <footer className="bg-abyss text-ivory py-10 text-center">
        <img src="/logo.png" alt="AJ Home Spa Services" className="h-14 w-auto mx-auto mb-4 rounded-lg bg-ivory/95 px-2 py-1" />
        <p className="text-sm text-ivory/70 mb-1">{links.phone} · {links.address}</p>
        <p className="text-xs text-ivory/40">© {new Date().getFullYear()} AJ Home Spa Services. All rights reserved.</p>
      </footer>

      <WhatsAppButton />
    </div>
  );
}

export default function LandingHomeMassage() {
  return (
    <LinksProvider>
      <BookingProvider>
        <LandingContent />
      </BookingProvider>
    </LinksProvider>
  );
}
