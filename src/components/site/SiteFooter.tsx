import Link from 'next/link';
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
            </p>
        </footer>
    );
}
