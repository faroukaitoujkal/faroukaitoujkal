import React, { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const NotFound = () => {
    const { t, language } = useLanguage();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const content = {
        en: {
            title: "404 - Page Not Found",
            message: "The page you are looking for doesn't exist or has been moved.",
            back: "Back to Home"
        },
        fr: {
            title: "404 - Page Introuvable",
            message: "La page que vous recherchez n'existe pas ou a été déplacée.",
            back: "Retour à l'accueil"
        }
    };

    const text = content[language] || content.en;

    return (
        <div className="app-container">
            <Navbar />
            <main id="main-content" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '80px', paddingBottom: '40px' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <h1 style={{ fontSize: '4rem', marginBottom: '1rem', color: 'var(--accent-primary)' }}>404</h1>
                    <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>{text.title}</h2>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>{text.message}</p>
                    <Link to="/" className="btn btn-primary">
                        <Home size={18} aria-hidden="true" />
                        <span>{text.back}</span>
                    </Link>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default NotFound;
