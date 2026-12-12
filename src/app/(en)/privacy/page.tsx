import type { Metadata } from 'next';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import seo from '@/config/seo.json';
import { SiteFooter } from '@/components/site/SiteFooter';
import { getPrivacy } from '@/lib/content';
import { DICTIONARIES } from '@/lib/i18n';

export const metadata: Metadata = {
    title: 'Privacy Policy',
    alternates: { canonical: '/privacy' },
};

export default async function PrivacyPage() {
    const t = DICTIONARIES.en;
    const { title, updated, body } = await getPrivacy();

    return (
        <>
            <header className="site-header">
                <p>
                    <Link href="/">← {t.backToHome}</Link>
                </p>
                <h1>{title}</h1>
                {updated && (
                    <p className="muted">
                        {t.lastUpdated}: {updated}
                    </p>
                )}
            </header>
            <hr />
            <main id="main-content">
                <ReactMarkdown>{body}</ReactMarkdown>
            </main>
            <SiteFooter locale="en" name={seo.siteName} />
        </>
    );
}
