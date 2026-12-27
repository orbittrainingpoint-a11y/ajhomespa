import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api.js';
import { Icon } from '../components/Icon.jsx';
import { Seo } from '../components/Seo.jsx';
import { breadcrumbSchema, locationListSchema } from '../lib/schema.js';

export default function LocationsHub() {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getLocations().then((rows) => {
      setLocations(rows);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const schema = [
    breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Areas We Cover', path: '/areas' }]),
    ...(locations.length ? [locationListSchema(locations)] : []),
  ];

  return (
    <div>
      <Seo
        title="Dubai Areas We Cover | Home Massage Near You | AJ Home Spa Services"
        description="AJ Home Spa Services delivers massage at home across Downtown Dubai, Dubai Marina, Palm Jumeirah, Al Barsha, JVC, Business Bay, JLT, Silicon Oasis, Karama, Deira, Satwa & Damac Hills 2."
        path="/areas"
        schema={schema}
      />
      <section className="relative overflow-hidden py-24 bg-abyss">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center relative z-10">
          <div className="ornament mb-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassLight">Dubai-Wide Coverage</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-ivory mb-5">Areas We Cover Across Dubai</h1>
          <p className="text-ivory/70 text-lg leading-relaxed max-w-2xl mx-auto">
            Every area we serve has its own page below — building access notes, the treatments booked most
            often there, and answers to the questions clients in that specific neighbourhood actually ask.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-20">
        {loading ? (
          <p className="text-sm text-stone text-center">Loading…</p>
        ) : locations.length ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {locations.map((loc) => (
              <Link
                key={loc.id}
                to={`/areas/${loc.slug}`}
                className="group hairline rounded-2xl p-6 bg-white shadow-sm hover:shadow-md hover:border-brass transition-all"
              >
                <div className="w-11 h-11 rounded-full bg-sand flex items-center justify-center text-brassDark mb-4">
                  <Icon name="mapPin" className="w-5 h-5" />
                </div>
                <h2 className="font-serif text-xl text-ink mb-1">{loc.areaName}</h2>
                <p className="text-xs uppercase tracking-wide text-brassDark font-semibold mb-3">{loc.etaText} Arrival</p>
                <p className="text-sm text-stone leading-relaxed mb-4">{loc.heroTagline}</p>
                <span className="text-sm font-semibold text-abyss flex items-center gap-1 group-hover:gap-2 transition-all">
                  View {loc.areaName} Page <Icon name="arrowRight" className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-sm text-stone text-center">Area pages are being added — check back soon.</p>
        )}

        <div className="mt-14 hairline-strong rounded-3xl p-8 text-center bg-sand/40">
          <h2 className="font-serif text-xl text-abyss mb-2">Don't see your area listed?</h2>
          <p className="text-sm text-stone mb-5 max-w-md mx-auto">
            Message our 24/7 concierge with your location — we often extend coverage on request.
          </p>
          <Link to="/contact" className="brass-btn px-7 py-3 rounded-full font-semibold text-sm inline-flex items-center gap-2">
            Ask Us <Icon name="arrowRight" className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
