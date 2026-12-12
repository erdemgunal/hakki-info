import Image from 'next/image';
import Link from 'next/link';
import seo from '@/config/seo.json';
import { getProjects, getResume, type ProjectData, type ResumeData } from '@/lib/content';
import { DICTIONARIES, LOCALE_PATH, otherLocale, type Dictionary, type Locale } from '@/lib/i18n';
import { BulletText } from './BulletText';
import { SiteFooter } from './SiteFooter';

type SectionKey = keyof Dictionary['sections'];

/** Sections in page order; the nav links to the same ids. */
const NAV_SECTIONS: SectionKey[] = ['about', 'projects', 'experience', 'skills', 'contact'];

/**
 * The whole site on one page: plain HTML in document flow, no fixed or sticky elements.
 * Server component, so the page ships almost no JavaScript.
 */
export async function HomePage({ locale }: { locale: Locale }) {
    const t = DICTIONARIES[locale];
    const [resume, projects] = await Promise.all([getResume(locale), getProjects(locale)]);
    const alternate = otherLocale(locale);

    return (
        <>
            <header className="site-header">
                <p className="lang-switch">
                    {/* Each language has its own root layout, so this link does a full page load. */}
                    <Link href={LOCALE_PATH[alternate]} hrefLang={alternate} lang={alternate}>
                        {DICTIONARIES[alternate].languageName}
                    </Link>
                </p>
                <h1>{resume.hero.name}</h1>
                <p className="tagline">{resume.hero.title}</p>
                <nav aria-label="Sections">
                    {NAV_SECTIONS.map((key, index) => (
                        <span key={key}>
                            {index > 0 && <span className="sep" aria-hidden="true"> | </span>}
                            <a href={`#${key}`}>{t.sections[key]}</a>
                        </span>
                    ))}
                </nav>
            </header>

            <hr />

            <main id="main-content">
                <AboutSection id="about" title={t.sections.about} resume={resume} />
                <ProjectsSection id="projects" t={t} projects={projects} />
                <ExperienceSection id="experience" t={t} resume={resume} />
                <SkillsSection id="skills" t={t} resume={resume} />
                <ContactSection id="contact" t={t} resume={resume} />
            </main>

            <SiteFooter locale={locale} name={seo.siteName} viewsPath={LOCALE_PATH[locale]} />
        </>
    );
}

function AboutSection({ id, title, resume }: { id: string; title: string; resume: ResumeData }) {
    const { hero, about } = resume;
    return (
        <section id={id} aria-labelledby={`${id}-heading`}>
            <h2 id={`${id}-heading`}>{title}</h2>
            <Image
                src={hero.profileImage}
                alt={hero.name}
                width={112}
                height={112}
                className="portrait"
                priority
            />
            <p>{about.description}</p>
            <BulletText content={about.highlights} />
        </section>
    );
}

function ProjectsSection({ id, t, projects }: { id: string; t: Dictionary; projects: ProjectData[] }) {
    return (
        <section id={id} aria-labelledby={`${id}-heading`}>
            <h2 id={`${id}-heading`}>{t.sections.projects}</h2>
            <ul className="toc">
                {projects.map((project) => (
                    <li key={project.slug}>
                        <a href={`#${project.slug}`}>{project.title}</a> <span className="muted">({project.year})</span>
                    </li>
                ))}
            </ul>
            {projects.map((project) => (
                <ProjectEntry key={project.slug} t={t} project={project} />
            ))}
        </section>
    );
}

function ProjectEntry({ t, project }: { t: Dictionary; project: ProjectData }) {
    const { links } = project;
    return (
        <article id={project.slug} className="project">
            <h3>{project.title}</h3>
            <p className="muted">
                {project.year} · {project.label}
                {project.role && (
                    <>
                        {' · '}
                        {t.project.role}: {project.role}
                    </>
                )}
            </p>
            <p>{project.description}</p>

            <h4>{t.project.problem}</h4>
            <BulletText content={project.problem} />
            <h4>{t.project.solution}</h4>
            <BulletText content={project.solution} />
            <h4>{t.project.result}</h4>
            <BulletText content={project.result} />

            <p>
                <span className="muted">{t.project.stack}:</span> {project.techStack.join(', ')}
            </p>
            {(links.live || links.github) && (
                <p>
                    {links.live && (
                        <>
                            [<a href={links.live} target="_blank" rel="noopener noreferrer" data-umami-event="project-live" data-umami-event-slug={project.slug}>{t.project.site}</a>]
                        </>
                    )}
                    {links.live && links.github && ' '}
                    {links.github && (
                        <>
                            [<a href={links.github} target="_blank" rel="noopener noreferrer" data-umami-event="project-source" data-umami-event-slug={project.slug}>{t.project.source}</a>]
                        </>
                    )}
                </p>
            )}
        </article>
    );
}

/** Groups consecutive roles held in the same organization under one entry. */
function groupByOrganization(items: NonNullable<ResumeData['community']>['items']) {
    const groups: Array<{ title: string; roles: typeof items }> = [];
    for (const item of items) {
        const last = groups.at(-1);
        if (last && last.title === item.title) last.roles.push(item);
        else groups.push({ title: item.title, roles: [item] });
    }
    return groups;
}

function ExperienceSection({ id, t, resume }: { id: string; t: Dictionary; resume: ResumeData }) {
    const groups = groupByOrganization(resume.community?.items ?? []);
    return (
        <section id={id} aria-labelledby={`${id}-heading`}>
            <h2 id={`${id}-heading`}>{t.sections.experience}</h2>
            <ul>
                {groups.map((group) => (
                    <li key={group.title}>
                        <strong>{group.title}</strong>
                        <ul>
                            {group.roles.map((role) => (
                                <li key={`${role.description}-${role.period}`}>
                                    {role.description}
                                    {role.period && <span className="muted"> ({role.period})</span>}
                                </li>
                            ))}
                        </ul>
                    </li>
                ))}
            </ul>

            <h3>{t.sections.education}</h3>
            <ul>
                {resume.education.items.map((edu) => (
                    <li key={`${edu.school}-${edu.degree}`}>
                        {edu.degree}, {edu.school} <span className="muted">({edu.start} – {edu.end})</span>
                    </li>
                ))}
            </ul>

            <h3>{t.sections.languages}</h3>
            <ul>
                {resume.languages.items.map((language) => (
                    <li key={language.name}>
                        {language.name} <span className="muted">– {language.level}</span>
                    </li>
                ))}
            </ul>
        </section>
    );
}

function SkillsSection({ id, t, resume }: { id: string; t: Dictionary; resume: ResumeData }) {
    const { technical, soft } = resume.skills;
    return (
        <section id={id} aria-labelledby={`${id}-heading`}>
            <h2 id={`${id}-heading`}>{t.sections.skills}</h2>
            <ul>
                {technical.map((category) => (
                    <li key={category.name}>
                        <strong>{category.name}:</strong> {category.skills.map((skill) => skill.name).join(', ')}
                    </li>
                ))}
                <li>
                    <strong>{t.skills.soft}:</strong> {soft.map((skill) => skill.name).join(', ')}
                </li>
            </ul>
        </section>
    );
}

function ContactSection({ id, t, resume }: { id: string; t: Dictionary; resume: ResumeData }) {
    const { hero, social = [] } = resume;
    const elsewhere = social.filter((item) => !item.url.startsWith('mailto:'));
    return (
        <section id={id} aria-labelledby={`${id}-heading`}>
            <h2 id={`${id}-heading`}>{t.sections.contact}</h2>
            <ul>
                <li>
                    {t.contact.email}:{' '}
                    <a href={`mailto:${hero.email}`} data-umami-event="contact-email">
                        {hero.email}
                    </a>
                </li>
                <li>
                    {t.contact.location}: {hero.location}
                </li>
                {elsewhere.map((item) => (
                    <li key={item.name}>
                        {item.name}:{' '}
                        <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-umami-event="social-click"
                            data-umami-event-platform={item.name}
                        >
                            {item.url.replace(/^https?:\/\//, '')}
                        </a>
                    </li>
                ))}
            </ul>
        </section>
    );
}
