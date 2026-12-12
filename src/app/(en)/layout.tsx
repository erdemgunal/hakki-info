import type { ReactNode } from 'react';
import { SiteDocument } from '@/components/site/SiteDocument';
import { localeMetadata } from '@/lib/metadata';

export const metadata = localeMetadata('en');

export default function EnglishLayout({ children }: { children: ReactNode }) {
    return <SiteDocument locale="en">{children}</SiteDocument>;
}
