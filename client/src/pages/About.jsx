import { useEffect, useState } from 'react';
import { api } from '../lib/api.js';
import { Icon } from '../components/Icon.jsx';
import { Seo } from '../components/Seo.jsx';
import { useLinks } from '../components/LinksContext.jsx';
import { breadcrumbSchema, businessSchema } from '../lib/schema.js';

const HERO_IMG = 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1600&q=80';
const STORY_IMG = 'https://images.unsplash.com/photo-1591343395082-e120087004b4?auto=format&fit=crop&w=1000&q=80';

const VALUES = [
  { icon: 'heart', title: 'Compassionate Care', text: 'Every session begins with a consultation tailored to your body and mood.' },
  { icon: 'shield', title: 'Verified Safety', text: 'Every therapist is background-checked and DHA-compliant.' },
  { icon: 'star', title: 'Five-Star Standard', text: 'Hotel-grade linens, premium oils, and meticulous presentation.' },
  { icon: 'clock', title: 'Always Available', text: '24 hours a day, 7 days a week, including holidays.' },
];

const TIMELINE = [
  { year: '2015', text: 'Founded as a boutique two-therapist outcall service in Dubai Marina.' },
  { year: '2018', text: 'Expanded fleet-wide across Downtown, JLT and Business Bay.' },
  { year: '2021', text: 'Introduced 24/7 dispatch and DHA-certified specialist roster.' },
  { year: '2026', text: 'Serving 12+ Dubai districts with a full digital concierge experience.' },
];

const SAFETY = [
  'Identity-verified, background-checked therapists',
  'DHA, MOHAP & Dubai Municipality compliant',
  'Hospital-grade sanitized linens on every visit',
  '20% off your first booking — no hidden surprises',
  'Female & male therapists available on request',
  '40-point home-service safety protocol',
];

const DEFAULT_CONTENT = {
  heroEyebrow: 'Our Story',
  heroHeadline: 'A Decade of Bringing the Spa Home',
  heroSubtext: "What began as a two-therapist outcall service has grown into Dubai's most trusted name in home spa luxury wellness — without ever losing the personal touch that started it all.",
  missionHeading: 'Our Mission',
  missionParagraph1: "We believe true relaxation shouldn't require a commute. AJ Home Spa Services exists to bring massage at your home and spa at your doorstep — equipment, ambiance, and expertise — directly to wherever you are.",
  missionParagraph2: 'Every therapist on our roster is handpicked for technical mastery and genuine care, so every visit feels like a dedicated sanctuary built just for you.',
  storyQuote: "Hospitality isn't a department here — it's the entire business.",
  storyQuoteAuthor: '— Founding Therapist, AJ Home Spa Services',
};

export default function About() {
  const links = useLinks();
  const [content, setContent] = useState(DEFAULT_CONTENT);
  const [therapists, setTherapists] = useState([]);
  const [images, setImages] = useState({ about_hero: HERO_IMG, about_story: STORY_IMG });

  useEffect(() => {
    api.getTherapists().then(setTherapists).catch(() => {});
    api.getContent('about').then((c) => setContent((d) => ({ ...d, ...c }))).catch(() => {});
    api.getImages().then((img) => setImages((d) => ({ ...d, ...img }))).catch(() => {});
  }, []);

  const schema = [
    breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }]),
    businessSchema(links),
  ];

  return (
    <div>
      <Seo
        title="About Us — Our Story & Therapists | AJ Home Spa Services"
        description="Meet the certified, background-checked therapists behind AJ Home Spa Services — Dubai's trusted home massage and spa-at-home team, DHA & MOHAP compliant, serving 12+ districts 24/7."
        path="/about"
        schema={schema}
      />
      <section className="relative overflow-hidden py-28">
        <img src={images.about_hero} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-abyss/80 via-abyss/70 to-abyss/90" />
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center relative z-10">
          <div className="ornament mb-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassLight">{content.heroEyebrow}</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-ivory mb-5">{content.heroHeadline}</h1>
          <p className="text-ivory/70 text-lg leading-relaxed max-w-2xl mx-auto">
            {content.heroSubtext}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-20">
          <div className="lg:col-span-6">
            <h2 className="font-serif text-3xl text-abyss mb-5">{content.missionHeading}</h2>
            <p className="text-stone leading-relaxed mb-4">
              {content.missionParagraph1}
            </p>
            <p className="text-stone leading-relaxed">
              {content.missionParagraph2}
            </p>
          </div>
          <div className="lg:col-span-6 corner-frame relative overflow-hidden rounded-3xl hairline-strong min-h-[280px] flex items-end">
            <img src={images.about_story} alt="An AJ Home Spa Services massage at your home session in progress" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-abyss/90 via-abyss/30 to-transparent" />
            <div className="relative z-10 p-8">
              <p className="pull-quote font-serif text-xl italic text-ivory leading-relaxed">
                {content.storyQuote}
              </p>
              <p className="text-sm text-ivory/60 mt-4">{content.storyQuoteAuthor}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {VALUES.map((v) => (
            <div key={v.title} className="hairline rounded-2xl p-6 bg-white shadow-sm">
              <div className="w-11 h-11 rounded-full bg-sand flex items-center justify-center text-brassDark mb-4">
                <Icon name={v.icon} className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg text-ink mb-2">{v.title}</h3>
              <p className="text-sm text-stone leading-relaxed">{v.text}</p>
            </div>
          ))}
        </div>

        <div className="mb-20">
          <h2 className="font-serif text-3xl text-abyss text-center mb-10">Our Journey</h2>
          <div className="timeline-rail grid grid-cols-1 lg:grid-cols-4 gap-8 pl-10 lg:pl-0">
            {TIMELINE.map((t) => (
              <div key={t.year} className="relative">
                <p className="font-serif text-2xl text-brassDark mb-2">{t.year}</p>
                <p className="text-sm text-stone leading-relaxed">{t.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div id="therapists" className="mb-4">
          <div className="text-center mb-10">
            <div className="ornament mb-4">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassDark">Our Specialists</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-abyss">Meet the Roster</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {therapists.map((t) => (
              <div key={t.id} className="bg-white rounded-2xl hairline p-6 text-center shadow-sm">
                {t.imageUrl ? (
                  <img
                    src={t.imageUrl}
                    alt={`${t.name || t.role} — ${t.role} at AJ Home Spa Services`}
                    className="w-24 h-24 rounded-full object-cover object-top mx-auto mb-4 ring-2 ring-brassLight/60"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-24 h-24 rounded-full bg-abyss text-brassLight font-serif text-lg flex items-center justify-center mx-auto mb-4">
                    {t.initials}
                  </div>
                )}
                {t.name && <h3 className="font-serif text-lg text-ink">{t.name}</h3>}
                <p className={t.name ? 'text-xs uppercase tracking-wide text-brassDark font-semibold mb-1' : 'font-serif text-lg text-ink'}>{t.role}</p>
                <p className="text-xs text-stone mb-2">{t.years} yrs · {t.langs}</p>
                <p className="text-sm text-brassDark font-medium mb-3">{t.title}</p>
                <p className="text-sm text-stone leading-relaxed">{t.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-abyss text-ivory py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-12">
            <div className="ornament mb-4">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassLight">Safety & Compliance</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl">Your Trust, Formalized</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SAFETY.map((s) => (
              <div key={s} className="flex items-start gap-3 hairline rounded-xl p-5 bg-white/5">
                <Icon name="check" className="w-5 h-5 text-brass shrink-0 mt-0.5" />
                <p className="text-sm text-ivory/80 leading-relaxed">{s}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
