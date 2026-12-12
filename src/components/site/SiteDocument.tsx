import type { ReactNode } from 'react';
import Script from 'next/script';
import { IBM_Plex_Mono } from 'next/font/google';
import { Analytics } from '@/components/site/Analytics';
import { GA_ID } from '@/lib/analytics';
import { consoleArtScript } from '@/lib/console-art';
import { DICTIONARIES, LOCALE_TAG, type Locale } from '@/lib/i18n';
import '@/app/globals.css';

const mono = IBM_Plex_Mono({
    variable: '--font-mono',
    subsets: ['latin', 'latin-ext'],
    weight: ['400', '600'],
    style: ['normal', 'italic'],
    display: 'swap',
});

export function SiteDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
    return (
        <html lang={LOCALE_TAG[locale]} className={mono.variable}>
            <body>
                {GA_ID && <Analytics gaId={GA_ID} t={DICTIONARIES[locale].analytics} />}
                {children}
                <Script
                    id="console-art"
                    strategy="lazyOnload"
                    dangerouslySetInnerHTML={{ __html: consoleArtScript }}
                />
            </body>
        </html>
    );
}