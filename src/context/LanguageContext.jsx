import React, { createContext, useContext, useState, useEffect } from 'react';
import { locales } from '../locales';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState(() => {
        const savedLang = localStorage.getItem('portfolio-language');
        if (savedLang === 'en' || savedLang === 'fr') {
            return savedLang;
        }
        const userLang = navigator.language || navigator.userLanguage;
        return userLang && userLang.startsWith('fr') ? 'fr' : 'en';
    });

    const t = locales[language] || locales.en;

    useEffect(() => {
        localStorage.setItem('portfolio-language', language);
        document.documentElement.lang = language;
        document.title = t.seo.title;

        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription) {
            metaDescription.setAttribute('content', t.seo.description);
        }
    }, [language, t.seo.title, t.seo.description]);

    const toggleLanguage = () => {
        setLanguage((prev) => (prev === 'en' ? 'fr' : 'en'));
    };

    return (
        <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);
