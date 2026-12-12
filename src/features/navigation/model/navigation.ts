/**
 * Navigation feature contract.
 * Keep all route navigation constants here so consumers import from
 * the feature API instead of deep project paths.
 */
export const PAGE_LINKS = [
    { href: '/', label: 'Home' },
    { href: '/projects', label: 'Projects' },
    { href: '/contact', label: 'Contact' },
] as const;
