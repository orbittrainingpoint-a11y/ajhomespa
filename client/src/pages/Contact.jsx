import { useEffect, useMemo, useState } from 'react';
import { api } from '../lib/api.js';
import { Icon } from '../components/Icon.jsx';
import { FaqAccordion } from '../components/FaqAccordion.jsx';
import { useLinks } from '../components/LinksContext.jsx';
import { trackEvent } from '../lib/analytics.js';
import { Seo } from '../components/Seo.jsx';
import { breadcrumbSchema, faqSchema } from '../lib/schema.js';

const HERO_IMG = 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1600&q=80';

const DEFAULT_CONTENT = {
  heroEyebrow: 'Get in Touch',
  heroHeadline: "Let's Plan Your Ritual",
  heroSubtext: 'Ready for spa at your doorstep? Message our 24/7 concierge on WhatsApp for instant confirmation, or send a request below.',
};

export default function Contact() {
  const links = useLinks();
  const [content, setContent] = useState(DEFAULT_CONTENT);
  const [areas, setAreas] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ fullName: '', phone: '', dubaiArea: '', serviceName: '', notes: '' });
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [images, setImages] = useState({ contact_hero: HERO_IMG });

  useEffect(() => {
    api.getAreas().then(setAreas).catch(() => {});
    api.getFaqs().then(setFaqs).catch(() => {});
    api.getContent('contact').then((c) => setContent((d) => ({ ...d, ...c }))).catch(() => {});
    api.getImages().then((img) => setImages((d) => ({ ...d, ...img }))).catch(() => {});
    if (window.location.hash === '#faq') document.getElementById('faq')?.scrollIntoView();
    if (window.location.hash === '#locations') document.getElementById('locations')?.scrollIntoView();
  }, []);

  const filteredFaqs = useMemo(() => {
    if (!search.trim()) return faqs;
    const q = search.toLowerCase();
    return faqs.filter((f) => f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q));
  }, [faqs, search]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.fullName || !form.phone || !form.dubaiArea || !form.serviceName) {
      setErrorMsg('Please complete all required fields.');
      return;
    }
    setStatus('submitting');
    try {
      await api.createContact(form);
      setStatus('success');
      setForm({ fullName: '', phone: '', dubaiArea: '', serviceName: '', notes: '' });
    } catch (err) {
      setStatus('error');
      setErrorMsg(err.message || 'Something went wrong. Please try again.');
    }
  }

  const schema = [
    breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }]),
    ...(faqs.length ? [faqSchema(faqs.map((f) => ({ q: f.question, a: f.answer })))] : []),
  ];

  return (
    <div>
      <Seo
        title="Contact Us — Book Home Massage in Dubai 24/7 | AJ Home Spa Services"
        description="Book a home massage or spa at your doorstep anywhere in Dubai. WhatsApp our 24/7 concierge, browse 14 service areas, and get 20% off your first booking."
        path="/contact"
        schema={schema}
      />
      <section className="relative overflow-hidden py-28">
        <img src={images.contact_hero} alt="" className="absolute inset-0 w-full h-full object-cover" />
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

      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-5">
            <div className="hairline rounded-2xl p-6 bg-white flex items-center gap-4 shadow-sm">
              <div className="w-11 h-11 rounded-full bg-sand flex items-center justify-center text-brassDark shrink-0"><Icon name="phone" className="w-5 h-5" /></div>
              <div>
                <p className="text-sm font-semibold text-ink">Call or WhatsApp</p>
                <a
                  href={`tel:${links.phone.replace(/\s/g, '')}`}
                  onClick={() => trackEvent('phone_click', { source: 'contact_page' })}
                  className="text-sm text-stone hover:text-brassDark"
                >
                  {links.phone}
                </a>
              </div>
            </div>
            <div className="hairline rounded-2xl p-6 bg-white flex items-center gap-4 shadow-sm">
              <div className="w-11 h-11 rounded-full bg-sand flex items-center justify-center text-brassDark shrink-0"><Icon name="mapPin" className="w-5 h-5" /></div>
              <div><p className="text-sm font-semibold text-ink">Dispatch Hub</p><p className="text-sm text-stone">{links.address}</p></div>
            </div>
            <div className="hairline rounded-2xl p-6 bg-white flex items-center gap-4 shadow-sm">
              <div className="w-11 h-11 rounded-full bg-sand flex items-center justify-center text-brassDark shrink-0"><Icon name="clock" className="w-5 h-5" /></div>
              <div><p className="text-sm font-semibold text-ink">Availability</p><p className="text-sm text-stone">24 hours, every day</p></div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {status === 'success' ? (
              <div className="hairline-strong rounded-2xl p-10 bg-white text-center">
                <div className="w-14 h-14 rounded-full bg-brass/15 border border-brass/40 flex items-center justify-center mx-auto mb-4 text-brassDark">
                  <Icon name="check" className="w-7 h-7" />
                </div>
                <h3 className="font-serif text-2xl text-ink mb-2">Request Received</h3>
                <p className="text-stone text-sm">Our concierge will reach out shortly to confirm the details.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="hairline rounded-2xl p-7 bg-white shadow-sm space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <input
                    placeholder="Full Name"
                    aria-label="Full Name"
                    className="border border-sand rounded-xl px-3 py-2.5 text-sm"
                    value={form.fullName}
                    onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))}
                  />
                  <input
                    placeholder="Phone Number"
                    aria-label="Phone Number"
                    className="border border-sand rounded-xl px-3 py-2.5 text-sm"
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                  />
                </div>
                <select
                  aria-label="Dubai area"
                  className="w-full border border-sand rounded-xl px-3 py-2.5 text-sm bg-white"
                  value={form.dubaiArea}
                  onChange={(e) => setForm((f) => ({ ...f, dubaiArea: e.target.value }))}
                >
                  <option value="">Select your Dubai area…</option>
                  {areas.map((a) => (
                    <option key={a.id} value={a.name}>{a.name}</option>
                  ))}
                </select>
                <input
                  placeholder="Treatment of Interest"
                  aria-label="Treatment of Interest"
                  className="w-full border border-sand rounded-xl px-3 py-2.5 text-sm"
                  value={form.serviceName}
                  onChange={(e) => setForm((f) => ({ ...f, serviceName: e.target.value }))}
                />
                <textarea
                  placeholder="Notes (optional)"
                  aria-label="Notes (optional)"
                  rows={3}
                  className="w-full border border-sand rounded-xl px-3 py-2.5 text-sm"
                  value={form.notes}
                  onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                />
                {errorMsg && <p className="text-sm text-oxblood">{errorMsg}</p>}
                <button type="submit" disabled={status === 'submitting'} className="brass-btn w-full py-3.5 rounded-full font-semibold text-sm disabled:opacity-60">
                  {status === 'submitting' ? 'Sending…' : 'Send Request'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <section id="locations" className="bg-sand/50 py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-10">
            <div className="ornament mb-4">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassDark">Dubai Coverage</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-abyss">We Reach You, Fast</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {areas.map((a) => (
              <div key={a.id} className="hairline rounded-xl p-4 bg-white flex items-center justify-between gap-2">
                <span className="text-sm font-medium text-ink">{a.name}</span>
                <span className="text-xs text-brassDark font-semibold whitespace-nowrap">{a.eta}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="max-w-4xl mx-auto px-5 sm:px-8 py-20">
        <div className="text-center mb-10">
          <div className="ornament mb-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassDark">Frequently Asked</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-abyss">Everything You Need to Know</h2>
        </div>
        <div className="relative mb-8">
          <Icon name="search" className="w-4 h-4 text-stone absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            placeholder="Search FAQs…"
            className="w-full border border-sand rounded-full pl-11 pr-4 py-3 text-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <FaqAccordion faqs={filteredFaqs} />
      </section>
    </div>
  );
}
