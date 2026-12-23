import React from 'react';
import { motion } from 'framer-motion';
import { Layers, ShieldCheck, GraduationCap, Quote, Languages } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import SectionContainer from './SectionContainer';
import SectionHeader from './SectionHeader';
import './About.css';

const HIGHLIGHT_ICONS = [Layers, ShieldCheck, GraduationCap];

const About = () => {
    const { t } = useLanguage();

    return (
        <SectionContainer id="about" className="about-section">
            <div className="container">
                <SectionHeader title={t.about.title} subtitle={t.about.subtitle} />

                <div className="about-top-grid">
                    <motion.div
                        className="about-narrative-card"
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4 }}
                    >
                        <p className="about-description">{t.about.description}</p>
                        {t.about.languages && (
                            <div className="about-languages">
                                <span className="about-languages-label">
                                    <Languages
                                        size={16}
                                        className="about-languages-icon"
                                        aria-hidden="true"
                                    />
                                    {t.about.languagesLabel}
                                </span>
                                {t.about.languages.map((lang) => (
                                    <span key={lang.name} className="about-lang-pill">
                                        {lang.name} <strong>{lang.level}</strong>
                                    </span>
                                ))}
                            </div>
                        )}
                        <blockquote className="about-quote">
                            <Quote size={18} className="about-quote-icon" aria-hidden="true" />
                            <span>{t.about.quote}</span>
                        </blockquote>
                    </motion.div>

                    <div className="about-stats-grid">
                        {t.about.stats.map((stat, idx) => (
                            <motion.div
                                key={stat.value}
                                className="about-stat-card"
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: idx * 0.06 }}
                            >
                                <span className="about-stat-value">{stat.value}</span>
                                <span className="about-stat-label">{stat.label}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="about-highlights-grid">
                    {t.about.highlights.map((item, idx) => {
                        const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                        return (
                            <motion.article
                                key={item.title}
                                className="about-highlight-card"
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: idx * 0.08 }}
                            >
                                <div className="about-highlight-icon">
                                    <Icon size={20} aria-hidden="true" />
                                </div>
                                <h3 className="about-highlight-title">{item.title}</h3>
                                <p className="about-highlight-desc">{item.desc}</p>
                            </motion.article>
                        );
                    })}
                </div>
            </div>
        </SectionContainer>
    );
};

export default About;
