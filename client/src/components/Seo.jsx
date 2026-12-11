import { useEffect } from 'react';

const SITE_NAME = 'AJ Home Spa Services';
const SITE_URL = 'https://ajhomespa.ae';
const DEFAULT_IMAGE = `${SITE_URL}/images/about/team.jpg`;

function setMeta(attr, key, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLink(rel, href) {
  if (!href) return;
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Sets per-page <title>, meta description, canonical/OG tags, and one or more
 * JSON-LD schema.org scripts. Schema scripts are tagged data-seo so they are
 * cleanly removed/replaced on navigation instead of piling up in <head>.
 */
export function Seo({ title, description, path = '', schema, image }) {
  useEffect(() => {
    const absImage = image
      ? image.startsWith('http') ? image : `${SITE_URL}${image}`
      : DEFAULT_IMAGE;

    if (title) document.title = title;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', `${SITE_URL}${path}`);
    setMeta('property', 'og:site_name', SITE_NAME);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:image', absImage);
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', absImage);
    setLink('canonical', `${SITE_URL}${path}`);

    document.head.querySelectorAll('script[data-seo]').forEach((el) => el.remove());
    const schemas = Array.isArray(schema) ? schema : schema ? [schema] : [];
    schemas.forEach((obj) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.dataset.seo = 'true';
      script.text = JSON.stringify(obj);
      document.head.appendChild(script);
    });

    return () => {
      document.head.querySelectorAll('script[data-seo]').forEach((el) => el.remove());
    };
  }, [title, description, path, schema]);

  return null;
}

export { SITE_NAME, SITE_URL };
