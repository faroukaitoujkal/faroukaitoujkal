import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Footer from './components/Footer';

const About = lazy(() => import('./components/About'));
const Skills = lazy(() => import('./components/Skills'));
const Projects = lazy(() => import('./components/Projects'));
const Experience = lazy(() => import('./components/Experience'));
const Contact = lazy(() => import('./components/Contact'));

const MentionsLegales = lazy(() => import('./pages/MentionsLegales'));
const PolitiqueConfidentialite = lazy(() => import('./pages/PolitiqueConfidentialite'));
const NotFound = lazy(() => import('./pages/NotFound'));

const ScrollManager = () => {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        if (!hash) {
            window.scrollTo(0, 0);
            return undefined;
        }

        const targetId = hash.slice(1);
        let attempts = 0;
        let timerId = null;

        const scrollToTarget = () => {
            const element = document.getElementById(targetId);
            if (element) {
                window.scrollTo({
                    top: targetId === 'home' ? 0 : element.offsetTop - 72,
                    behavior: 'smooth',
                });
                return;
            }
            if (attempts < 20) {
                attempts += 1;
                timerId = window.setTimeout(scrollToTarget, 60);
            }
        };

        timerId = window.setTimeout(scrollToTarget, 40);
        return () => window.clearTimeout(timerId);
    }, [pathname, hash]);

    return null;
};

const MainContent = () => (
    <>
        <Navbar />
        <main id="main-content" tabIndex={-1}>
            <Hero />
            <Suspense fallback={null}>
                <About />
                <Skills />
                <Projects />
                <Experience />
                <Contact />
            </Suspense>
        </main>
        <Footer />
    </>
);

const AppShell = () => {
    const { t } = useLanguage();

    return (
        <div className="app-container">
            <a href="#main-content" className="skip-link">
                {t.a11y.skipToContent}
            </a>
            <Router>
                <ScrollManager />
                <Suspense
                    fallback={
                        <div className="page-loading-fallback" role="status">
                            {t.a11y.loading}
                        </div>
                    }
                >
                    <Routes>
                        <Route path="/" element={<MainContent />} />
                        <Route path="/mentions-legales" element={<MentionsLegales />} />
                        <Route
                            path="/politique-confidentialite"
                            element={<PolitiqueConfidentialite />}
                        />
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </Suspense>
            </Router>
        </div>
    );
};

function App() {
    const isLocalHost =
        typeof window !== 'undefined' &&
        (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

    return (
        <MotionConfig reducedMotion="user">
            <LanguageProvider>
                <ThemeProvider>
                    <AppShell />
                    {!isLocalHost && <Analytics />}
                </ThemeProvider>
            </LanguageProvider>
        </MotionConfig>
    );
}

export default App;
