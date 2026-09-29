import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Analytics } from '@vercel/analytics/react';

const MentionsLegales = lazy(() => import('./pages/MentionsLegales'));
const PolitiqueConfidentialite = lazy(() => import('./pages/PolitiqueConfidentialite'));
const NotFound = lazy(() => import('./pages/NotFound'));

const MainContent = () => (
    <>
        <Navbar />
        <main id="main-content">
            <Hero />
            <Experience />
            <Skills />
            <Projects />
            <Contact />
        </main>
        <Footer />
    </>
);

function App() {
    React.useEffect(() => {
        if ('scrollRestoration' in window.history) {
            window.history.scrollRestoration = 'manual';
        }
        window.scrollTo(0, 0);
    }, []);

    return (
        <LanguageProvider>
            <ThemeProvider>
                <div className="app-container">
                    <a href="#main-content" className="skip-link">Aller au contenu principal / Skip to main content</a>
                    <Router>
                        <Suspense fallback={<div style={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>Loading...</div>}>
                            <Routes>
                                <Route path="/" element={<MainContent />} />
                                <Route path="/mentions-legales" element={<MentionsLegales />} />
                                <Route path="/politique-confidentialite" element={<PolitiqueConfidentialite />} />
                                <Route path="*" element={<NotFound />} />
                            </Routes>
                        </Suspense>
                    </Router>
                </div>
                <Analytics />
            </ThemeProvider>
        </LanguageProvider>
    );
}

export default App;
