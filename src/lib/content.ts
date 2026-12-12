import fs from 'fs/promises';
import path from 'path';
import matter from 'gray-matter';
import type { Locale } from '@/lib/i18n';

/** Text content that can be written either as a paragraph or as a list of bullet points */
export type TextOrBullets = string | string[];

export interface SocialLink {
    name: string;
    url: string;
    iconKey: string;
}

export interface ResumeData {
    hero: {
        name: string;
        title: string;
        email: string;
        location: string;
        profileImage: string;
        summary: string;
    };
    social?: SocialLink[];
    about: {
        /** Short intro paragraph shown above the highlights */
        description: string;
        /** Optional bullet points shown below the description */
        highlights?: string[];
    };
    education: {
        items: Array<{ degree: string; school: string; start: string; end: string }>;
    };
    languages: {
        items: Array<{ name: string; level: string }>;
    };
    community?: {
        items: Array<{ title: string; description: string; period?: string }>;
    };
    skills: {
        technical: Array<{ name: string; skills: Array<{ name: string }> }>;
        soft: Array<{ name: string }>;
    };
}

export interface ProjectData {
    slug: string;
    title: string;
    description: string;
    problem: TextOrBullets;
    solution: TextOrBullets;
    result: TextOrBullets;
    techStack: string[];
    label: string;
    year: string;
    role?: string;
    links: {
        live: string | null;
        github: string | null;
    };
}

const CONTENT_DIR = path.join(process.cwd(), 'content');
const PROJECTS_DIR = path.join(CONTENT_DIR, 'projects');

/**
 * English content is the source of truth. Other locales live under content/<locale>/
 * and only need the fields they translate; everything else falls back to English.
 */
function localeDir(locale: Locale): string | null {
    return locale === 'en' ? null : path.join(CONTENT_DIR, locale);
}

async function readFrontmatter(filePath: string): Promise<Record<string, unknown> | null> {
    try {
        const file = await fs.readFile(filePath, 'utf-8');
        return matter(file).data;
    } catch (error) {
        if ((error as NodeJS.ErrnoException).code === 'ENOENT') return null;
        throw error;
    }
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Deep-merges a translation over the English base.
 * - Objects merge key by key.
 * - Arrays of objects merge item by item, so a translation can list only the translated
 *   fields of each item (e.g. a category name without repeating its skills).
 * - Any other array or value replaces the base.
 */
export function mergeTranslation<T>(base: T, override: unknown): T {
    if (override === undefined || override === null) return base;

    if (Array.isArray(base) && Array.isArray(override)) {
        if (override.every(isPlainObject)) {
            return base.map((item, index) =>
                index < override.length ? mergeTranslation(item, override[index]) : item,
            ) as T;
        }
        return override as T;
    }

    if (isPlainObject(base) && isPlainObject(override)) {
        const result: Record<string, unknown> = { ...base };
        for (const [key, value] of Object.entries(override)) {
            result[key] = mergeTranslation(base[key], value);
        }
        return result as T;
    }

    return override as T;
}

export async function getResume(locale: Locale): Promise<ResumeData> {
    const base = (await readFrontmatter(path.join(CONTENT_DIR, 'resume.mdx'))) as unknown as ResumeData;
    const dir = localeDir(locale);
    if (!dir) return base;
    return mergeTranslation(base, await readFrontmatter(path.join(dir, 'resume.mdx')));
}

/** Sort key: the last year mentioned, so "2021-2023" sorts as 2023. */
function latestYear(year: string): number {
    const years = year.match(/\d{4}/g)?.map(Number) ?? [];
    return years.length ? Math.max(...years) : 0;
}

export async function getProjects(locale: Locale): Promise<ProjectData[]> {
    const files = (await fs.readdir(PROJECTS_DIR)).filter((f) => f.endsWith('.mdx'));
    const dir = localeDir(locale);

    const projects = await Promise.all(
        files.map(async (file) => {
            const slug = file.replace(/\.mdx$/, '');
            const base = (await readFrontmatter(path.join(PROJECTS_DIR, file))) as unknown as ProjectData;
            const translated = dir
                ? mergeTranslation(base, await readFrontmatter(path.join(dir, 'projects', file)))
                : base;
            // The file name is the anchor id, so it stays stable across languages.
            return { ...translated, slug };
        }),
    );

    return projects.sort(
        (a, b) => latestYear(b.year) - latestYear(a.year) || a.title.localeCompare(b.title),
    );
}

export interface PrivacyContent {
    title: string;
    updated?: string;
    body: string;
}

export async function getPrivacy(): Promise<PrivacyContent> {
    const file = await fs.readFile(path.join(CONTENT_DIR, 'privacy.mdx'), 'utf-8');
    const { data, content } = matter(file);
    // YAML parses unquoted dates (2026-02-27) as Date objects; keep a plain YYYY-MM-DD string.
    const updated = data.updated ? new Date(data.updated).toISOString().slice(0, 10) : undefined;
    return { title: data.title, updated, body: content };
}
