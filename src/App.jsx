import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

const MentionsLegales = lazy(() => import('./pages/MentionsLegales'));
const PolitiqueConfidentialite = lazy(() => import('./pages/PolitiqueConfidentialite'));
const NotFound = lazy(() => import('./pages/NotFound'));

const ScrollManager = () => {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        if (hash) {
            const targetId = hash.slice(1);
            const scrollTimer = window.setTimeout(() => {
                const element = document.getElementById(targetId);
                if (element) {
                    window.scrollTo({
                        top: targetId === 'home' ? 0 : element.offsetTop - 72,
                        behavior: 'smooth',
                    });
                }
            }, 50);
            return () => window.clearTimeout(scrollTimer);
        }

        window.scrollTo(0, 0);
        return undefined;
    }, [pathname, hash]);

    return null;
};

const MainContent = () => (
    <>
        <Navbar />
        <main id="main-content" tabIndex={-1}>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Contact />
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
    return (
        <MotionConfig reducedMotion="user">
            <LanguageProvider>
                <ThemeProvider>
                    <AppShell />
                    <Analytics />
                </ThemeProvider>
            </LanguageProvider>
        </MotionConfig>
    );
}

export default App;
