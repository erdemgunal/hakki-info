import Link from 'next/link';
import { AnalyticsToggle } from '@/components/site/Analytics';
import { GA_ID } from '@/lib/analytics';
import { DICTIONARIES, type Locale } from '@/lib/i18n';

export function SiteFooter({ locale, name }: { locale: Locale; name: string }) {
    const t = DICTIONARIES[locale];

    return (
        <footer className="site-footer">
            <hr />
            <p>
                © {new Date().getFullYear()} {name}
                {' · '}
                <Link href="/privacy">{t.privacy}</Link>
                {' · '}
                <a href="/hakki_erdem_cv.pdf" target="_blank" rel="noopener noreferrer">
                    {t.resume}
                </a>
                {GA_ID && <AnalyticsToggle t={t.analytics} />}
            </p>
        </footer>
    );
}