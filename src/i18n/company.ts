import { siteUrl } from './config';

/**
 * Single source of truth for company facts (NAP: Name, Address, Phone).
 * Search engines and AI assistants compare these values across the web
 * (website, Google Business Profile, LinkedIn, directories) — keep them identical everywhere.
 */
export const company = {
  name: 'VIPSHUTTLE24',
  alternateNames: ['VIP Shuttle 24', 'Vipshuttle24', 'VIPSHUTTLE 24'],
  url: siteUrl,
  logo: `${siteUrl}/logo5.png`,
  image: `${siteUrl}/og-image.jpg`,
  phone: '+491772472408',
  phoneDisplay: '+49 177 2472408',
  email: 'info@vipshuttle24.de',
  whatsapp: 'https://wa.me/491772472408',
  address: {
    street: 'Ludwigshafener Straße 35b',
    postalCode: '40229',
    city: 'Düsseldorf',
    region: 'Nordrhein-Westfalen',
    regionCode: 'DE-NW',
    country: 'DE',
  },
  geo: { latitude: 51.2217, longitude: 6.7762 },
  mapsUrl: 'https://maps.google.com/?q=Ludwigshafener+Straße+35b+40229+Düsseldorf',
  social: {
    facebook: 'https://www.facebook.com/people/VipShuttle24de/100070007923784/',
    instagram: 'https://www.instagram.com/vipshuttle24.de/',
    // TODO: LinkedIn-Unternehmensseite eintragen, sobald sie angelegt ist,
    // z. B. 'https://www.linkedin.com/company/vipshuttle24/'.
    // Leer lassen = wird weder im Footer noch im Schema ausgegeben.
    linkedin: '',
  },
} as const;

/** All public profiles of the company, used for schema.org `sameAs` (entity linking for Google & AI). */
export const sameAsProfiles: string[] = Object.values(company.social).filter(Boolean);
