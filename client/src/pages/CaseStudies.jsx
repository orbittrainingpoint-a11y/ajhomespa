import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api.js';
import { Icon } from '../components/Icon.jsx';
import { Seo } from '../components/Seo.jsx';
import { breadcrumbSchema } from '../lib/schema.js';

export default function CaseStudies() {
  const [studies, setStudies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getCaseStudies().then((rows) => {
      setStudies(rows);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const schema = [breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Case Studies', path: '/case-studies' }])];

  return (
    <div>
      <Seo
        title="Client Case Studies | AJ Home Spa Services"
        description="How real bookings actually work — illustrative client journeys covering jet lag recovery, couples' first sessions, hotel guests, and more across AJ Home Spa Services."
        path="/case-studies"
        schema={schema}
      />
      <section className="relative overflow-hidden py-24 bg-abyss">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center relative z-10">
          <div className="ornament mb-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassLight">How Booking Actually Works</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-ivory mb-5">Client Case Studies</h1>
          <p className="text-ivory/70 text-lg leading-relaxed max-w-2xl mx-auto">
            Illustrative, anonymized client journeys — the specific challenge, how we approached it, and the
            outcome — showing how a booking actually plays out in situations like yours.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-20">
        {loading ? (
          <p className="text-sm text-stone text-center">Loading…</p>
        ) : studies.length ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {studies.map((s) => (
              <Link
                key={s.id}
                to={`/case-studies/${s.slug}`}
                className="group bg-white rounded-2xl hairline shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-shadow"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={s.coverImageUrl} alt={s.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-xs font-semibold uppercase tracking-wide text-brassDark mb-2">
                    {s.areaName} · {s.serviceName}
                  </p>
                  <h2 className="font-serif text-xl text-ink mb-3 leading-snug">{s.title}</h2>
                  <p className="text-sm text-stone leading-relaxed flex-1">{s.summary}</p>
                  <span className="mt-4 text-sm font-semibold text-abyss flex items-center gap-1 group-hover:gap-2 transition-all">
                    Read the Case Study <Icon name="arrowRight" className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-sm text-stone text-center">Case studies are being added — check back soon.</p>
        )}
      </section>
    </div>
  );
}
