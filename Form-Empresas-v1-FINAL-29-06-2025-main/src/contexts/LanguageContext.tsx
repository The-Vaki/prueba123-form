import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'es' | 'zh' | 'hi' | 'ar' | 'fr' | 'pt' | 'de' | 'ko' | 'ja';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, params?: Record<string, string | number>, options?: { returnObjects?: boolean }) => string | string[];
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = 'app-language';

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('en');
  const [translations, setTranslations] = useState<Record<string, any>>({});

  const isRTL = language === 'ar';

  useEffect(() => {
    // Load saved language or detect browser language
    const savedLanguage = localStorage.getItem(STORAGE_KEY) as Language;
    if (savedLanguage) {
      setLanguageState(savedLanguage);
    } else {
      const browserLang = navigator.language.split('-')[0] as Language;
      const supportedLanguages: Language[] = ['en', 'es', 'zh', 'hi', 'ar', 'fr', 'pt', 'de', 'ko', 'ja'];
      if (supportedLanguages.includes(browserLang)) {
        setLanguageState(browserLang);
      }
    }
  }, []);

  useEffect(() => {
    // Load translation file for current language
    const loadTranslations = async () => {
      try {
        const module = await import(`../locales/${language}.json`);
        setTranslations(module.default);
      } catch (error) {
        console.error(`Failed to load translations for ${language}:`, error);
        // Fallback to English
        if (language !== 'en') {
          try {
            const fallbackModule = await import('../locales/en.json');
            setTranslations(fallbackModule.default);
          } catch (fallbackError) {
            console.error('Failed to load fallback translations:', fallbackError);
          }
        }
      }
    };

    loadTranslations();
  }, [language]);

  useEffect(() => {
    // Update document direction for RTL languages
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language, isRTL]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem(STORAGE_KEY, lang);
  };

  const t = (key: string, params?: Record<string, string | number>, options?: { returnObjects?: boolean }): string | string[] => {
    const keys = key.split('.');
    let value = translations;

    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        console.warn(`Translation key not found: ${key}`);
        return options?.returnObjects ? [] : key;
      }
    }

    // If returnObjects is true and value is an array, return it directly
    if (options?.returnObjects && Array.isArray(value)) {
      return value;
    }

    // If returnObjects is true but value is not an array, return empty array
    if (options?.returnObjects) {
      return [];
    }

    let result = typeof value === 'string' ? value : key;

    // Replace parameters
    if (params) {
      Object.entries(params).forEach(([param, val]) => {
        result = result.replace(new RegExp(`{{${param}}}`, 'g'), String(val));
      });
    }

    return result;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
};