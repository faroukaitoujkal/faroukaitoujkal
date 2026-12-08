import React from 'react';
import { motion } from 'framer-motion';
import { Download, ArrowRight, FolderKanban, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { profile } from '../data/profile';
import { slideInLeft } from '../utils/animations';
import SectionContainer from './SectionContainer';
import SocialLinks from './SocialLinks';
import './Hero.css';

const Hero = () => {
    const { t } = useLanguage();

    return (
        <SectionContainer id="home" className="hero-section">
            <div className="container hero-container">
                <motion.div
                    className="hero-content"
                    variants={slideInLeft}
                    initial="hidden"
                    animate="visible"
                >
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
                        <a href="#projects" className="btn btn-primary hero-btn">
                            <FolderKanban size={18} aria-hidden="true" />
                            <span>{t.hero.viewProjects}</span>
                        </a>

                        <a href="#contact" className="btn btn-outline hero-btn">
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
                </motion.div>

                <motion.div
                    className="hero-visual"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.15 }}
                >
                    <div className="avatar-frame">
                        <div className="image-wrapper">
                            <img
                                src={profile.avatarPath}
                                alt={t.hero.avatarAlt}
                                width="320"
                                height="320"
                                loading="eager"
                                fetchPriority="high"
                                decoding="async"
                            />
                        </div>
                    </div>
                </motion.div>
            </div>
        </SectionContainer>
    );
};

export default Hero;
