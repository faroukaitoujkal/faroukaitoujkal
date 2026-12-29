import React from 'react';
import { Download, ArrowRight, FolderKanban, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { profile } from '../data/profile';
import SocialLinks from './SocialLinks';
import './Hero.css';

const Hero = () => {
    const { t } = useLanguage();

    const scrollToSection = (e, id) => {
        e.preventDefault();
        const element = document.getElementById(id);
        if (element) {
            window.scrollTo({
                top: element.offsetTop - 72,
                behavior: 'smooth',
            });
        }
    };

    return (
        <section id="home" className="section hero-section">
            <div className="container hero-container">
                <div className="hero-content">
                    <div className="status-badge" role="status">
                        <span className="status-dot" aria-hidden="true" />
                        <span>{t.hero.status}</span>
                    </div>

                    <span className="greeting">{t.hero.greeting}</span>
                    <h1 className="name">{profile.fullName}</h1>
                    <p className="role-gradient">{t.hero.role}</p>

                    <p className="description">{t.hero.description}</p>

                    <div className="hero-meta-badge">
                        <MapPin size={18} aria-hidden="true" />
                        <span>{t.hero.location}</span>
                    </div>

                    <div className="cta-group">
                        <a
                            href="#projects"
                            className="btn btn-primary hero-btn"
                            onClick={(e) => scrollToSection(e, 'projects')}
                        >
                            <FolderKanban size={18} aria-hidden="true" />
                            <span>{t.hero.viewProjects}</span>
                        </a>

                        <a
                            href="#contact"
                            className="btn btn-outline hero-btn"
                            onClick={(e) => scrollToSection(e, 'contact')}
                        >
                            <span>{t.hero.cta}</span>
                            <ArrowRight size={18} aria-hidden="true" />
                        </a>

                        <a
                            href={profile.cvPath}
                            download={profile.cvFileName}
                            className="btn btn-outline hero-btn"
                        >
                            <Download size={18} aria-hidden="true" />
                            <span>{t.hero.downloadCV}</span>
                        </a>
                    </div>

                    <SocialLinks
                        className="hero-socials"
                        linkClassName="hero-social-link"
                        iconSize={22}
                    />
                </div>

                <div className="hero-visual">
                    <div className="avatar-frame">
                        <div className="image-wrapper">
                            <img
                                src={profile.avatarPath}
                                srcSet="/assets/images/avatar-320.webp 320w, /assets/images/avatar.webp 640w"
                                sizes="(max-width: 968px) 260px, 320px"
                                alt={t.hero.avatarAlt}
                                width="320"
                                height="320"
                                loading="eager"
                                // eslint-disable-next-line react/no-unknown-property
                                fetchpriority="high"
                                decoding="async"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
