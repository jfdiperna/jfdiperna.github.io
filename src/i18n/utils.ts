import en from './locales/en.json';
import es from './locales/es.json';
import it from './locales/it.json';

export const languages = {
    en: 'English',
    es: 'Español',
    it: 'Italiano',
};

export const defaultLang = 'en';

// English is the reference shape; other locales must provide the same keys.
type Messages = typeof en;
export const translations: Record<'en' | 'es' | 'it', Messages> = { en, es, it };

export type Locale = keyof typeof translations;

export const locales = Object.keys(translations) as Locale[];

export const ogLocales: Record<Locale, string> = {
    en: 'en_US',
    es: 'es_ES',
    it: 'it_IT',
};

/** Dotted paths to every string in the messages, e.g. "hero.greeting". */
type DotPath<T> = {
    [K in keyof T & string]: T[K] extends string ? K : `${K}.${DotPath<T[K]>}`;
}[keyof T & string];

export type TranslationKey = DotPath<Messages>;

function isLocale(value: string | undefined): value is Locale {
    return value !== undefined && value in translations;
}

export function getLangFromUrl(url: URL): Locale {
    const [, lang] = url.pathname.split('/');
    return isLocale(lang) ? lang : defaultLang;
}

export function useTranslations(lang: Locale) {
    return function t(key: TranslationKey): string {
        let value: unknown = translations[lang];

        for (const k of key.split('.')) {
            if (value && typeof value === 'object' && k in value) {
                value = (value as Record<string, unknown>)[k];
            } else {
                return key; // Return key if translation not found
            }
        }

        return typeof value === 'string' ? value : key;
    };
}

export function getRouteFromUrl(url: URL): string {
    const parts = url.pathname.split('/');

    if (isLocale(parts[1])) {
        return '/' + parts.slice(2).join('/');
    }

    return url.pathname;
}

export function translatePath(path: string, targetLang: Locale): string {
    const normalized = path.startsWith('/') ? path : `/${path}`;
    if (targetLang === defaultLang) {
        return normalized;
    }
    return `/${targetLang}${normalized}`;
}
