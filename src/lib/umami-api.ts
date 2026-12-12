/**
 * Server-only Umami API client. Used for the page view counter in the footer.
 *
 * Requires: UMAMI_APP_URL, UMAMI_WEBSITE_ID, UMAMI_API_TOKEN in env.
 */

const UMAMI_APP_URL =
    process.env.UMAMI_APP_URL ||
    process.env.NEXT_PUBLIC_UMAMI_SCRIPT_SRC?.replace(/\/script\.js$/, '') ||
    '';
const UMAMI_WEBSITE_ID =
    process.env.UMAMI_WEBSITE_ID || process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID || '';
const UMAMI_API_TOKEN = process.env.UMAMI_API_TOKEN;

export function isUmamiApiConfigured(): boolean {
    return Boolean(UMAMI_APP_URL && UMAMI_WEBSITE_ID && UMAMI_API_TOKEN);
}

/**
 * Total page views of a path since the site went live, or null when Umami is not
 * configured or unreachable. Cached for `revalidate` seconds.
 */
export async function fetchTotalPageviews(
    path: string,
    options?: { revalidate?: number },
): Promise<number | null> {
    if (!isUmamiApiConfigured()) return null;

    const revalidate = options?.revalidate ?? 300;
    // Round endAt down so the URL (and so the fetch cache key) stays the same within one window.
    const windowMs = revalidate * 1000;
    const endAt = Math.floor(Date.now() / windowMs) * windowMs;
    const search = new URLSearchParams({
        startAt: '0',
        endAt: String(endAt),
        path: path || '/',
    });
    const url = `${UMAMI_APP_URL.replace(/\/$/, '')}/api/websites/${UMAMI_WEBSITE_ID}/stats?${search}`;

    try {
        const res = await fetch(url, {
            headers: { Authorization: `Bearer ${UMAMI_API_TOKEN}`, Accept: 'application/json' },
            next: { revalidate },
        });
        if (!res.ok) return null;
        const data: { pageviews?: number | { value?: number } } = await res.json();
        // Older Umami versions wrap values as { value }, newer ones return plain numbers.
        const views = typeof data.pageviews === 'number' ? data.pageviews : data.pageviews?.value;
        return typeof views === 'number' ? views : null;
    } catch {
        return null;
    }
}
