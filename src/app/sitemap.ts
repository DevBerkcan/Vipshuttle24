import type { MetadataRoute } from 'next';
import { getAbsoluteUrl, localizedPaths, type RouteKey } from '@/i18n/config';

// Generated from the route config, so every new localized page is listed automatically.
const priorities: Record<RouteKey, { priority: number; changeFrequency: 'weekly' | 'monthly' | 'yearly' }> = {
  home: { priority: 1.0, changeFrequency: 'weekly' },
  business: { priority: 0.9, changeFrequency: 'monthly' },
  personenschutzDetail: { priority: 0.7, changeFrequency: 'monthly' },
  impressum: { priority: 0.2, changeFrequency: 'yearly' },
  datenschutz: { priority: 0.2, changeFrequency: 'yearly' },
  agb: { priority: 0.2, changeFrequency: 'yearly' },
};

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const routes = Object.keys(localizedPaths.de) as RouteKey[];

  return routes.flatMap((route) => {
    const languages = {
      de: getAbsoluteUrl(localizedPaths.de[route]),
      en: getAbsoluteUrl(localizedPaths.en[route]),
      'x-default': getAbsoluteUrl(localizedPaths.de[route]),
    };
    const { priority, changeFrequency } = priorities[route];

    return (['de', 'en'] as const).map((lang) => ({
      url: getAbsoluteUrl(localizedPaths[lang][route]),
      lastModified,
      changeFrequency,
      priority: lang === 'de' ? priority : Math.max(priority - 0.1, 0.1),
      alternates: { languages },
    }));
  });
}
