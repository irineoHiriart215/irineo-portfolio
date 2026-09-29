import React, { createContext, useContext, useState } from 'react';
import { content } from './index';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem('language') || 'es';
  });

  const changeLang = (newLang) => {
    setLang(newLang);
    localStorage.setItem('language', newLang);
  };

  return React.createElement(
    LanguageContext.Provider,
    { value: { lang, changeLang } },
    children
  );
}

export const useLanguage = () => {
  return useContext(LanguageContext);
};

export const useLang = () => {
  const { lang } = useLanguage();
  return lang;
};

export const useContent = () => {
  const { lang } = useLanguage();
  return content[lang];
};