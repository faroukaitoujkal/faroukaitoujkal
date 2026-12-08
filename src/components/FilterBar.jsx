import React from 'react';
import { motion } from 'framer-motion';
import './FilterBar.css';

const FilterBar = ({ items, activeId, onChange, ariaLabel, layoutGroupId }) => {
    return (
        <div className="filter-bar-wrapper">
            <div className="filter-bar" role="group" aria-label={ariaLabel}>
                {items.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeId === item.id;
                    return (
                        <button
                            key={item.id}
                            type="button"
                            aria-pressed={isActive}
                            className={`filter-pill-btn ${isActive ? 'active' : ''}`}
                            onClick={() => onChange(item.id)}
                        >
                            {Icon && <Icon size={16} aria-hidden="true" />}
                            <span>{item.label}</span>
                            {isActive && (
                                <motion.div
                                    layoutId={layoutGroupId}
                                    className="filter-pill-bg"
                                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                                />
                            )}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default FilterBar;
