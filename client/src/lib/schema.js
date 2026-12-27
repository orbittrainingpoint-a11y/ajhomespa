import { SITE_URL, SITE_NAME } from '../components/Seo.jsx';

const AREA_NAMES = [
  'Dubai Marina', 'Downtown Dubai', 'JBR', 'Business Bay', 'Palm Jumeirah', 'Jumeirah',
  'JLT', 'Al Barsha', 'JVC', 'Silicon Oasis', 'Karama', 'Deira', 'Satwa', 'Damac Hills 2',
];

export function businessSchema(links = {}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'DaySpa',
    '@id': `${SITE_URL}/#business`,
    name: SITE_NAME,
    url: SITE_URL,
    image: `${SITE_URL}/logo.png`,
    logo: `${SITE_URL}/logo.png`,
    telephone: links.phone || undefined,
    email: links.email || undefined,
    priceRange: '$$',
    description:
      'Massage at your home and spa at your doorstep, anywhere in Dubai — 24/7 home spa visits with DHA-trained, fully insured therapists, male or female on request.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Dubai',
      addressCountry: 'AE',
    },
    areaServed: AREA_NAMES.map((name) => ({ '@type': 'City', name })),
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
    sameAs: [
      links.instagram && `https://instagram.com/${String(links.instagram).replace(/^@/, '')}`,
      links.facebook && `https://facebook.com/${String(links.facebook).replace(/^@/, '')}`,
    ].filter(Boolean),
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '300',
      bestRating: '5',
    },
  };
}

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function serviceListSchema(services) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: services.map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${SITE_URL}/services/${s.slug}`,
      name: s.title,
    })),
  };
}

export function serviceSchema(service, description) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE_URL}/services/${service.slug}#service`,
    name: service.title,
    serviceType: service.title,
    description: description || service.fullDesc,
    provider: { '@id': `${SITE_URL}/#business` },
    areaServed: AREA_NAMES.map((name) => ({ '@type': 'City', name })),
    url: `${SITE_URL}/services/${service.slug}`,
  };
}

export function blogListSchema(posts) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${SITE_URL}/blog#blog`,
    name: `${SITE_NAME} Journal`,
    url: `${SITE_URL}/blog`,
    publisher: { '@id': `${SITE_URL}/#business` },
    blogPost: posts.map((p) => ({
      '@type': 'BlogPosting',
      headline: p.title,
      url: `${SITE_URL}/blog/${p.slug}`,
      datePublished: p.publishedAt,
      image: p.coverImageUrl,
    })),
  };
}

export function blogPostSchema(post) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${SITE_URL}/blog/${post.slug}#article`,
    headline: post.title,
    description: post.excerpt,
    image: post.coverImageUrl,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    author: { '@type': 'Organization', name: post.authorName || SITE_NAME, url: SITE_URL },
    publisher: { '@id': `${SITE_URL}/#business` },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/blog/${post.slug}` },
    url: `${SITE_URL}/blog/${post.slug}`,
  };
}

export function faqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function locationSchema(location) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE_URL}/areas/${location.slug}#service`,
    name: `Home Massage in ${location.areaName}`,
    serviceType: 'Massage',
    areaServed: { '@type': 'Place', name: location.areaName },
    provider: { '@id': `${SITE_URL}/#business` },
    url: `${SITE_URL}/areas/${location.slug}`,
  };
}

export function locationListSchema(locations) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: locations.map((l, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${SITE_URL}/areas/${l.slug}`,
      name: `Home Massage in ${l.areaName}`,
    })),
  };
}

export function caseStudySchema(study) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${SITE_URL}/case-studies/${study.slug}#article`,
    headline: study.title,
    description: study.summary,
    image: study.coverImageUrl?.startsWith('http') ? study.coverImageUrl : `${SITE_URL}${study.coverImageUrl}`,
    author: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
    publisher: { '@id': `${SITE_URL}/#business` },
    url: `${SITE_URL}/case-studies/${study.slug}`,
  };
}
