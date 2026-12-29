import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Menu, X, Sun, Moon, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { profile } from '../data/profile';
import './Navbar.css';

const Navbar = ({ sections = ['home', ...profile.navSections] }) => {
    const { t, language, toggleLanguage } = useLanguage();
    const { isDark, toggleTheme } = useTheme();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState(sections[0] || 'home');
    const mobileToggleRef = useRef(null);
    const firstMobileLinkRef = useRef(null);

    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);

            if (location.pathname !== '/') {
                return;
            }

            const scrollPosition = window.scrollY + 120;
            const atBottom =
                window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;

            if (atBottom && sections.length > 0) {
                setActiveSection(sections[sections.length - 1]);
                return;
            }

            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const top = element.offsetTop;
                    const height = element.offsetHeight;
                    if (scrollPosition >= top && scrollPosition < top + height) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [location.pathname, sections]);

    useEffect(() => {
        if (!isMobileMenuOpen) {
            document.body.style.overflow = '';
            return undefined;
        }

        document.body.style.overflow = 'hidden';
        const focusTimer = window.setTimeout(() => {
            firstMobileLinkRef.current?.focus();
        }, 40);

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setIsMobileMenuOpen(false);
                mobileToggleRef.current?.focus();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            document.body.style.overflow = '';
            window.clearTimeout(focusTimer);
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [isMobileMenuOpen]);

    const scrollTo = useCallback(
        (id) => {
            setIsMobileMenuOpen(false);

            const targetUrl = id === 'home' ? '/' : `/#${id}`;

            if (location.pathname !== '/') {
                navigate(targetUrl);
                return;
            }

            if (`${window.location.pathname}${window.location.hash}` !== targetUrl) {
                window.history.replaceState(null, '', targetUrl);
            }

            if (id === 'home') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                return;
            }

            const element = document.getElementById(id);
            if (element) {
                window.scrollTo({
                    top: element.offsetTop - 72,
                    behavior: 'smooth',
                });
            }
        },
        [location.pathname, navigate]
    );

    const navItems = sections.map((id) => ({
        id,
        label: t.nav[id],
    }));

    const langLabel = `${language.toUpperCase()} — ${language === 'fr' ? t.a11y.switchToEn : t.a11y.switchToFr}`;
    const themeLabel = isDark ? t.nav.themeLight : t.nav.themeDark;

    return (
        <header>
            <nav
                className={`navbar ${isScrolled || isMobileMenuOpen ? 'scrolled' : ''}`}
                aria-label={t.a11y.mainNav}
            >
                <div className="container nav-container">
                    <a
                        href="#home"
                        onClick={(e) => {
                            e.preventDefault();
                            scrollTo('home');
                        }}
                        className="nav-logo"
                        aria-label={`${profile.brand.prefix}${profile.brand.suffix} — ${t.a11y.backHome}`}
                    >
                        {profile.brand.prefix}
                        <span className="logo-accent">{profile.brand.suffix}</span>
                    </a>

                    {/* Desktop Nav */}
                    <div className="nav-links">
                        {navItems.map((item) => (
                            <a
                                key={item.id}
                                href={`/#${item.id}`}
                                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                                aria-current={activeSection === item.id ? 'location' : undefined}
                                onClick={(e) => {
                                    e.preventDefault();
                                    scrollTo(item.id);
                                }}
                            >
                                {item.label}
                            </a>
                        ))}

                        {/* Utility Buttons */}
                        <div className="nav-utils">
                            <button
                                type="button"
                                onClick={toggleLanguage}
                                className="icon-btn lang-btn"
                                aria-label={langLabel}
                                title={langLabel}
                            >
                                <Globe size={18} aria-hidden="true" />
                                <span className="lang-code">{language.toUpperCase()}</span>
                            </button>

                            <button
                                type="button"
                                onClick={toggleTheme}
                                className="icon-btn"
                                aria-label={themeLabel}
                                title={themeLabel}
                            >
                                {isDark ? (
                                    <Sun size={18} aria-hidden="true" />
                                ) : (
                                    <Moon size={18} aria-hidden="true" />
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        ref={mobileToggleRef}
                        type="button"
                        className="icon-btn mobile-toggle"
                        onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                        aria-expanded={isMobileMenuOpen}
                        aria-controls="mobile-navigation-drawer"
                        aria-label={isMobileMenuOpen ? t.a11y.closeMenu : t.a11y.openMenu}
                    >
                        {isMobileMenuOpen ? (
                            <X size={24} aria-hidden="true" />
                        ) : (
                            <Menu size={24} aria-hidden="true" />
                        )}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        <motion.div
                            className="mobile-overlay"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsMobileMenuOpen(false)}
                        />
                        <motion.div
                            id="mobile-navigation-drawer"
                            className="mobile-menu"
                            role="dialog"
                            aria-modal="true"
                            aria-label={t.a11y.mobileMenu}
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'tween', duration: 0.25 }}
                        >
                            <div className="mobile-nav-links">
                                {navItems.map((item, idx) => (
                                    <a
                                        key={item.id}
                                        ref={idx === 0 ? firstMobileLinkRef : undefined}
                                        href={`/#${item.id}`}
                                        className={`mobile-link ${activeSection === item.id ? 'active' : ''}`}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            scrollTo(item.id);
                                        }}
                                    >
                                        {item.label}
                                    </a>
                                ))}
                            </div>

                            <div className="mobile-utils">
                                <button
                                    type="button"
                                    onClick={toggleLanguage}
                                    className="icon-btn lang-btn"
                                    aria-label={langLabel}
                                    title={langLabel}
                                >
                                    <Globe size={20} aria-hidden="true" />
                                    <span className="lang-code">{language.toUpperCase()}</span>
                                </button>

                                <button
                                    type="button"
                                    onClick={toggleTheme}
                                    className="icon-btn"
                                    aria-label={themeLabel}
                                    title={themeLabel}
                                >
                                    {isDark ? (
                                        <Sun size={20} aria-hidden="true" />
                                    ) : (
                                        <Moon size={20} aria-hidden="true" />
                                    )}
                                </button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;
