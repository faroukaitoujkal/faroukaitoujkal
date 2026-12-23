const skillsData = [
    {
        name: 'C# / .NET',
        category: 'backend',
        description: {
            en: 'Object-oriented backend development, robust architectures, REST & real-time Web APIs',
            fr: 'Développement backend orienté objet, architectures robustes, Web APIs et temps réel',
        },
    },
    {
        name: 'TypeScript',
        category: 'frontend',
        description: {
            en: 'Strict typing, scalable architectures, modern ESNext features',
            fr: 'Typage statique strict, architectures évolutives, fonctionnalités modernes',
        },
    },
    {
        name: 'JavaScript',
        category: 'frontend',
        description: {
            en: 'Modern DOM manipulation, async/await, reactive patterns',
            fr: 'Manipulation DOM avancée, asynchronisme async/await, logique réactive',
        },
    },
    {
        name: 'React',
        category: 'frontend',
        description: {
            en: 'Hooks, Context API, component design, responsive UI',
            fr: "Hooks, Context API, composants modulaires, intégration d'interfaces dynamiques",
        },
    },
    {
        name: 'Next.js',
        category: 'frontend',
        description: {
            en: 'Full-stack React framework, App Router, server-side rendering, API routes',
            fr: 'Framework React full-stack, App Router, rendu serveur et routes API',
        },
    },
    {
        name: 'Angular',
        category: 'frontend',
        description: {
            en: 'Enterprise frontend framework, RxJS, TypeScript services',
            fr: "Framework d'entreprise, injection de dépendances, services et RxJS",
        },
    },
    {
        name: 'Tailwind CSS',
        category: 'frontend',
        description: {
            en: 'Utility-first styling, responsive layouts, consistent design systems',
            fr: 'CSS utilitaire, interfaces responsives et systèmes de design cohérents',
        },
    },
    {
        name: 'HTML5 & CSS3',
        category: 'frontend',
        description: {
            en: 'Semantic HTML, accessible layouts, CSS variables, Flexbox & Grid',
            fr: 'HTML sémantique, accessibilité WCAG, variables CSS, Flexbox et Grid',
        },
    },
    {
        name: 'Node.js',
        category: 'backend',
        description: {
            en: 'Server-side runtimes, asynchronous services, modular REST APIs',
            fr: "Serveurs asynchrones, développement d'APIs REST modulaires et fiables",
        },
    },
    {
        name: 'Java',
        category: 'backend',
        description: {
            en: 'Core OOP, multi-threading, software development principles',
            fr: 'Fondamentaux POO rigoureux, multithreading, structures de données',
        },
    },
    {
        name: 'Spring Boot',
        category: 'backend',
        description: {
            en: 'Java backend framework for building structured REST APIs and services',
            fr: "Framework backend Java pour la création d'APIs REST et de services structurés",
        },
    },
    {
        name: 'PostgreSQL',
        category: 'database',
        description: {
            en: 'Relational modeling, indexing, ACID transactions, complex joins',
            fr: 'Conception relationnelle, clés étrangères, indexation et requêtes complexes',
        },
    },
    {
        name: 'SQL & PL/SQL',
        category: 'database',
        description: {
            en: 'Advanced querying, stored procedures, database normalization',
            fr: 'Procédures stockées, requêtage performant, normalisation de données',
        },
    },
    {
        name: 'SignalR',
        category: 'database',
        description: {
            en: 'Bi-directional real-time communication & WebSockets',
            fr: 'Communication bidirectionnelle temps réel via WebSockets',
        },
    },
    {
        name: 'JavaFX',
        category: 'tools',
        description: {
            en: 'Desktop GUI development, MVC architecture, event handling',
            fr: 'Interfaces graphiques desktop riches avec architecture MVC',
        },
    },
    {
        name: 'Git & GitHub',
        category: 'tools',
        description: {
            en: 'Version control, branch workflows, collaborative pull requests',
            fr: 'Gestion de branches, workflow collaboratif, pull requests et versioning',
        },
    },
    {
        name: 'Agile',
        category: 'tools',
        description: {
            en: 'Iterative sprint delivery, Jira & Kanban workflows',
            fr: 'Livraison en sprints, suivi Jira et Kanban',
        },
    },
];

export const getSkills = (language) => {
    const lang = language === 'fr' ? 'fr' : 'en';
    return skillsData.map((skill) => ({
        name: skill.name,
        category: skill.category,
        description: skill.description[lang],
    }));
};
