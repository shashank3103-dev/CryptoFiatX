export type SupportedLanguage = 'en' | 'ar';
export type IndexedMap<T> = {[key: string]: T};

export interface Locale {
  locale: SupportedLanguage;
  isRTL: boolean;
  messages: IndexedMap<string>;
}

export type I18nState = {
  locale: Locale;
};
