import { Router } from 'express';
import { pool } from '../db/pool.js';

const router = Router();
const SITE_URL = 'https://ajhomespa.ae';

const STATIC_PAGES = [
  { loc: '/', priority: '1.0' },
  { loc: '/book-home-massage-dubai', priority: '0.9' },
  { loc: '/services', priority: '0.9' },
  { loc: '/areas', priority: '0.9' },
  { loc: '/rate-list', priority: '0.8' },
  { loc: '/about', priority: '0.6' },
  { loc: '/contact', priority: '0.6' },
  { loc: '/blog', priority: '0.6' },
  { loc: '/case-studies', priority: '0.5' },
];

function toUrlTag({ loc, lastmod, priority }) {
  const lastmodTag = lastmod ? `<lastmod>${new Date(lastmod).toISOString().slice(0, 10)}</lastmod>` : '';
  return `  <url><loc>${SITE_URL}${loc}</loc>${lastmodTag}<priority>${priority}</priority></url>`;
}

router.get('/', async (req, res, next) => {
  try {
    const [{ rows: services }, { rows: posts }, { rows: locations }, { rows: caseStudies }] = await Promise.all([
      pool.query(`SELECT slug, created_at FROM services WHERE is_active = TRUE ORDER BY sort_order ASC`),
      pool.query(`SELECT slug, updated_at FROM blog_posts WHERE is_published = TRUE ORDER BY published_at DESC`),
      pool.query(`SELECT slug, created_at FROM location_pages WHERE is_active = TRUE ORDER BY sort_order ASC`),
      pool.query(`SELECT slug, created_at FROM case_studies WHERE is_active = TRUE ORDER BY sort_order ASC`),
    ]);

    const urls = [
      ...STATIC_PAGES,
      ...services.map((s) => ({ loc: `/services/${s.slug}`, lastmod: s.created_at, priority: '0.8' })),
      ...posts.map((p) => ({ loc: `/blog/${p.slug}`, lastmod: p.updated_at, priority: '0.5' })),
      ...locations.map((l) => ({ loc: `/areas/${l.slug}`, lastmod: l.created_at, priority: '0.8' })),
      ...caseStudies.map((c) => ({ loc: `/case-studies/${c.slug}`, lastmod: c.created_at, priority: '0.5' })),
    ];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
      .map(toUrlTag)
      .join('\n')}\n</urlset>`;

    res.set('Content-Type', 'application/xml');
    res.send(xml);
  } catch (err) {
    next(err);
  }
});

export default router;
