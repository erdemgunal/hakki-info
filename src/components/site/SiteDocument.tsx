import type { ReactNode } from 'react';
import Script from 'next/script';
import { IBM_Plex_Mono } from 'next/font/google';
import UmamiAnalytics from '@/components/analytics/UmamiAnalytics';
import { consoleArtScript } from '@/lib/console-art';
import { LOCALE_TAG, type Locale } from '@/lib/i18n';
import '@/app/globals.css';

const mono = IBM_Plex_Mono({
    variable: '--font-mono',
    subsets: ['latin', 'latin-ext'],
    weight: ['400', '600'],
    style: ['normal', 'italic'],
    display: 'swap',
});

/** The <html> shell shared by every root layout (one per language). */
export function SiteDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
    return (
        <html lang={LOCALE_TAG[locale]} className={mono.variable}>
            <body>
                {children}
                <UmamiAnalytics />
                <Script
                    id="microsoft-clarity"
                    strategy="lazyOnload"
                    dangerouslySetInnerHTML={{
                        __html: `
              (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "ns98caktal");
            `,
                    }}
                />
                <Script
                    id="console-art"
                    strategy="lazyOnload"
                    dangerouslySetInnerHTML={{ __html: consoleArtScript }}
                />
            </body>
        </html>
    );
}
