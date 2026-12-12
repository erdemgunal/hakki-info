import type { Metadata } from 'next';
import seo from '@/config/seo.json';
import { DICTIONARIES, LOCALE_PATH, LOCALE_TAG, type Locale } from '@/lib/i18n';

/** Site-wide metadata for one language, with hreflang links to the other. */
export function localeMetadata(locale: Locale): Metadata {
    const t = DICTIONARIES[locale];
    return {
        metadataBase: new URL(seo.url),
        title: {
            default: t.meta.title,
            template: `%s | ${seo.siteName}`,
        },
        description: t.meta.description,
        alternates: {
            canonical: LOCALE_PATH[locale],
            languages: {
                en: LOCALE_PATH.en,
                tr: LOCALE_PATH.tr,
                'x-default': LOCALE_PATH.en,
            },
        },
        openGraph: {
            title: t.meta.title,
            description: t.meta.description,
            url: LOCALE_PATH[locale],
            siteName: seo.siteName,
            locale: LOCALE_TAG[locale].replace('-', '_'),
            images: [{ url: seo.image, width: 1200, height: 630, alt: t.meta.title }],
            type: 'website',
        },
        twitter: {
            card: 'summary_large_image',
            title: t.meta.title,
            description: t.meta.description,
            images: [seo.image],
        },
    };
}
