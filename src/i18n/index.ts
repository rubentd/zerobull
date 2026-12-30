import { en } from './en';
import { es, type Dictionary } from './es';

/** Rutas de cada landing por idioma; las usan el menú, el selector de idioma y hreflang. */
export const routes = {
  brand: { es: '/', en: '/en/' },
  content: { es: '/contenido/', en: '/en/content/' },
} as const;
export type Landing = keyof typeof routes;
export type Locale = 'es' | 'en';

/** Normaliza el idioma de la ruta; español si no tiene idioma (por ejemplo, el 404). */
export const toLocale = (locale?: string): Locale => (locale === 'en' ? 'en' : 'es');

/** Devuelve los textos del idioma de la página. */
export const useTexts = (locale?: string): Dictionary => (toLocale(locale) === 'en' ? en : es);
