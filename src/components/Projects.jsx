import React, { useMemo, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Github,
    ExternalLink,
    Code2,
    CheckSquare,
    Sparkles,
    BrainCircuit,
    Radio,
    Monitor,
    ZoomIn,
    X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getProjects } from '../data/projects';
import SectionContainer from './SectionContainer';
import SectionHeader from './SectionHeader';
import FilterBar from './FilterBar';
import './Projects.css';

const Projects = () => {
    const { t, language } = useLanguage();
    const [activeFilter, setActiveFilter] = useState('all');
    const [selectedProject, setSelectedProject] = useState(null);

    const projectItems = useMemo(() => getProjects(language), [language]);

    useEffect(() => {
        if (!selectedProject) {
            return undefined;
        }
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setSelectedProject(null);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [selectedProject]);

    const filterButtons = [
        { id: 'all', label: t.projects.filterAll, icon: Sparkles },
        { id: 'web-ai', label: t.projects.filterWebAi, icon: BrainCircuit },
        { id: 'realtime', label: t.projects.filterRealtime, icon: Radio },
        { id: 'desktop', label: t.projects.filterDesktop, icon: Monitor },
    ];

    const filteredProjects =
        activeFilter === 'all'
            ? projectItems
            : projectItems.filter((p) => p.category === activeFilter);

    return (
        <SectionContainer id="projects" className="projects-section">
            <div className="container">
                <SectionHeader title={t.projects.title} subtitle={t.projects.subtitle} />

                <FilterBar
                    items={filterButtons}
                    activeId={activeFilter}
                    onChange={setActiveFilter}
                    ariaLabel={t.a11y.projectsFilterGroup}
                    layoutGroupId="projectsFilterPill"
                />

                <div className="projects-grid">
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project) => (
                            <motion.article
                                key={project.id}
                                layout
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.98 }}
                                transition={{ duration: 0.3 }}
                                className="project-grid-item"
                            >
                                <div className="project-card">
                                    {project.image ? (
                                        <button
                                            type="button"
                                            className="project-image-container"
                                            onClick={() => setSelectedProject(project)}
                                            aria-label={`${t.a11y.enlargeImage} ${project.title}`}
                                        >
                                            <img
                                                src={project.image}
                                                alt={`${t.a11y.projectPreviewAlt} ${project.title}`}
                                                className="project-img"
                                                loading="lazy"
                                                width={project.imageWidth}
                                                height={project.imageHeight}
                                            />
                                            <span className="zoom-indicator" aria-hidden="true">
                                                <ZoomIn size={24} />
                                            </span>
                                        </button>
                                    ) : (
                                        <div className="project-image-container project-fallback-icon">
                                            <Code2 size={44} aria-hidden="true" />
                                        </div>
                                    )}

                                    <div className="project-details">
                                        <h3 className="project-title">{project.title}</h3>
                                        <p className="project-desc">{project.desc}</p>

                                        {project.features && (
                                            <ul className="project-features-list">
                                                {project.features.map((feat, fIdx) => (
                                                    <li key={fIdx} className="feature-item">
                                                        <CheckSquare
                                                            size={16}
                                                            className="feature-check"
                                                            aria-hidden="true"
                                                        />
                                                        <span>{feat}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}

                                        <div className="project-tech-tags">
                                            {project.tech.map((tech) => (
                                                <span key={tech} className="tech-tag">
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="project-actions">
                                            {project.github && (
                                                <a
                                                    href={project.github}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="btn btn-outline project-action-btn"
                                                    aria-label={`${t.projects.viewCode} — ${project.title}`}
                                                >
                                                    <Github size={16} aria-hidden="true" />
                                                    <span>{t.projects.viewCode}</span>
                                                </a>
                                            )}
                                            {project.demo && (
                                                <a
                                                    href={project.demo}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="btn btn-primary project-action-btn"
                                                    aria-label={`${t.projects.liveDemo} — ${project.title}`}
                                                >
                                                    <ExternalLink size={16} aria-hidden="true" />
                                                    <span>{t.projects.liveDemo}</span>
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </AnimatePresence>
                </div>

                {/* Lightbox Modal */}
                <AnimatePresence>
                    {selectedProject && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="lightbox-overlay"
                            onClick={() => setSelectedProject(null)}
                        >
                            <motion.div
                                initial={{ scale: 0.94, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.94, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="lightbox-content"
                                role="dialog"
                                aria-modal="true"
                                aria-label={t.a11y.enlargedPreviewLabel}
                                onClick={(e) => e.stopPropagation()}
                            >
                                <button
                                    type="button"
                                    className="lightbox-close"
                                    onClick={() => setSelectedProject(null)}
                                    aria-label={t.a11y.closeModal}
                                >
                                    <X size={24} aria-hidden="true" />
                                </button>
                                <img
                                    src={selectedProject.image}
                                    alt={`${t.a11y.enlargedImageAlt} — ${selectedProject.title}`}
                                    className="lightbox-img"
                                    width={selectedProject.imageWidth}
                                    height={selectedProject.imageHeight}
                                />
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </SectionContainer>
    );
};

export default Projects;
