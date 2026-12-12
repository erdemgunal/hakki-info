import Link from 'next/link';
import { fetchTotalPageviews } from '@/lib/umami-api';
import { DICTIONARIES, LOCALE_TAG, type Locale } from '@/lib/i18n';

interface SiteFooterProps {
    locale: Locale;
    name: string;
    /** Path whose total views are shown as an old-school hit counter */
    viewsPath?: string;
}

export async function SiteFooter({ locale, name, viewsPath }: SiteFooterProps) {
    const t = DICTIONARIES[locale];
    const views = viewsPath ? await fetchTotalPageviews(viewsPath, { revalidate: 300 }) : null;

    return (
        <footer className="site-footer">
            <hr />
            <p>
                © {new Date().getFullYear()} {name}
                {' · '}
                <Link href="/privacy">{t.privacy}</Link>
                {' · '}
                <a href="/hakki_erdem_cv.pdf" target="_blank" rel="noopener noreferrer" data-umami-event="resume-download">
                    {t.resume}
                </a>
            </p>
            {views !== null && (
                <p className="muted">
                    {t.views(views.toLocaleString(LOCALE_TAG[locale]))}
                </p>
            )}
        </footer>
    );
}
