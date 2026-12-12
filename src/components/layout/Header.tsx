'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PAGE_LINKS } from '@/features/navigation';

/**
 * Plain, in-flow site header: it scrolls away with the page (no fixed/sticky positioning).
 * Links sit on one line separated by "|" and wrap on small screens, so no mobile menu is needed.
 */
export default function Header() {
    const pathname = usePathname();

    return (
        <header className="mx-auto w-full max-w-5xl px-4 sm:px-6 md:px-8 lg:px-16 pt-8 sm:pt-10">
            <nav aria-label="Main" className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                {PAGE_LINKS.map((link) => (
                    <span key={link.href} className="flex items-center gap-2">
                        <Link
                            href={link.href}
                            aria-current={pathname === link.href ? 'page' : undefined}
                            className={`py-1 underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                                pathname === link.href
                                    ? 'text-foreground font-semibold'
                                    : 'text-muted-foreground hover:text-foreground'
                            }`}
                            data-umami-event="nav-click"
                            data-umami-event-target={link.href}
                        >
                            {link.label}
                        </Link>
                        <span aria-hidden="true" className="text-border select-none">
                            |
                        </span>
                    </span>
                ))}
                <a
                    href="/hakki_erdem_cv.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-1 text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    data-umami-event="resume-download"
                >
                    Resume
                </a>
            </nav>
        </header>
    );
}
