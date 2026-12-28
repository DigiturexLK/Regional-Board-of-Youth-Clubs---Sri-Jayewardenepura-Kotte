import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { fill } from '../shared/rules';
import { SINHALA } from './sinhala';

type Language = 'en' | 'si';
const STORAGE_KEY = 'language';

function savedLanguage(): Language {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'si' ? 'si' : 'en';
  } catch {
    // The browser blocks storage: start in English.
    return 'en';
  }
}

interface LanguageValue {
  language: Language;
  /** The text in the chosen language. Text with no translation stays in English. */
  t: typeof fill;
  setLanguage: (language: Language) => void;
}

const LanguageContext = createContext<LanguageValue | null>(null);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>(savedLanguage);

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Not remembered, but it still works for this visit.
    }
  }, []);

  const value = useMemo<LanguageValue>(
    () => ({
      language,
      t: (text, values) => fill((language === 'si' && SINHALA[text]) || text, values),
      setLanguage,
    }),
    [language, setLanguage]
  );

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = value.t('Regional Board of Youth Clubs Website');
  }, [language, value]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage(): LanguageValue {
  const value = useContext(LanguageContext);
  if (!value) throw new Error('useLanguage needs a LanguageProvider around it.');
  return value;
}
