'use client';

// The address never appears whole in the HTML: the page shows "me [at] hakki [dot] info"
// and the mailto link is only put together in the browser, so simple scrapers miss it.
export function EmailLink({ user, domain }: { user: string; domain: string }) {
    return (
        <a
            ref={(el) => {
                if (el) el.href = `mailto:${user}@${domain}`;
            }}
        >
            {user} [at] {domain.replaceAll('.', ' [dot] ')}
        </a>
    );
}
