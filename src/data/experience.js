const workData = [
    {
        id: 'espace-forma',
        company: 'Espace Forma',
        en: {
            period: 'Sep 2026 - Present',
            role: 'IT Trainer',
            location: 'Brussels, Belgium',
            description:
                'Training and mentoring learners in software programming, coding fundamentals, and general computer science skills.',
            points: [
                'Delivered interactive training modules covering programming fundamentals, algorithms, and software development logic.',
                'Instructed learners in general IT, web technologies, and practical digital problem-solving.',
                'Designed structured educational materials, hands-on coding exercises, and real-world project assignments.',
                'Mentored learners individually to build technical confidence and practical problem-solving autonomy.',
            ],
            skills: [
                'Programming',
                'IT Training',
                'Pedagogy',
                'Algorithms',
                'Web Fundamentals',
                'Mentoring',
            ],
        },
        fr: {
            period: 'Sept 2026 - Présent',
            role: 'Formateur IT',
            location: 'Bruxelles, Belgique',
            description:
                "Formation et accompagnement d'apprenants en programmation informatique et compétences IT générales.",
            points: [
                'Animation de sessions de formation en programmation, logique algorithmique et développement logiciel.',
                'Transmission de compétences en technologies web, outils numériques et informatique générale.',
                'Conception de supports pédagogiques, exercices pratiques et encadrement de projets concrets.',
                'Accompagnement personnalisé des apprenants pour développer leur autonomie technique et leurs capacités de résolution de problèmes.',
            ],
            skills: [
                'Programmation',
                'Formation IT',
                'Pédagogie',
                'Algorithmique',
                'Bases Web',
                'Mentorat',
            ],
        },
    },
    {
        id: 'ama-consulting',
        company: 'AMA European Consulting',
        reference: {
            name: 'Arsène Laurent',
            company: 'AMA European Consulting',
            role: {
                en: 'Lead Developer | Developer Consultant',
                fr: 'Lead Developer | Développeur Consultant',
            },
        },
        en: {
            period: 'Jan 2025 - Jun 2025',
            role: 'Developer Consultant (Internship)',
            location: 'Brussels, Belgium',
            description:
                'Full Stack development and enhancement of an enterprise application using modern backend standards.',
            points: [
                'Designed and developed robust server-side modules in Node.js using TypeScript for strict type safety.',
                'Architected relational database schemas and optimized data queries with PostgreSQL.',
                'Developed modular REST APIs ensuring high reliability, validation, and data security.',
                'Applied agile principles (Kanban, Jira), participating in code reviews and architecture iterations.',
            ],
            skills: ['Node.js', 'TypeScript', 'PostgreSQL', 'REST APIs', 'Git', 'Kanban'],
        },
        fr: {
            period: 'Janv 2025 - Juin 2025',
            role: 'Développeur Consultant (Stage)',
            location: 'Bruxelles, Belgique',
            description:
                "Développement et renforcement d'une application d'entreprise selon les standards modernes du développement logiciel.",
            points: [
                'Conception et implémentation de fonctionnalités backend en Node.js avec TypeScript pour un typage strict et une scalabilité accrue.',
                'Modélisation du schéma relationnel et optimisation des opérations de données sous PostgreSQL.',
                "Développement d'APIs REST robustes assurant intégrité, validation des données et performances.",
                "Application des méthodologies agiles (Kanban, Jira), participation active aux revues de code et aux décisions d'architecture.",
            ],
            skills: ['Node.js', 'TypeScript', 'PostgreSQL', 'APIs REST', 'Git', 'Kanban'],
        },
    },
];

const educationData = [
    {
        id: 'helb-bachelor',
        institution: 'Haute École Libre de Bruxelles - Ilya Prigogine',
        en: {
            period: '2022 - 2025',
            degree: 'Bachelor in Computer Science: Application Development',
            location: 'Brussels, Belgium',
            description:
                'Comprehensive university training focused on software development, OOP, systems architecture, and web development.',
            points: [
                'Object-Oriented Programming & Patterns: Java, C#, TypeScript, MVC architectures.',
                'Database Systems: Relational modeling, SQL, PL/SQL, indexing and transactions.',
                'Web & Distributed Systems: Angular, React, Node.js, WebSockets, real-time communications.',
                'Project Management: Agile/Scrum methodologies, Git version control, technical specifications.',
            ],
            skills: [
                'Software Development',
                'OOP & MVC',
                'SQL & Databases',
                'Full Stack Web',
                'Agile',
            ],
        },
        fr: {
            period: '2022 - 2025',
            degree: "Bachelier en Informatique : Développement d'applications",
            location: 'Bruxelles, Belgique',
            description:
                'Cursus intensif en développement logiciel, programmation orientée objet, conception de bases de données et technologies web.',
            points: [
                "POO & Design Patterns : Maîtrise approfondie de Java, C#, TypeScript et de l'architecture MVC.",
                'Bases de Données Relationnelles : Modélisation avancée, requêtage SQL, PL/SQL, transactions et indexation.',
                'Écosystème Web & Distribué : Angular, React, Node.js, WebSockets et protocoles de communication temps réel.',
                'Méthodes de travail : Gestion de versions avec Git/GitHub, démarches agiles, rédaction de spécifications techniques.',
            ],
            skills: [
                'Développement Logiciel',
                'POO & MVC',
                'SQL & Modélisation',
                'Web Full Stack',
                'Méthodes Agiles',
            ],
        },
    },
    {
        id: 'campus-saint-jean',
        institution: 'Campus Saint Jean',
        en: {
            period: '2016 - 2022',
            degree: 'Secondary Education - Scientific Studies',
            location: 'Brussels, Belgium',
            description:
                'Strong scientific foundation in mathematics, logic, and analytical problem solving.',
            points: [
                'Development of advanced analytical and mathematical problem-solving skills.',
                'Rigorous application of the scientific method and logical reasoning.',
                'Solid preparation for higher education in STEM (Science, Technology, Engineering, Mathematics).',
            ],
            skills: ['Mathematics', 'Logic', 'Analytical Thinking', 'Sciences'],
        },
        fr: {
            period: '2016 - 2022',
            degree: 'Enseignement Secondaire - Études Scientifiques',
            location: 'Bruxelles, Belgique',
            description:
                'Formation scientifique approfondie axée sur les mathématiques, la rigueur analytique et la logique.',
            points: [
                "Développement de fortes capacités d'analyse et de résolution de problèmes mathématiques.",
                'Application de la méthode scientifique et renforcement de la pensée logique.',
                "Acquisition d'un socle de compétences fondamental pour des études supérieures en informatique et technologies.",
            ],
            skills: ['Mathématiques', 'Logique', 'Rigueur Analytique', 'Sciences'],
        },
    },
];

export const getExperience = (language) => {
    const lang = language === 'fr' ? 'fr' : 'en';
    return {
        work: workData.map((item) => ({
            id: item.id,
            company: item.company,
            ...item[lang],
            reference: item.reference
                ? {
                      name: item.reference.name,
                      company: item.reference.company,
                      role: item.reference.role[lang],
                  }
                : null,
        })),
        education: educationData.map((item) => ({
            id: item.id,
            institution: item.institution,
            ...item[lang],
        })),
    };
};
