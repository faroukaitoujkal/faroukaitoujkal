import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../utils/translations';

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

    useEffect(() => {
        localStorage.setItem('portfolio-language', language);
        document.documentElement.lang = language;
        
        document.title = language === 'fr' 
            ? "Ait Oujkal Farouk | Développeur Logiciel & Full-Stack" 
            : "Ait Oujkal Farouk | Software Developer & Full-Stack Developer";
            
        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription) {
            metaDescription.setAttribute("content", language === 'fr'
                ? "Portfolio de Ait Oujkal Farouk, Développeur Logiciel basé à Bruxelles. Spécialisé en applications web, APIs et architecture (React, Node.js, C#, Java)."
                : "Portfolio of Ait Oujkal Farouk, Software Developer based in Brussels. Specializing in web applications, APIs and architecture (React, Node.js, C#, Java).");
        }
    }, [language]);

    const toggleLanguage = () => {
        setLanguage((prev) => (prev === 'en' ? 'fr' : 'en'));
    };

    const t = translations[language] || translations.en;

    return (
        <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);

