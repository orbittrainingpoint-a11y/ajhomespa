import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../lib/api.js';
import { Icon } from '../components/Icon.jsx';
import { Seo } from '../components/Seo.jsx';
import { breadcrumbSchema, blogPostSchema } from '../lib/schema.js';
import { BLOG_RELATED } from '../data/blogRelated.js';

export default function BlogPost() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [allServices, setAllServices] = useState([]);
  const [allPosts, setAllPosts] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | ok | notfound

  useEffect(() => {
    setStatus('loading');
    api.getBlogPost(slug)
      .then((p) => {
        setPost(p);
        setStatus('ok');
        window.scrollTo(0, 0);
      })
      .catch(() => setStatus('notfound'));
  }, [slug]);

  useEffect(() => {
    api.getServices().then(setAllServices).catch(() => {});
    api.getBlogPosts().then(setAllPosts).catch(() => {});
  }, []);

  if (status === 'loading') {
    return <div className="py-32 text-center text-sm text-stone">Loading…</div>;
  }

  if (status === 'notfound') {
    return (
      <div className="py-32 text-center">
        <p className="text-sm text-stone mb-4">We couldn't find that post.</p>
        <Link to="/blog" className="text-sm font-semibold text-abyss hairline-strong px-6 py-3 rounded-full inline-flex items-center gap-2 hover:bg-sand/60">
          <Icon name="arrowRight" className="w-4 h-4 rotate-180" /> Back to the Journal
        </Link>
      </div>
    );
  }

  const wordCount = post.content.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  const readMins = Math.max(2, Math.round(wordCount / 200));
  const headings = [...post.content.matchAll(/<h2 id="([^"]+)">(.*?)<\/h2>/g)].map((m) => ({ id: m[1], text: m[2].replace(/<[^>]+>/g, '') }));

  const metaTitle = `${post.title} | AJ Home Spa Services`;
  const metaDescription = post.excerpt;

  const schema = [
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Journal', path: '/blog' },
      { name: post.title, path: `/blog/${post.slug}` },
    ]),
    blogPostSchema(post),
  ];

  const relatedSlugs = BLOG_RELATED[slug] || { services: [], posts: [] };
  const relatedServices = relatedSlugs.services.map((s) => allServices.find((svc) => svc.slug === s)).filter(Boolean);
  const relatedPosts = relatedSlugs.posts.map((s) => allPosts.find((p) => p.slug === s)).filter(Boolean);

  return (
    <div>
      <Seo title={metaTitle} description={metaDescription} path={`/blog/${post.slug}`} schema={schema} image={post.coverImageUrl} />

      <section className="relative overflow-hidden py-28">
        <img src={post.coverImageUrl} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-abyss/85 via-abyss/70 to-abyss/90" />
        <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center relative z-10">
          <nav aria-label="Breadcrumb" className="mb-4 text-xs text-ivory/60 flex items-center justify-center gap-2">
            <Link to="/" className="hover:text-ivory">Home</Link>
            <Icon name="chevronRight" className="w-3 h-3" />
            <Link to="/blog" className="hover:text-ivory">Journal</Link>
            <Icon name="chevronRight" className="w-3 h-3" />
            <span className="text-ivory/80">{post.title}</span>
          </nav>
          <div className="ornament mb-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brassLight">The Journal</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl text-ivory mb-5 leading-tight">{post.title}</h1>
          <p className="text-ivory/60 text-sm flex items-center justify-center gap-2 flex-wrap">
            <span>{post.authorName}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.publishedAt}>
              {new Date(post.publishedAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
            </time>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1"><Icon name="clock" className="w-3.5 h-3.5" /> {readMins} min read</span>
          </p>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-5 sm:px-8 py-20">
        {headings.length > 0 && (
          <nav aria-label="Table of contents" className="mb-10 bg-white rounded-2xl hairline p-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-brassDark mb-3">In This Guide</p>
            <ol className="space-y-1.5">
              {headings.map((h, i) => (
                <li key={h.id}>
                  <a href={`#${h.id}`} className="text-sm text-stone hover:text-abyss">
                    {i + 1}. {h.text}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}
        <article className="blog-article" dangerouslySetInnerHTML={{ __html: post.content }} />

        <div className="mt-14 pt-8 hairline border-x-0 border-b-0">
          <Link to="/blog" className="text-sm font-semibold text-abyss hairline-strong px-6 py-3 rounded-full inline-flex items-center gap-2 hover:bg-sand/60">
            <Icon name="arrowRight" className="w-4 h-4 rotate-180" /> Back to the Journal
          </Link>
        </div>

        {relatedServices.length > 0 && (
          <div className="mt-14">
            <h2 className="font-serif text-2xl text-abyss mb-6 text-center">Related Treatments</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {relatedServices.map((s) => (
                <Link key={s.slug} to={`/services/${s.slug}`} className="group hairline rounded-2xl overflow-hidden bg-white shadow-sm hover:border-brass transition-colors flex">
                  <div className="relative w-32 flex-shrink-0 overflow-hidden">
                    <img src={s.imageUrl} alt={s.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <div className="p-4 flex flex-col justify-center">
                    <p className="text-sm font-semibold text-ink mb-1">{s.title}</p>
                    <p className="text-xs text-brassDark font-medium">From {s.priceFrom} AED</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {relatedPosts.length > 0 && (
          <div className="mt-14">
            <h2 className="font-serif text-2xl text-abyss mb-6 text-center">Further Reading</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {relatedPosts.map((p) => (
                <Link key={p.slug} to={`/blog/${p.slug}`} className="group hairline rounded-2xl overflow-hidden bg-white shadow-sm hover:border-brass transition-colors flex">
                  <div className="relative w-32 flex-shrink-0 overflow-hidden">
                    <img src={p.coverImageUrl} alt="" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <div className="p-4 flex flex-col justify-center">
                    <p className="text-sm font-semibold text-ink leading-snug">{p.title}</p>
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
