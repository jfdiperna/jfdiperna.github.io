import type { Locale } from '../i18n/utils';

export interface Experience {
    position: string;
    company: string;
    employmentType: string;
    startDate: string;
    endDate: string;
    location: string;
    description: string;
    highlights?: string[];
}

export interface Education {
    institution: string;
    level: string;
    title: string;
    startYear: string;
    endYear: string;
    grade?: string;
}

export interface Technology {
    name: string;
}

export interface About {
    paragraphs: string[];
}

export interface Language {
    name: string;
    level: string;
}

export interface Link {
    label: string;
    url: string;
    displayText: string;
    download?: boolean;
}

export interface LocaleData {
    about: About;
    experiences: Experience[];
    education: Education[];
    technologies: Technology[];
    languages: Language[];
    links: Link[];
}

// Bundled at build time; nothing under src/data is published as a static file.
const files = import.meta.glob<unknown>('../data/*/*.json', {
    eager: true,
    import: 'default',
});

function read<T>(locale: Locale, name: keyof LocaleData): T {
    const data = files[`../data/${locale}/${name}.json`];
    if (!data) throw new Error(`Missing data file: src/data/${locale}/${name}.json`);
    return data as T;
}

export function loadLocaleData(locale: Locale): LocaleData {
    return {
        about: read<About>(locale, 'about'),
        experiences: read<Experience[]>(locale, 'experiences'),
        education: read<Education[]>(locale, 'education'),
        technologies: read<Technology[]>(locale, 'technologies'),
        languages: read<Language[]>(locale, 'languages'),
        links: read<Link[]>(locale, 'links'),
    };
}
