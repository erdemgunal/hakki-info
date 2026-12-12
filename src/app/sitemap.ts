import type { MetadataRoute } from 'next';
import seo from '@/config/seo.json';
import { LOCALE_PATH, LOCALES } from '@/lib/i18n';

const baseUrl = seo.url.replace(/\/$/, '');
const url = (path: string) => (path === '/' ? baseUrl : `${baseUrl}${path}`);

export default function sitemap(): MetadataRoute.Sitemap {
    const languages = Object.fromEntries(LOCALES.map((locale) => [locale, url(LOCALE_PATH[locale])]));

    return [
        ...LOCALES.map((locale) => ({
            url: url(LOCALE_PATH[locale]),
            lastModified: new Date(),
            changeFrequency: 'monthly' as const,
            priority: 1,
            alternates: { languages },
        })),
        { url: url('/privacy'), lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
    ];
}
