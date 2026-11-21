import { profile, socials } from '@/lib/data/profile';

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/$/, '');

export const defaultTitle = `${profile.name} — Software Engineer`;

export const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.role,
  description: profile.description,
  worksFor: { '@type': 'Organization', name: profile.company },
  url: siteUrl,
  email: profile.email,
  address: { '@type': 'PostalAddress', addressLocality: 'New Delhi', addressCountry: 'IN' },
  sameAs: socials.map((item) => item.href),
};
