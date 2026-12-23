import React, { useMemo, useState, useEffect, useRef } from 'react';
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
    Info,
    Lock,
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
    const modalRef = useRef(null);
    const modalCloseRef = useRef(null);
    const lastFocusedRef = useRef(null);

    const projectItems = useMemo(() => getProjects(language), [language]);

    const openProjectModal = (project) => {
        lastFocusedRef.current = document.activeElement;
        setSelectedProject(project);
    };

    const closeProjectModal = () => {
        setSelectedProject(null);
        window.requestAnimationFrame(() => {
            if (lastFocusedRef.current && typeof lastFocusedRef.current.focus === 'function') {
                lastFocusedRef.current.focus();
            }
        });
    };

    useEffect(() => {
        if (!selectedProject) {
            document.body.style.overflow = '';
            return undefined;
        }

        document.body.style.overflow = 'hidden';
        const focusTimer = window.setTimeout(() => {
            modalCloseRef.current?.focus();
        }, 40);

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                closeProjectModal();
                return;
            }

            if (e.key === 'Tab' && modalRef.current) {
                const focusables = modalRef.current.querySelectorAll(
                    'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
                );
                if (focusables.length === 0) return;

                const first = focusables[0];
                const last = focusables[focusables.length - 1];

                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            document.body.style.overflow = '';
            window.clearTimeout(focusTimer);
            window.removeEventListener('keydown', handleKeyDown);
        };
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
                                initial={{ opacity: 0, y: 18 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.98 }}
                                transition={{ duration: 0.25 }}
                                className="project-card"
                            >
                                {project.image ? (
                                    <button
                                        type="button"
                                        className="project-image-container"
                                        onClick={() => openProjectModal(project)}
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
                                            <ZoomIn size={20} />
                                        </span>
                                    </button>
                                ) : (
                                    <div className="project-image-container project-fallback-icon">
                                        <Code2 size={44} aria-hidden="true" />
                                    </div>
                                )}

                                <div className="project-details">
                                    <span className="project-category-pill">{project.badge}</span>
                                    <h3 className="project-title">{project.title}</h3>
                                    <p className="project-desc">{project.desc}</p>

                                    <div className="project-tech-tags">
                                        {project.tech.map((tech) => (
                                            <span key={tech} className="tech-tag">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="project-actions">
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
                                        {project.github && (
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={`btn ${project.demo ? 'btn-outline' : 'btn-primary'} project-action-btn`}
                                                aria-label={`${t.projects.viewCode} — ${project.title}`}
                                            >
                                                <Github size={16} aria-hidden="true" />
                                                <span>{t.projects.viewCode}</span>
                                            </a>
                                        )}
                                        {project.features && project.features.length > 0 && (
                                            <button
                                                type="button"
                                                onClick={() => openProjectModal(project)}
                                                className="btn btn-outline project-action-btn"
                                            >
                                                <Info size={16} aria-hidden="true" />
                                                <span>{t.projects.viewDetails}</span>
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </AnimatePresence>
                </div>

                {/* Project Preview & Architecture Details Modal */}
                <AnimatePresence>
                    {selectedProject && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="project-modal-overlay"
                            onClick={closeProjectModal}
                        >
                            <motion.div
                                ref={modalRef}
                                initial={{ scale: 0.96, opacity: 0, y: 12 }}
                                animate={{ scale: 1, opacity: 1, y: 0 }}
                                exit={{ scale: 0.96, opacity: 0, y: 12 }}
                                transition={{ duration: 0.2 }}
                                className="project-modal"
                                role="dialog"
                                aria-modal="true"
                                aria-labelledby="project-modal-title"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <div className="project-modal-header">
                                    <div>
                                        <span className="project-category-pill">
                                            {selectedProject.badge}
                                        </span>
                                        <h3
                                            id="project-modal-title"
                                            className="project-modal-title"
                                        >
                                            {selectedProject.title}
                                        </h3>
                                    </div>
                                    <button
                                        ref={modalCloseRef}
                                        type="button"
                                        className="project-modal-close"
                                        onClick={closeProjectModal}
                                        aria-label={t.a11y.closeModal}
                                    >
                                        <X size={22} aria-hidden="true" />
                                    </button>
                                </div>

                                <div className="project-modal-body">
                                    {selectedProject.image && (
                                        <div className="project-modal-image-wrap">
                                            <img
                                                src={selectedProject.image}
                                                alt={`${t.a11y.enlargedImageAlt} — ${selectedProject.title}`}
                                                className="project-modal-img"
                                                width={selectedProject.imageWidth}
                                                height={selectedProject.imageHeight}
                                            />
                                        </div>
                                    )}

                                    <p className="project-modal-desc">{selectedProject.desc}</p>

                                    {selectedProject.features && (
                                        <div className="project-modal-features">
                                            <h4 className="project-modal-subtitle">
                                                {t.projects.modalHighlightsTitle}
                                            </h4>
                                            <ul className="project-features-list">
                                                {selectedProject.features.map((feat, fIdx) => (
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
                                        </div>
                                    )}

                                    <div className="project-modal-tech">
                                        {selectedProject.tech.map((tech) => (
                                            <span key={tech} className="tech-tag">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {(selectedProject.demo ||
                                    selectedProject.github ||
                                    selectedProject.privateRepo) && (
                                    <div className="project-modal-footer">
                                        {selectedProject.demo && (
                                            <a
                                                href={selectedProject.demo}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="btn btn-primary"
                                            >
                                                <ExternalLink size={16} aria-hidden="true" />
                                                <span>{t.projects.liveDemo}</span>
                                            </a>
                                        )}
                                        {selectedProject.github && (
                                            <a
                                                href={selectedProject.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="btn btn-outline"
                                            >
                                                <Github size={16} aria-hidden="true" />
                                                <span>{t.projects.viewCode}</span>
                                            </a>
                                        )}
                                        {!selectedProject.github && selectedProject.privateRepo && (
                                            <span className="project-private-note">
                                                <Lock size={14} aria-hidden="true" />
                                                <span>{t.projects.privateRepo}</span>
                                            </span>
                                        )}
                                    </div>
                                )}
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </SectionContainer>
    );
};

export default Projects;
