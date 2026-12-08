import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';
import { useLanguage } from '../context/LanguageContext';

const ICONS = {
    linkedin: Linkedin,
    github: Github,
    email: Mail,
};

const SocialLinks = ({ className = '', linkClassName = '', iconSize = 20 }) => {
    const { t } = useLanguage();

    const getAriaLabel = (id) => {
        if (id === 'linkedin') return t.a11y.linkedinLabel;
        if (id === 'github') return t.a11y.githubLabel;
        return t.a11y.emailDirectLabel;
    };

    return (
        <div className={className} role="group" aria-label={t.a11y.socialLinks}>
            {profile.socials.map((social) => {
                const Icon = ICONS[social.id];
                const isExternal = social.href.startsWith('http');
                return (
                    <a
                        key={social.id}
                        href={social.href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                        className={linkClassName}
                        aria-label={getAriaLabel(social.id)}
                        title={social.label}
                    >
                        <Icon size={iconSize} aria-hidden="true" />
                    </a>
                );
            })}
        </div>
    );
};

export default SocialLinks;
