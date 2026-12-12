import type { ReactNode } from 'react';
import { SiteDocument } from '@/components/site/SiteDocument';
import { localeMetadata } from '@/lib/metadata';

export const metadata = localeMetadata('tr');

export default function TurkishLayout({ children }: { children: ReactNode }) {
    return <SiteDocument locale="tr">{children}</SiteDocument>;
}
