'use client';

import React, { createContext, useContext, useState, ReactNode, useMemo, useEffect } from 'react';
import { Locale, Translation, translations } from '@/lib/i18n';

type TranslationContextType = {
  language: Locale;
  t: Translation;
  setLanguage: (language: Locale) => void;
};

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

export const TranslationProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Locale>('en-US');

  useEffect(() => {
    const storedLang = localStorage.getItem('ritmaz-lang') as Locale;
    if (storedLang && translations[storedLang]) {
      setLanguageState(storedLang);
    }
  }, []);

  const setLanguage = (lang: Locale) => {
    localStorage.setItem('ritmaz-lang', lang);
    setLanguageState(lang);
  };

  const t = useMemo(() => translations[language], [language]);

  return (
    <TranslationContext.Provider value={{ language, t, setLanguage }}>
      {children}
    </TranslationContext.Provider>
  );
};

export const useTranslation = () => {
  const context = useContext(TranslationContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within a TranslationProvider');
  }
  return context;
};
