import {IndexedMap, Locale} from '../types/i18n';
import en from './en';
import ar from './ar';

export const fallback = 'en';

export const localeMap: IndexedMap<Locale> = {
  en: {
    locale: 'en',
    isRTL: false,
    messages: en,
  },
  ar: {
    locale: 'ar',
    isRTL: true,
    messages: ar,
  },
};

export const defaultLocale = localeMap[fallback];
