import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar, MapPin, CheckSquare, UserCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getExperience } from '../data/experience';
import SectionContainer from './SectionContainer';
import SectionHeader from './SectionHeader';
import './Experience.css';

const Experience = () => {
    const { t, language } = useLanguage();
    const [activeTab, setActiveTab] = useState('work');

    const { work, education } = useMemo(() => getExperience(language), [language]);

    const handleTabKeyDown = (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.preventDefault();
            setActiveTab((prev) => (prev === 'work' ? 'education' : 'work'));
        }
    };

    return (
        <SectionContainer id="experience" className="experience-section">
            <div className="container">
                <SectionHeader title={t.experience.title} subtitle={t.experience.subtitle} />

                {/* Tab Switcher */}
                <div className="experience-tabs-wrapper">
                    <div
                        className="experience-tabs"
                        role="tablist"
                        aria-label={t.a11y.experienceTabsGroup}
                    >
                        <button
                            type="button"
                            role="tab"
                            aria-selected={activeTab === 'work'}
                            aria-controls="panel-work"
                            id="tab-work"
                            tabIndex={activeTab === 'work' ? 0 : -1}
                            className={`tab-btn ${activeTab === 'work' ? 'active' : ''}`}
                            onClick={() => setActiveTab('work')}
                            onKeyDown={handleTabKeyDown}
                        >
                            <Briefcase size={18} aria-hidden="true" />
                            <span>{t.experience.tabs.experience}</span>
                            {activeTab === 'work' && (
                                <motion.div
                                    layoutId="activeTabPill"
                                    className="tab-pill"
                                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                                />
                            )}
                        </button>
                        <button
                            type="button"
                            role="tab"
                            aria-selected={activeTab === 'education'}
                            aria-controls="panel-education"
                            id="tab-education"
                            tabIndex={activeTab === 'education' ? 0 : -1}
                            className={`tab-btn ${activeTab === 'education' ? 'active' : ''}`}
                            onClick={() => setActiveTab('education')}
                            onKeyDown={handleTabKeyDown}
                        >
                            <GraduationCap size={18} aria-hidden="true" />
                            <span>{t.experience.tabs.education}</span>
                            {activeTab === 'education' && (
                                <motion.div
                                    layoutId="activeTabPill"
                                    className="tab-pill"
                                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                                />
                            )}
                        </button>
                    </div>
                </div>

                {/* Tab Content */}
                <div className="experience-content">
                    <AnimatePresence mode="wait">
                        {activeTab === 'work' ? (
                            <motion.div
                                key="work"
                                id="panel-work"
                                role="tabpanel"
                                aria-labelledby="tab-work"
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -15 }}
                                transition={{ duration: 0.25 }}
                                className="timeline-container"
                            >
                                {work.map((item) => (
                                    <article key={item.id} className="experience-card">
                                        <div className="exp-header">
                                            <div className="exp-role-info">
                                                <h3 className="exp-role">{item.role}</h3>
                                                <div className="exp-company">
                                                    <Briefcase size={16} aria-hidden="true" />
                                                    <span>{item.company}</span>
                                                </div>
                                            </div>
                                            <div className="exp-meta">
                                                <span className="exp-meta-item">
                                                    <Calendar size={14} aria-hidden="true" />
                                                    {item.period}
                                                </span>
                                                <span className="exp-meta-item">
                                                    <MapPin size={14} aria-hidden="true" />
                                                    {item.location}
                                                </span>
                                            </div>
                                        </div>

                                        <p className="exp-description">{item.description}</p>

                                        <ul className="exp-points">
                                            {item.points.map((point, pIdx) => (
                                                <li key={pIdx} className="exp-point-item">
                                                    <CheckSquare
                                                        size={16}
                                                        className="point-icon"
                                                        aria-hidden="true"
                                                    />
                                                    <span>{point}</span>
                                                </li>
                                            ))}
                                        </ul>

                                        <div className="exp-skills-group">
                                            {item.skills.map((skill) => (
                                                <span key={skill} className="tech-tag">
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>

                                        {item.reference && (
                                            <div className="exp-reference-box">
                                                <div className="ref-icon">
                                                    <UserCheck size={20} aria-hidden="true" />
                                                </div>
                                                <div className="ref-details">
                                                    <span className="ref-title">
                                                        {t.experience.refTitle}
                                                    </span>
                                                    <span className="ref-name">
                                                        {item.reference.name}
                                                    </span>
                                                    <span className="ref-role">
                                                        {item.reference.role} —{' '}
                                                        {item.reference.company}
                                                    </span>
                                                </div>
                                            </div>
                                        )}
                                    </article>
                                ))}
                            </motion.div>
                        ) : (
                            <motion.div
                                key="education"
                                id="panel-education"
                                role="tabpanel"
                                aria-labelledby="tab-education"
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -15 }}
                                transition={{ duration: 0.25 }}
                                className="timeline-container"
                            >
                                {education.map((item) => (
                                    <article key={item.id} className="experience-card">
                                        <div className="exp-header">
                                            <div className="exp-role-info">
                                                <h3 className="exp-role">{item.degree}</h3>
                                                <div className="exp-company">
                                                    <GraduationCap size={16} aria-hidden="true" />
                                                    <span>{item.institution}</span>
                                                </div>
                                            </div>
                                            <div className="exp-meta">
                                                <span className="exp-meta-item">
                                                    <Calendar size={14} aria-hidden="true" />
                                                    {item.period}
                                                </span>
                                                <span className="exp-meta-item">
                                                    <MapPin size={14} aria-hidden="true" />
                                                    {item.location}
                                                </span>
                                            </div>
                                        </div>

                                        <p className="exp-description">{item.description}</p>

                                        {item.points && (
                                            <ul className="exp-points">
                                                {item.points.map((point, pIdx) => (
                                                    <li key={pIdx} className="exp-point-item">
                                                        <CheckSquare
                                                            size={16}
                                                            className="point-icon"
                                                            aria-hidden="true"
                                                        />
                                                        <span>{point}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}

                                        {item.skills && (
                                            <div className="exp-skills-group">
                                                {item.skills.map((skill) => (
                                                    <span key={skill} className="tech-tag">
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </article>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </SectionContainer>
    );
};

export default Experience;
