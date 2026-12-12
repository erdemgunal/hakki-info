import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteDocument } from '@/components/site/SiteDocument';

export const metadata: Metadata = {
    title: '404 – Page not found',
    description: 'The page you are looking for does not exist.',
};

/** Shown for any URL that matches no route (the app has one root layout per language). */
export default function GlobalNotFound() {
    return (
        <SiteDocument locale="en">
            <header className="site-header">
                <h1>404</h1>
                <p>
                    Page not found. <span className="muted">/</span> Sayfa bulunamadı.
                </p>
            </header>
            <hr />
            <p>
                <Link href="/">← home</Link> <span className="muted">|</span> <Link href="/tr">← ana sayfa</Link>
            </p>
        </SiteDocument>
    );
}
