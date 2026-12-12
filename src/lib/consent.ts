// The visitor's analytics choice, kept in localStorage. Nothing is loaded from Google
// until the value is 'granted'.
export type Consent = 'granted' | 'denied' | null;

const KEY = 'analytics-consent';
const EVENT = 'analytics-consent-change';

export function readConsent(): Consent {
    try {
        const value = localStorage.getItem(KEY);
        return value === 'granted' || value === 'denied' ? value : null;
    } catch {
        return null;
    }
}

export function subscribeConsent(onChange: () => void) {
    window.addEventListener(EVENT, onChange);
    window.addEventListener('storage', onChange);
    return () => {
        window.removeEventListener(EVENT, onChange);
        window.removeEventListener('storage', onChange);
    };
}

export function writeConsent(value: 'granted' | 'denied') {
    const wasGranted = readConsent() === 'granted';
    try {
        localStorage.setItem(KEY, value);
    } catch {
        // Storage blocked: the choice only lasts for this page view.
    }
    if (value === 'denied' && wasGranted) {
        // Remove the Google Analytics cookies and reload so the loaded script is gone too.
        for (const cookie of document.cookie.split('; ')) {
            const name = cookie.split('=')[0];
            if (!name.startsWith('_ga')) continue;
            const expired = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
            document.cookie = expired;
            document.cookie = `${expired}; domain=.${location.hostname}`;
        }
        location.reload();
        return;
    }
    window.dispatchEvent(new Event(EVENT));
}
