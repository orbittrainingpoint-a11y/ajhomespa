import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../lib/api.js';
import { Icon } from '../components/Icon.jsx';
import { Seo } from '../components/Seo.jsx';
import { useBooking } from '../components/BookingContext.jsx';
import { breadcrumbSchema, caseStudySchema } from '../lib/schema.js';

export default function CaseStudyDetail() {
  const { slug } = useParams();
  const { openBooking } = useBooking();
  const [study, setStudy] = useState(null);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    setStatus('loading');
    api.getCaseStudy(slug)
      .then((s) => {
        setStudy(s);
        setStatus('ok');
        window.scrollTo(0, 0);
      })
      .catch(() => setStatus('notfound'));
  }, [slug]);

  if (status === 'loading') {
    return <div className="py-32 text-center text-sm text-stone">Loading…</div>;
  }

  if (status === 'notfound' || !study) {
    return (
      <div className="py-32 text-center">
        <p className="text-sm text-stone mb-4">We couldn't find that case study.</p>
        <Link to="/case-studies" className="text-sm font-semibold text-abyss hairline-strong px-6 py-3 rounded-full inline-flex items-center gap-2 hover:bg-sand/60">
          <Icon name="arrowRight" className="w-4 h-4 rotate-180" /> Back to Case Studies
        </Link>
      </div>
    );
  }

  const schema = [
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Case Studies', path: '/case-studies' },
      { name: study.title, path: `/case-studies/${study.slug}` },
    ]),
    caseStudySchema(study),
  ];

  return (
    <div>
      <Seo title={`${study.title} | AJ Home Spa Services`} description={study.summary} path={`/case-studies/${study.slug}`} schema={schema} image={study.coverImageUrl} />

      <section className="relative overflow-hidden py-24">
        <img src={study.coverImageUrl} alt={study.title} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-abyss/85 via-abyss/70 to-abyss/90" />
        <div className="max-w-3xl mx-auto px-5 sm:px-8 relative z-10">
          <nav className="text-xs text-ivory/60 mb-5 flex items-center gap-1.5 flex-wrap">
            <Link to="/" className="hover:text-ivory">Home</Link>
            <Icon name="chevronRight" className="w-3 h-3" />
            <Link to="/case-studies" className="hover:text-ivory">Case Studies</Link>
          </nav>
          <div className="ornament mb-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassLight">
              {study.areaName} · {study.serviceName}
            </span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl text-ivory mb-5">{study.title}</h1>
          <p className="text-ivory/70 text-base leading-relaxed max-w-xl mb-3">{study.persona}</p>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-5 sm:px-8 py-16">
        <p className="hairline-strong rounded-2xl p-5 bg-sand/40 text-sm text-stone leading-relaxed mb-12 italic">
          This case study illustrates a typical client scenario and how our concierge and therapist team approach
          it — details are representative rather than a single named client's record.
        </p>

        <div className="mb-10">
          <h2 className="font-serif text-xl text-abyss mb-3 flex items-center gap-2">
            <span className="w-7 h-7 rounded-full bg-sand flex items-center justify-center text-brassDark text-xs font-bold shrink-0">1</span>
            The Challenge
          </h2>
          <p className="text-stone leading-relaxed text-sm pl-10">{study.challenge}</p>
        </div>

        <div className="mb-10">
          <h2 className="font-serif text-xl text-abyss mb-3 flex items-center gap-2">
            <span className="w-7 h-7 rounded-full bg-sand flex items-center justify-center text-brassDark text-xs font-bold shrink-0">2</span>
            Our Approach
          </h2>
          <p className="text-stone leading-relaxed text-sm pl-10">{study.approach}</p>
        </div>

        <div className="mb-14">
          <h2 className="font-serif text-xl text-abyss mb-3 flex items-center gap-2">
            <span className="w-7 h-7 rounded-full bg-sand flex items-center justify-center text-brassDark text-xs font-bold shrink-0">3</span>
            The Outcome
          </h2>
          <p className="text-stone leading-relaxed text-sm pl-10">{study.outcome}</p>
        </div>

        <div className="hairline-strong rounded-3xl p-8 text-center bg-white">
          <h2 className="font-serif text-2xl text-abyss mb-3">Want a Similar Booking?</h2>
          <p className="text-stone text-sm mb-6 max-w-md mx-auto">
            Message our 24/7 concierge and we'll put together something that fits your situation.
          </p>
          <button onClick={() => openBooking({ service: study.serviceName })} className="brass-btn px-7 py-3.5 rounded-full font-semibold text-sm inline-flex items-center gap-2">
            Book Now <Icon name="arrowRight" className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-14 text-center">
          <Link to="/case-studies" className="text-sm font-semibold text-abyss hairline-strong px-6 py-3 rounded-full inline-flex items-center gap-2 hover:bg-sand/60">
            <Icon name="arrowRight" className="w-4 h-4 rotate-180" /> View All Case Studies
          </Link>
        </div>
      </section>
    </div>
  );
}
