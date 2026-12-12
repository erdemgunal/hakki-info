import type { MetadataRoute } from 'next';
import { getProjectSlugs, fetchProjectBySlug } from '@/lib/fetch-resume-data';
import seo from '@/config/seo.json';

const baseUrl = (seo as { url: string }).url.replace(/\/$/, '');

/** Turn relative image paths into absolute URLs for the sitemap. */
function toAbsoluteImageUrls(images: string[]): string[] {
    return images.map((src) =>
        src.startsWith('http://') || src.startsWith('https://') ? src : `${baseUrl}${src.startsWith('/') ? '' : '/'}${src}`
    );
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const projectSlugs = await getProjectSlugs();

    const staticRoutes: MetadataRoute.Sitemap = [
        { url: baseUrl, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
        { url: `${baseUrl}/projects`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
        { url: `${baseUrl}/contact`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
        { url: `${baseUrl}/privacy`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
    ];

    const projectsWithImages = await Promise.all(
        projectSlugs.map(async (slug) => {
            const project = await fetchProjectBySlug(slug);
            return { slug, images: project?.images ?? [] };
        })
    );

    const projectEntries: MetadataRoute.Sitemap = projectsWithImages.map(({ slug, images }) => {
        const entry: MetadataRoute.Sitemap[number] = {
            url: `${baseUrl}/projects/${slug}`,
            lastModified: new Date(),
            changeFrequency: 'monthly' as const,
            priority: 0.8,
        };
        if (images.length) {
            entry.images = toAbsoluteImageUrls(images);
        }
        return entry;
    });

    return [...staticRoutes, ...projectEntries];
}
