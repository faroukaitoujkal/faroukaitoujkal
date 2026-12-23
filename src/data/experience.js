const workData = [
    {
        id: 'espace-forma',
        company: 'Espace Forma',
        en: {
            period: 'Sep 2026 - Present',
            role: 'IT Trainer',
            location: 'Brussels, Belgium',
            description:
                'Hands-on IT training covering general computer skills, software applications, digital literacy, and programming fundamentals for varied audiences.',
            points: [
                'Deliver practical IT training modules covering general computer skills, everyday software applications, and digital literacy, alongside programming fundamentals.',
                'Adapt training content and pace to varied audiences: children, senior citizens, and titres-services workers.',
                'Support trainees individually, explaining IT and software concepts in clear, accessible terms.',
            ],
            skills: [
                'General IT',
                'Digital Literacy',
                'Software Applications',
                'Programming Fundamentals',
                'Pedagogy',
                'Individual Mentoring',
            ],
        },
        fr: {
            period: 'Sept 2026 - Présent',
            role: 'Formateur IT',
            location: 'Bruxelles, Belgique',
            description:
                'Formations pratiques en informatique générale, logiciels, culture numérique et bases de la programmation auprès de publics variés.',
            points: [
                "Animation de formations pratiques couvrant l'informatique générale, l'utilisation de logiciels et la culture numérique, ainsi que les bases de la programmation.",
                'Adaptation du contenu et du rythme à des publics variés : enfants, seniors et travailleurs titres-services.',
                'Accompagnement individuel des apprenants avec des explications claires et accessibles.',
            ],
            skills: [
                'Informatique générale',
                'Culture numérique',
                'Logiciels',
                'Bases de programmation',
                'Pédagogie',
                'Accompagnement',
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
                "Contributed to the company's internal CRM within an Agile team delivering in sprints.",
            points: [
                'Designed and built, from front-end to back-end, a real-time notification system based on WebSockets using Node.js, TypeScript, and PostgreSQL.',
                'Notified employees instantly of task assignments and reminders.',
                'Worked on relational data modeling and SQL queries under PostgreSQL to persist and manage notifications reliably.',
                'Collaborated within an Agile team delivering features in sprints, using Git, Kanban, and Jira.',
            ],
            skills: ['WebSockets', 'Node.js', 'TypeScript', 'PostgreSQL', 'Agile / Sprints', 'Git'],
        },
        fr: {
            period: 'Janv 2025 - Juin 2025',
            role: 'Développeur Consultant (Stage)',
            location: 'Bruxelles, Belgique',
            description:
                "Contribution au CRM interne de l'entreprise au sein d'une équipe Agile livrant par sprints.",
            points: [
                'Conception et développement, du front-end au back-end, d’un système de notifications temps réel basé sur WebSockets (Node.js, TypeScript, PostgreSQL).',
                'Notification instantanée des collaborateurs pour les attributions de tâches et les rappels.',
                'Modélisation relationnelle et requêtes sous PostgreSQL pour la persistance et la fiabilité des notifications.',
                'Travail en équipe Agile par sprints avec suivi sur Jira, Kanban et gestion de versions via Git.',
            ],
            skills: ['WebSockets', 'Node.js', 'TypeScript', 'PostgreSQL', 'Agile / Sprints', 'Git'],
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
                'Higher education (Haute École) program focused on software development, OOP, systems architecture, and web development.',
            points: [
                'Object-Oriented Programming & Patterns: Java, C#, TypeScript, MVC architectures.',
                'Database Systems: Relational modeling, SQL, PL/SQL, indexing and transactions.',
                'Web & Distributed Systems: Angular, React, Node.js, WebSockets, real-time communication.',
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
                'Formation en haute école axée sur le développement logiciel, la programmation orientée objet, la conception de bases de données et les technologies web.',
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
