const projectsData = [
    {
        id: 'deltaMatch',
        category: 'web-ai',
        tech: [
            'Next.js',
            'TypeScript',
            'Tailwind CSS',
            'Prisma',
            'PostgreSQL',
            'NextAuth',
            'Gemini AI',
            'Stripe',
        ],
        image: '/assets/images/deltamatch_preview.webp',
        imageWidth: 1280,
        imageHeight: 680,
        github: null, // Dépôt privé (lien GitHub précédent indisponible)
        demo: 'https://mydeltamatch.com/',
        en: {
            title: 'DeltaMatch - AI Recruitment SaaS',
            badge: 'Web & AI / SaaS',
            desc: 'B2B intelligent recruitment SaaS platform automating CV analysis, candidate match scoring, and hiring pipeline workflows with generative AI.',
            features: [
                'Multi-format CV analysis (PDF/DOCX), match scoring (0-100), and candidate ranking powered by Gemini AI with function calling, structured prompt engineering, and prompt-injection protection.',
                'Integrations with 8 ATS platforms (Greenhouse, Lever, Teamtailor…), automated IMAP inbox scanning, and AI-generated interview questions and PDF hiring reports.',
                'Full-stack Next.js & TypeScript architecture backed by Prisma, PostgreSQL/Supabase, secure NextAuth authentication, and GDPR-compliant encrypted storage.',
                'Interactive Kanban pipeline, real-time analytics, Stripe SaaS subscriptions, automated Vitest testing, and continuous deployment on Vercel.',
            ],
        },
        fr: {
            title: 'DeltaMatch - SaaS de Recrutement IA',
            badge: 'Web & IA / SaaS',
            desc: "Plateforme SaaS B2B de recrutement intelligent automatisant l'analyse de CV, le scoring de compatibilité et le suivi de pipeline grâce à l'IA générative.",
            features: [
                'Analyse, scoring (0-100) et classement de CV multi-formats (PDF/DOCX) propulsés par Gemini AI via function calling, prompt engineering structuré et protection anti prompt-injection.',
                "Intégrations avec 8 ATS (Greenhouse, Lever, Teamtailor…), scan automatisé de boîtes mail IMAP et génération IA de questions d'entretien et rapports d'embauche PDF.",
                'Architecture full-stack Next.js & TypeScript avec Prisma, PostgreSQL/Supabase, authentification NextAuth sécurisée et stockage conforme RGPD chiffré.',
                'Pipeline Kanban interactif, analytics temps réel, abonnements SaaS via Stripe, tests automatisés avec Vitest et déploiement continu sur Vercel.',
            ],
        },
    },
    {
        id: 'basketBall',
        category: 'realtime',
        tech: ['C#', '.NET', 'Angular', 'TypeScript', 'SignalR', 'SQL'],
        image: '/assets/images/basketball_preview.webp',
        imageWidth: 1280,
        imageHeight: 650,
        github: 'https://github.com/faroukaitoujkal/NBA-LiveScore',
        demo: null,
        en: {
            title: 'NBA LiveScore - Update & Simulation',
            badge: 'Real-Time & Full Stack',
            desc: 'Web platform for tracking and simulating NBA games, using an API to retrieve real-time league data.',
            features: [
                'Integrated an NBA API to retrieve games, results, standings, and statistics.',
                'Developed an interactive interface with Angular & TypeScript to browse games and league information.',
                'Implemented a game simulation feature to simulate and follow the progress of a match.',
                'Designed a responsive interface for smooth navigation between games, teams, and standings.',
            ],
        },
        fr: {
            title: 'NBA LiveScore - Suivi & Simulation',
            badge: 'Temps Réel & Full Stack',
            desc: 'Plateforme web de suivi et de simulation de matchs NBA utilisant une API pour récupérer les données de la ligue en temps réel.',
            features: [
                "Intégration d'une API NBA pour récupérer les matchs, résultats, classements et statistiques.",
                'Interface interactive développée avec Angular & TypeScript pour consulter les matchs et les informations de la ligue.',
                "Fonctionnalité de simulation de matchs permettant de générer et suivre le déroulement d'une rencontre.",
                "Conception d'une interface responsive offrant une navigation fluide entre les matchs, équipes et classements.",
            ],
        },
    },
    {
        id: 'helbHotel',
        category: 'desktop',
        tech: ['Java', 'JavaFX', 'MVC', 'SQL'],
        image: '/assets/images/helbhotel_preview.webp',
        imageWidth: 1280,
        imageHeight: 660,
        github: 'https://github.com/faroukaitoujkal/HELBHotel',
        demo: null,
        en: {
            title: 'HelbHotel - Management System',
            badge: 'Software Architecture',
            desc: 'Desktop hotel management system automating room reservations, guest lifecycle, and availability tracking.',
            features: [
                'Strict Model-View-Controller (MVC) architectural separation.',
                'Interactive JavaFX graphical user interface for seamless desk operations.',
                'Data persistence layer for guest records, billing, and room booking.',
                'Optimized search and filtering algorithms for availability.',
            ],
        },
        fr: {
            title: 'HelbHotel - Système de Gestion',
            badge: 'Architecture Logicielle',
            desc: 'Application desktop de gestion hôtelière automatisant la réservation de chambres, la gestion des clients et la facturation.',
            features: [
                'Séparation architecturale stricte en Modèle-Vue-Contrôleur (MVC).',
                'Interface graphique intuitive sous JavaFX conçue pour les opérations de réception.',
                'Persistance des réservations et calcul automatique des disponibilités.',
                'Code clair, maintenable et découplé facilitant les extensions futures.',
            ],
        },
    },
    {
        id: 'helbTower',
        category: 'desktop',
        tech: ['Java', 'JavaFX', 'MVC', 'OOP Design'],
        image: '/assets/images/helbtower_preview.webp',
        imageWidth: 1280,
        imageHeight: 661,
        github: 'https://github.com/faroukaitoujkal/HELBTower',
        demo: null,
        en: {
            title: 'HelbTower - RPG Engine',
            badge: 'Game Engine & UI',
            desc: 'Tactical medieval RPG video game showcasing rich event-driven GUI systems, state machines, and OOP design.',
            features: [
                'Event-driven JavaFX rendering engine with custom asset animations.',
                'MVC pattern isolating game state logic from visual presentation.',
                'Inventory management, turn-based battle mechanics, and character stats.',
                'Designed for high frame-rate responsiveness and clean modular code.',
            ],
        },
        fr: {
            title: 'HelbTower - Moteur de Jeu RPG',
            badge: 'Moteur & Interface',
            desc: 'Jeu vidéo RPG tactique dans un univers médiéval mettant en valeur la programmation événementielle et la POO.',
            features: [
                "Moteur d'interface événementiel sous JavaFX avec animations d'éléments visuels.",
                "Implémentation rigoureuse du pattern MVC dissociant l'état du jeu du rendu.",
                "Gestion d'inventaire, combats au tour par tour et progression de statistiques.",
                'Optimisation des temps de réponse et architecture logicielle propre.',
            ],
        },
    },
];

export const getProjects = (language) => {
    const lang = language === 'fr' ? 'fr' : 'en';
    return projectsData.map((project) => ({
        id: project.id,
        category: project.category,
        tech: project.tech,
        image: project.image,
        imageWidth: project.imageWidth,
        imageHeight: project.imageHeight,
        github: project.github,
        demo: project.demo,
        ...project[lang],
    }));
};
