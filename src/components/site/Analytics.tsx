'use client';

import { useSyncExternalStore } from 'react';
import Link from 'next/link';
import { GoogleAnalytics } from '@next/third-parties/google';
import { readConsent, subscribeConsent, writeConsent, type Consent } from '@/lib/consent';
import type { Dictionary } from '@/lib/i18n';

// 'unknown' on the server and during hydration, so nothing renders until the browser has read the choice.
function useConsent(): Consent | 'unknown' {
    return useSyncExternalStore(subscribeConsent, readConsent, () => 'unknown');
}

// A one-line notice at the top of the page (in the normal flow, not fixed).
// Google Analytics is only loaded after the visitor allows it.
export function Analytics({ gaId, t }: { gaId: string; t: Dictionary['analytics'] }) {
    const consent = useConsent();
    if (consent === 'granted') return <GoogleAnalytics gaId={gaId} />;
    if (consent !== null) return null;
    return (
        <aside className="consent" aria-label={t.label}>
            {t.notice}{' '}
            <button type="button" className="link-button" onClick={() => writeConsent('granted')}>
                {t.allow}
            </button>
            {' · '}
            <button type="button" className="link-button" onClick={() => writeConsent('denied')}>
                {t.deny}
            </button>
            {' · '}
            <Link href="/privacy">{t.details}</Link>
        </aside>
    );
}

// Footer switch so the choice can be changed as easily as it was given.
export function AnalyticsToggle({ t }: { t: Dictionary['analytics'] }) {
    const consent = useConsent();
    if (consent === 'unknown' || consent === null) return null;
    const next = consent === 'granted' ? 'denied' : 'granted';
    return (
        <>
            {' · '}
            <button type="button" className="link-button" onClick={() => writeConsent(next)}>
                {consent === 'granted' ? t.turnOff : t.turnOn}
            </button>
        </>
    );
}
