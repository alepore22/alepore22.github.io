// Structured data (schema.org) that tells search engines who Angelo is and what each page shows.
import type { Lang } from './i18n';
import { site } from './site';

export const origin = 'https://angelolepore.it';
export const personId = `${origin}/#person`;
export const websiteId = `${origin}/#website`;

export const person = (lang: Lang) => ({
  '@type': 'Person',
  '@id': personId,
  name: site.name,
  alternateName: [site.nickname, 'Lepo'],
  jobTitle: site.role[lang],
  url: `${origin}/`,
  image: `${origin}/og.png`,
  email: `mailto:${site.email}`,
  address: { '@type': 'PostalAddress', addressLocality: site.city[lang], addressCountry: 'IT' },
  worksFor: { '@type': 'Organization', name: site.company },
  knowsAbout: ['UI design', 'UX design', ...(lang === 'en' ? ['Illustration', 'Graphic design', 'iOS apps'] : ['Illustrazione', 'Graphic design', 'App iOS'])],
  sameAs: [site.links.linkedin, site.links.behance],
});

export const website = {
  '@type': 'WebSite',
  '@id': websiteId,
  url: `${origin}/`,
  name: site.name,
  inLanguage: ['it-IT', 'en'],
  publisher: { '@id': personId },
};
