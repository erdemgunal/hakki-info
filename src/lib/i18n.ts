export const LOCALES = ['en', 'tr'] as const;
export type Locale = (typeof LOCALES)[number];

export const LOCALE_PATH: Record<Locale, string> = {
    en: '/',
    tr: '/tr',
};

export const LOCALE_TAG: Record<Locale, string> = {
    en: 'en-US',
    tr: 'tr-TR',
};

export function otherLocale(locale: Locale): Locale {
    return locale === 'en' ? 'tr' : 'en';
}

export interface Dictionary {
    meta: { title: string; description: string };
    languageName: string;
    sections: {
        about: string;
        projects: string;
        experience: string;
        education: string;
        languages: string;
        skills: string;
        contact: string;
    };
    project: {
        problem: string;
        solution: string;
        result: string;
        stack: string;
        role: string;
        site: string;
        source: string;
    };
    skills: { soft: string };
    contact: { email: string; location: string; elsewhere: string };
    resume: string;
    privacy: string;
    backToHome: string;
    lastUpdated: string;
    analytics: {
        label: string;
        notice: string;
        allow: string;
        deny: string;
        details: string;
        turnOn: string;
        turnOff: string;
    };
}

export const DICTIONARIES: Record<Locale, Dictionary> = {
    en: {
        meta: {
            title: 'Hakkı Erdem - Physics Student & Software Developer',
            description:
                'Personal website of Hakkı Erdem, a physics student at Marmara University who builds software: projects, experience and skills.',
        },
        languageName: 'english',
        sections: {
            about: 'about',
            projects: 'projects',
            experience: 'experience',
            education: 'education',
            languages: 'languages',
            skills: 'skills',
            contact: 'contact',
        },
        project: {
            problem: 'Problem',
            solution: 'Solution',
            result: 'Result',
            stack: 'Stack',
            role: 'Role',
            site: 'site',
            source: 'source',
        },
        skills: { soft: 'Soft skills' },
        contact: { email: 'Email', location: 'Location', elsewhere: 'Elsewhere' },
        resume: 'cv',
        privacy: 'privacy',
        backToHome: 'back to home',
        lastUpdated: 'Last updated',
        analytics: {
            label: 'Analytics choice',
            notice: 'This site can use Google Analytics to see how visitors find it. Nothing is loaded and no cookies are set unless you allow it.',
            allow: 'allow',
            deny: 'no thanks',
            details: 'details',
            turnOn: 'turn on analytics',
            turnOff: 'turn off analytics',
        },
    },
    tr: {
        meta: {
            title: 'Hakkı Erdem - Fizik Öğrencisi ve Yazılım Geliştirici',
            description:
                'Marmara Üniversitesi\'nde yazılım geliştiren fizik öğrencisi Hakkı Erdem\'in kişisel sitesi: projeler, deneyim ve yetenekler.',
        },
        languageName: 'türkçe',
        sections: {
            about: 'hakkında',
            projects: 'projeler',
            experience: 'deneyim',
            education: 'eğitim',
            languages: 'diller',
            skills: 'yetenekler',
            contact: 'iletişim',
        },
        project: {
            problem: 'Problem',
            solution: 'Çözüm',
            result: 'Sonuç',
            stack: 'Teknolojiler',
            role: 'Rol',
            site: 'site',
            source: 'kaynak kod',
        },
        skills: { soft: 'Kişisel yetenekler' },
        contact: { email: 'E-posta', location: 'Konum', elsewhere: 'Diğer' },
        resume: 'cv',
        privacy: 'gizlilik',
        backToHome: 'ana sayfaya dön',
        lastUpdated: 'Son güncelleme',
        analytics: {
            label: 'Analitik tercihi',
            notice: 'Bu site, ziyaretçilerin siteyi nasıl bulduğunu görmek için Google Analytics kullanabilir. İzin vermezsen hiçbir şey yüklenmez ve çerez kullanılmaz.',
            allow: 'izin ver',
            deny: 'hayır, teşekkürler',
            details: 'ayrıntılar',
            turnOn: 'analitiği aç',
            turnOff: 'analitiği kapat',
        },
    },
};