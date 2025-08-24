
"use client";

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import en from '@/locales/en.json';
import es from '@/locales/es.json';

export type Language = 'en' | 'es';

type Translations = typeof en;

const translations: Record<Language, Translations> = { en, es };

interface I18nContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: keyof Translations) => string;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export const I18nProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    // Persist language setting
    const savedLanguage = localStorage.getItem('shipshape_language') as Language;
    if (savedLanguage && ['en', 'es'].includes(savedLanguage)) {
      setLanguage(savedLanguage);
    }
  }, []);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('shipshape_language', lang);
  };

  const t = useCallback((key: keyof Translations): string => {
    return translations[language][key] || translations['en'][key] || key;
  }, [language]);

  return (
    <I18nContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useI18n = () => {
  const context = useContext(I18nContext);
  if (context === undefined) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
};
