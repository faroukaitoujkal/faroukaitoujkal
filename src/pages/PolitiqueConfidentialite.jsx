import React, { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const PolitiqueConfidentialite = () => {
    const { t } = useLanguage();

    useEffect(() => {
        window.scrollTo(0, 0);
        document.title = t.seo.privacyTitle;
    }, [t.seo.privacyTitle]);

    return (
        <div className="legal-page">
            <Navbar />
            <main id="main-content" tabIndex={-1} className="container legal-main">
                <div className="legal-content-card">
                    <div className="legal-content">
                        <h1>{t.privacyPage.title}</h1>
                        {t.privacyPage.sections.map((section, index) => (
                            <section key={index}>
                                <h2>{section.title}</h2>
                                <p>{section.content}</p>
                            </section>
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default PolitiqueConfidentialite;
