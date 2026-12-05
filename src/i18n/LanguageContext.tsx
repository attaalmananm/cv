import React, { createContext, useContext, useEffect, useState } from 'react';
import { content, type Content, type Lang } from './content';

interface LanguageCtx {
  lang: Lang;
  c: Content;
  toggle: () => void;
}

const LanguageContext = createContext<LanguageCtx>({
  lang: 'ar',
  c: content.ar,
  toggle: () => {},
});

export const useLanguage = () => useContext(LanguageContext);

const setMeta = (selector: string, attr: string, value: string) => {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      return localStorage.getItem('lang') === 'en' ? 'en' : 'ar';
    } catch {
      return 'ar';
    }
  });

  const c = content[lang];

  useEffect(() => {
    try {
      localStorage.setItem('lang', lang);
    } catch { /* private mode */ }

    document.documentElement.lang = lang;
    document.documentElement.dir = c.dir;

    setMeta('meta[name="description"]', 'content', c.meta.description);
    setMeta('meta[name="title"]', 'content', c.meta.title);
    setMeta('meta[property="og:title"]', 'content', c.meta.title);
    setMeta('meta[property="og:description"]', 'content', c.meta.description);
    setMeta('meta[property="og:locale"]', 'content', c.locale);
    setMeta('meta[property="twitter:title"]', 'content', c.meta.title);
    setMeta('meta[property="twitter:description"]', 'content', c.meta.description);

    const ld = document.head.querySelector('script[type="application/ld+json"]');
    if (ld) {
      ld.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: c.meta.jsonldName,
        jobTitle: c.meta.jsonldJobTitle,
        url: 'https://attaalmanan.com',
        image: 'https://attaalmanan.com/og-image.jpg',
        address: {
          '@type': 'PostalAddress',
          addressLocality: c.meta.jsonldLocality,
          addressCountry: 'SA',
        },
        description: c.meta.jsonldDescription,
        sameAs: ['https://wa.me/966598089498'],
      });
    }
  }, [lang, c]);

  const toggle = () => setLang(prev => (prev === 'ar' ? 'en' : 'ar'));

  return (
    <LanguageContext.Provider value={{ lang, c, toggle }}>
      {children}
    </LanguageContext.Provider>
  );
};
