import { useEffect, useState } from 'react';
import { api } from '../lib/api.js';
import { Icon } from '../components/Icon.jsx';
import { Seo } from '../components/Seo.jsx';
import { RateListRow } from '../components/RateListRow.jsx';
import { useBooking } from '../components/BookingContext.jsx';
import { breadcrumbSchema } from '../lib/schema.js';

export default function RateList() {
  const [packages, setPackages] = useState([]);
  const { openBooking } = useBooking();

  useEffect(() => {
    api.getPackages().then(setPackages).catch(() => {});
  }, []);

  const half = Math.ceil(packages.length / 2);
  const columnOne = packages.slice(0, half);
  const columnTwo = packages.slice(half);

  const schema = breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Rate List', path: '/rate-list' },
  ]);

  return (
    <div>
      <Seo
        title="Full Rate List — Massage at Home Prices in Dubai | AJ Home Spa Services"
        description="See every AJ Home Spa Services treatment and price in one place — Swedish, deep tissue, Thai, couples, hot stone, and more, with 30, 60, 90 and 120 minute pricing in AED."
        path="/rate-list"
        schema={schema}
      />

      <section className="relative overflow-hidden py-20 sm:py-24 bg-abyss text-ivory">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <div className="ornament mb-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassLight">Transparent Pricing</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl mb-5">The Full Rate List</h1>
          <p className="text-ivory/70 text-lg leading-relaxed max-w-2xl mx-auto">
            Every treatment we offer, with every duration and price, in one place — no hidden travel fees, no surprises.
            Pick a treatment below and book straight to WhatsApp.
          </p>
        </div>
      </section>

      <section className="bg-abyss text-ivory pb-20 sm:pb-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          {packages.length === 0 ? (
            <p className="text-center text-ivory/60 py-10">Loading rate list…</p>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12">
              <div className="divide-y divide-ivory/10">
                {columnOne.map((p) => (
                  <RateListRow key={p.id} pkg={p} />
                ))}
              </div>
              <div className="divide-y divide-ivory/10">
                {columnTwo.map((p) => (
                  <RateListRow key={p.id} pkg={p} />
                ))}
              </div>
            </div>
          )}
          <p className="text-center text-xs text-ivory/40 mt-10">
            All prices in AED. Travel to your home, villa, hotel, or office anywhere in Dubai is always included.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-5 sm:px-8 py-20 text-center">
        <h2 className="font-serif text-2xl sm:text-3xl text-abyss mb-4">Not Sure Which Treatment to Pick?</h2>
        <p className="text-stone leading-relaxed mb-7 max-w-xl mx-auto">
          Message our 24/7 concierge on WhatsApp and we'll recommend the right treatment and duration for you — or just tell us your budget.
        </p>
        <button onClick={() => openBooking({})} className="brass-btn px-8 py-4 rounded-full font-semibold text-sm inline-flex items-center gap-2">
          <Icon name="whatsapp" className="w-4 h-4" /> Book Now
        </button>
      </section>
    </div>
  );
}
