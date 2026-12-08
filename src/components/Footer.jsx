import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { profile } from '../data/profile';
import SocialLinks from './SocialLinks';
import './Footer.css';

const Footer = () => {
    const { t } = useLanguage();
    const currentYear = new Date().getFullYear();

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-logo">
                        {profile.brand.prefix}
                        <span className="logo-accent">{profile.brand.suffix}</span>
                    </div>

                    <p className="footer-tagline">{t.footer.tagline}</p>

                    <nav className="footer-links" aria-label="Legal navigation">
                        <Link to="/mentions-legales" onClick={scrollToTop} className="footer-link">
                            {t.footer.legal}
                        </Link>
                        <Link
                            to="/politique-confidentialite"
                            onClick={scrollToTop}
                            className="footer-link"
                        >
                            {t.footer.privacy}
                        </Link>
                    </nav>

                    <div className="footer-bottom">
                        <div className="copyright">
                            &copy; {currentYear} {t.footer.copyright}. {t.footer.rights}
                        </div>

                        <SocialLinks
                            className="footer-socials"
                            linkClassName="footer-social-link"
                            iconSize={20}
                        />
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
