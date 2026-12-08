import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Server, Database, Wrench, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getSkills } from '../data/skills';
import SectionContainer from './SectionContainer';
import SectionHeader from './SectionHeader';
import FilterBar from './FilterBar';
import './Skills.css';

const Skills = () => {
    const { t, language } = useLanguage();
    const [activeFilter, setActiveFilter] = useState('all');

    const skillsList = useMemo(() => getSkills(language), [language]);

    const categories = [
        { id: 'all', label: t.skills.categories.all, icon: Sparkles },
        { id: 'frontend', label: t.skills.categories.frontend, icon: Code2 },
        { id: 'backend', label: t.skills.categories.backend, icon: Server },
        { id: 'database', label: t.skills.categories.database, icon: Database },
        { id: 'tools', label: t.skills.categories.tools, icon: Wrench },
    ];

    const filteredSkills =
        activeFilter === 'all'
            ? skillsList
            : skillsList.filter((skill) => skill.category === activeFilter);

    return (
        <SectionContainer id="skills" className="skills-section">
            <div className="container">
                <SectionHeader title={t.skills.title} subtitle={t.skills.subtitle} />

                <FilterBar
                    items={categories}
                    activeId={activeFilter}
                    onChange={setActiveFilter}
                    ariaLabel={t.a11y.skillsFilterGroup}
                    layoutGroupId="skillsFilterPill"
                />

                <div className="skills-grid">
                    <AnimatePresence mode="popLayout">
                        {filteredSkills.map((skill) => (
                            <motion.article
                                key={skill.name}
                                layout
                                initial={{ opacity: 0, scale: 0.96 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.96 }}
                                transition={{ duration: 0.2 }}
                                className="skill-card"
                            >
                                <div className="skill-accent-line" aria-hidden="true" />
                                <div className="skill-top-row">
                                    <h3 className="skill-name">{skill.name}</h3>
                                </div>
                                <p className="skill-description">{skill.description}</p>
                            </motion.article>
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </SectionContainer>
    );
};

export default Skills;
