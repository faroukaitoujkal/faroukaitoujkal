import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const NotFound = () => {
    const { t } = useLanguage();

    useEffect(() => {
        window.scrollTo(0, 0);
        document.title = t.seo.notFoundTitle;

        const robotsMeta = document.querySelector('meta[name="robots"]');
        const previousRobots = robotsMeta?.getAttribute('content');
        if (robotsMeta) {
            robotsMeta.setAttribute('content', 'noindex, follow');
        }

        return () => {
            if (robotsMeta && previousRobots) {
                robotsMeta.setAttribute('content', previousRobots);
            }
        };
    }, [t.seo.notFoundTitle]);

    return (
        <div className="app-container">
            <Navbar />
            <main id="main-content" tabIndex={-1} className="not-found-main">
                <div className="container not-found-container">
                    <p className="not-found-code" aria-hidden="true">
                        404
                    </p>
                    <h1 className="not-found-title">404 — {t.notFound.title}</h1>
                    <p className="not-found-message">{t.notFound.message}</p>
                    <Link to="/" className="btn btn-primary">
                        <Home size={18} aria-hidden="true" />
                        <span>{t.notFound.back}</span>
                    </Link>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default NotFound;
