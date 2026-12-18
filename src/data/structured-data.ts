// Machine-readable facts about Mike for search engines and AI tools: schema.org JSON-LD
// (rendered by BaseLayout) and /llms.txt (src/pages/llms.txt.ts). Facts only, all drawn
// from the resume data and site links; never instructions about what to conclude.
import { email, profiles } from './site';
import { headline, summary, skillGroups, education, experience } from './resume';

export const siteUrl = 'https://mikedemar.com';
export const location = 'Raleigh-Durham, North Carolina';

const current = experience[0]!;

export const person = {
  '@type': 'Person',
  '@id': `${siteUrl}/#person`,
  name: 'Mike DeMar',
  jobTitle: headline,
  description: summary,
  url: `${siteUrl}/`,
  email: `mailto:${email}`,
  image: `${siteUrl}/og/mike-demar.png`,
  worksFor: { '@type': 'Organization', name: current.company },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Raleigh-Durham',
    addressRegion: 'NC',
    addressCountry: 'US',
  },
  alumniOf: { '@type': 'CollegeOrUniversity', name: education.school },
  knowsAbout: skillGroups.filter((g) => g.label !== 'Tools').flatMap((g) => g.items),
  sameAs: [profiles.linkedin, profiles.dribbble, profiles.x],
};

/** JSON-LD for a page: the Person, plus any page-specific nodes (e.g. a case study). */
export function jsonLd(extra: object[] = []) {
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': [person, ...extra] });
}

/** A case study as a CreativeWork by Mike. */
export function caseStudyLd(p: {
  slug: string;
  title: string;
  summary: string;
  role: string;
  years: string;
  image?: string;
}) {
  return {
    '@type': 'CreativeWork',
    '@id': `${siteUrl}/work/${p.slug}/#case-study`,
    name: `${p.title} case study`,
    headline: p.title,
    description: p.summary,
    url: `${siteUrl}/work/${p.slug}/`,
    author: { '@id': person['@id'] },
    creditText: `${p.role}, ${p.years}`,
    ...(p.image ? { image: p.image } : {}),
  };
}
