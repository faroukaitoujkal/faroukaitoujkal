import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, Send, CheckCircle2, AlertCircle, Copy, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { profile } from '../data/profile';
import SectionContainer from './SectionContainer';
import SectionHeader from './SectionHeader';
import './Contact.css';

const SUBMIT_COOLDOWN_MS = 30000;

const Contact = () => {
    const { t } = useLanguage();
    const form = useRef(null);
    const lastSubmitRef = useRef(0);

    const [formState, setFormState] = useState({
        user_name: '',
        user_email: '',
        subject: '',
        message: '',
        website: '', // Honeypot anti-spam
    });

    const [status, setStatus] = useState({
        submitting: false,
        success: false,
        errorMessage: '',
        errors: {},
    });

    const [copied, setCopied] = useState(false);

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(profile.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            window.location.href = `mailto:${profile.email}`;
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormState((prev) => ({ ...prev, [name]: value }));

        if (status.errors[name]) {
            setStatus((prev) => ({
                ...prev,
                errors: { ...prev.errors, [name]: '' },
            }));
        }
    };

    const validate = () => {
        const newErrors = {};
        const nameTrimmed = formState.user_name.trim();
        const emailTrimmed = formState.user_email.trim();
        const messageTrimmed = formState.message.trim();

        if (!nameTrimmed) {
            newErrors.user_name = t.contact.form.validation.nameRequired;
        } else if (nameTrimmed.length < 2) {
            newErrors.user_name = t.contact.form.validation.nameTooShort;
        }

        if (!emailTrimmed) {
            newErrors.user_email = t.contact.form.validation.emailRequired;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailTrimmed)) {
            newErrors.user_email = t.contact.form.validation.emailInvalid;
        }

        if (!messageTrimmed) {
            newErrors.message = t.contact.form.validation.messageRequired;
        } else if (messageTrimmed.length < 10) {
            newErrors.message = t.contact.form.validation.messageTooShort;
        }

        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Silently ignore automated bots filling the hidden honeypot field
        if (formState.website) {
            setStatus({ submitting: false, success: true, errorMessage: '', errors: {} });
            setFormState({ user_name: '', user_email: '', subject: '', message: '', website: '' });
            return;
        }

        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setStatus((prev) => ({ ...prev, errors: validationErrors, errorMessage: '' }));
            return;
        }

        const now = Date.now();
        if (now - lastSubmitRef.current < SUBMIT_COOLDOWN_MS) {
            setStatus((prev) => ({
                ...prev,
                errorMessage: t.contact.form.rateLimited,
            }));
            return;
        }

        const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
        const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
        const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

        if (!serviceId || !templateId || !publicKey) {
            setStatus({
                submitting: false,
                success: false,
                errorMessage: t.contact.form.configMissing,
                errors: {},
            });
            return;
        }

        setStatus({ submitting: true, success: false, errorMessage: '', errors: {} });

        try {
            const { default: emailjs } = await import('@emailjs/browser');
            await emailjs.sendForm(serviceId, templateId, form.current, {
                publicKey,
            });

            lastSubmitRef.current = Date.now();
            setStatus({ submitting: false, success: true, errorMessage: '', errors: {} });
            setFormState({ user_name: '', user_email: '', subject: '', message: '', website: '' });

            setTimeout(() => {
                setStatus((prev) => ({ ...prev, success: false }));
            }, 5000);
        } catch {
            setStatus({
                submitting: false,
                success: false,
                errorMessage: t.contact.form.error,
                errors: {},
            });
        }
    };

    return (
        <SectionContainer id="contact" className="contact-section">
            <div className="container">
                <SectionHeader title={t.contact.title} subtitle={t.contact.subtitle} />

                <div className="contact-wrapper">
                    {/* Contact Info Column */}
                    <motion.div
                        className="contact-info-col"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h3 className="contact-message-text">{t.contact.message}</h3>
                        <p className="contact-info-desc">{t.contact.infoDescription}</p>

                        <div className="contact-details-list">
                            <div className="contact-detail-item">
                                <div className="contact-detail-icon">
                                    <MapPin size={22} aria-hidden="true" />
                                </div>
                                <div className="contact-detail-content">
                                    <span className="contact-detail-label">
                                        {t.contact.locationLabel}
                                    </span>
                                    <span className="contact-detail-value">
                                        {t.contact.locationValue}
                                    </span>
                                </div>
                            </div>

                            <div className="contact-detail-item">
                                <div className="contact-detail-icon">
                                    <Phone size={22} aria-hidden="true" />
                                </div>
                                <div className="contact-detail-content">
                                    <span className="contact-detail-label">
                                        {t.contact.phoneLabel}
                                    </span>
                                    <a href={profile.phoneHref} className="contact-detail-link">
                                        {profile.phone}
                                    </a>
                                </div>
                            </div>

                            <div className="contact-detail-item">
                                <div className="contact-detail-icon">
                                    <Mail size={22} aria-hidden="true" />
                                </div>
                                <div className="contact-detail-content">
                                    <span className="contact-detail-label">
                                        {t.contact.emailLabel}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={handleCopyEmail}
                                        className="contact-email-btn"
                                        aria-label={t.a11y.copyEmail}
                                    >
                                        <span>{profile.email}</span>
                                        {copied ? (
                                            <Check size={16} aria-hidden="true" />
                                        ) : (
                                            <Copy size={16} aria-hidden="true" />
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form Column */}
                    <motion.div
                        className="contact-form-col"
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        <form
                            ref={form}
                            onSubmit={handleSubmit}
                            className="contact-form"
                            noValidate
                        >
                            {/* Honeypot anti-spam */}
                            <div className="sr-only" aria-hidden="true">
                                <label htmlFor="website">Website</label>
                                <input
                                    type="text"
                                    id="website"
                                    name="website"
                                    tabIndex={-1}
                                    autoComplete="off"
                                    value={formState.website}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="user_name" className="form-label">
                                    {t.contact.form.name}
                                </label>
                                <input
                                    type="text"
                                    id="user_name"
                                    name="user_name"
                                    autoComplete="name"
                                    maxLength={100}
                                    value={formState.user_name}
                                    onChange={handleChange}
                                    className={`form-input ${status.errors.user_name ? 'error' : ''}`}
                                    placeholder={t.contact.form.placeholders.name}
                                    aria-invalid={status.errors.user_name ? 'true' : 'false'}
                                    aria-describedby={
                                        status.errors.user_name ? 'user_name-error' : undefined
                                    }
                                />
                                {status.errors.user_name && (
                                    <span
                                        id="user_name-error"
                                        className="form-error-msg"
                                        role="alert"
                                    >
                                        {status.errors.user_name}
                                    </span>
                                )}
                            </div>

                            <div className="form-group">
                                <label htmlFor="user_email" className="form-label">
                                    {t.contact.form.email}
                                </label>
                                <input
                                    type="email"
                                    id="user_email"
                                    name="user_email"
                                    autoComplete="email"
                                    maxLength={150}
                                    value={formState.user_email}
                                    onChange={handleChange}
                                    className={`form-input ${status.errors.user_email ? 'error' : ''}`}
                                    placeholder={t.contact.form.placeholders.email}
                                    aria-invalid={status.errors.user_email ? 'true' : 'false'}
                                    aria-describedby={
                                        status.errors.user_email ? 'user_email-error' : undefined
                                    }
                                />
                                {status.errors.user_email && (
                                    <span
                                        id="user_email-error"
                                        className="form-error-msg"
                                        role="alert"
                                    >
                                        {status.errors.user_email}
                                    </span>
                                )}
                            </div>

                            <div className="form-group">
                                <label htmlFor="subject" className="form-label">
                                    {t.contact.form.subject}
                                </label>
                                <input
                                    type="text"
                                    id="subject"
                                    name="subject"
                                    maxLength={150}
                                    value={formState.subject}
                                    onChange={handleChange}
                                    className="form-input"
                                    placeholder={t.contact.form.placeholders.subject}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="message" className="form-label">
                                    {t.contact.form.message}
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formState.message}
                                    onChange={handleChange}
                                    className={`form-input form-textarea ${status.errors.message ? 'error' : ''}`}
                                    placeholder={t.contact.form.placeholders.message}
                                    aria-invalid={status.errors.message ? 'true' : 'false'}
                                    aria-describedby={
                                        status.errors.message ? 'message-error' : undefined
                                    }
                                    maxLength={500}
                                />
                                <div className="form-char-count">
                                    {formState.message.length}/500
                                </div>
                                {status.errors.message && (
                                    <span
                                        id="message-error"
                                        className="form-error-msg"
                                        role="alert"
                                    >
                                        {status.errors.message}
                                    </span>
                                )}
                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary submit-btn"
                                disabled={status.submitting}
                            >
                                {status.submitting ? (
                                    <span>{t.contact.form.sending}</span>
                                ) : (
                                    <>
                                        <span>{t.contact.form.send}</span>
                                        <Send size={18} aria-hidden="true" />
                                    </>
                                )}
                            </button>

                            <AnimatePresence>
                                {status.success && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0 }}
                                        className="form-status-msg success"
                                        role="status"
                                        aria-live="polite"
                                    >
                                        <CheckCircle2 size={20} aria-hidden="true" />
                                        <span>{t.contact.form.success}</span>
                                    </motion.div>
                                )}

                                {status.errorMessage && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0 }}
                                        className="form-status-msg error"
                                        role="alert"
                                        aria-live="assertive"
                                    >
                                        <AlertCircle size={20} aria-hidden="true" />
                                        <span>{status.errorMessage}</span>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </form>
                    </motion.div>
                </div>
            </div>

            <AnimatePresence>
                {copied && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        className="copy-toast"
                        role="status"
                        aria-live="polite"
                    >
                        {t.contact.copied}
                    </motion.div>
                )}
            </AnimatePresence>
        </SectionContainer>
    );
};

export default Contact;
