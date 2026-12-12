'use client';

import { useSyncExternalStore } from 'react';

const noop = () => () => {};

// The full address is never in the HTML that scrapers download. Visitors see the plain
// address once the page loads in their browser; without JavaScript it reads "me [at] hakki.info".
export function EmailLink({ user, domain }: { user: string; domain: string }) {
    const inBrowser = useSyncExternalStore(noop, () => true, () => false);
    if (!inBrowser) return <span>{user} [at] {domain}</span>;
    const address = `${user}@${domain}`;
    return <a href={`mailto:${address}`}>{address}</a>;
}
