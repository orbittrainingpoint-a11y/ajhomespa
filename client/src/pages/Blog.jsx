import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api.js';
import { Icon } from '../components/Icon.jsx';
import { Seo } from '../components/Seo.jsx';
import { breadcrumbSchema, blogListSchema } from '../lib/schema.js';

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getBlogPosts().then((rows) => {
      setPosts(rows);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const schema = [
    breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Journal', path: '/blog' }]),
    ...(posts.length ? [blogListSchema(posts)] : []),
  ];

  return (
    <div>
      <Seo
        title="The Journal — Massage & Wellness Tips in Dubai | AJ Home Spa Services"
        description="Expert guidance on home massage, recovery, and wellness rituals in Dubai — therapist-written tips on Thai, deep tissue, Swedish, sports, and aromatherapy massage from AJ Home Spa Services."
        path="/blog"
        schema={schema}
      />
      <section className="relative overflow-hidden py-24 bg-abyss">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center relative z-10">
          <div className="ornament mb-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassLight">The Journal</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-ivory mb-5">Notes on Wellness & Ritual</h1>
          <p className="text-ivory/70 text-lg leading-relaxed max-w-2xl mx-auto">
            Guidance from our therapists on recovery, ritual, and making the most of your at-home spa experience.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-20">
        {loading ? (
          <p className="text-sm text-stone text-center">Loading…</p>
        ) : posts.length ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
                className="group bg-white rounded-2xl hairline shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-shadow"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={post.coverImageUrl}
                    alt={post.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-xs font-semibold uppercase tracking-wide text-brassDark mb-2">
                    {new Date(post.publishedAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                  </p>
                  <h2 className="font-serif text-xl text-ink mb-3 leading-snug">{post.title}</h2>
                  <p className="text-sm text-stone leading-relaxed flex-1">{post.excerpt}</p>
                  <span className="mt-4 text-sm font-semibold text-abyss flex items-center gap-1 group-hover:gap-2 transition-all">
                    Read More <Icon name="arrowRight" className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-sm text-stone text-center">No posts yet — check back soon.</p>
        )}
      </section>
    </div>
  );
}
