# Ait Oujkal Farouk — Portfolio

Portfolio personnel de **Ait Oujkal Farouk**, développeur logiciel (.NET/C#, Full-Stack) et formateur IT à Bruxelles, à la recherche d'un poste de Développeur ou de Business Analyst IT (secteur public & privé).

🔗 **Site en production :** [https://farouk-aitoujkal.vercel.app/](https://farouk-aitoujkal.vercel.app/)

## Stack technique

- **Framework :** React 18
- **Build & Dev Server :** Vite 5
- **Routing :** React Router v7 (`BrowserRouter`)
- **Animations :** Framer Motion (avec support `prefers-reduced-motion`)
- **Styling :** CSS modulaire avec design tokens (variables CSS), thèmes clair/sombre
- **Icônes :** Lucide React
- **Formulaire de contact :** EmailJS (`@emailjs/browser`)
- **Analytics :** Vercel Analytics
- **Qualité :** ESLint + Prettier

## Structure du projet

```text
├── public/
│   ├── assets/
│   │   ├── documents/      # CV PDF
│   │   └── images/         # Visuels optimisés (WebP / OG)
│   ├── robots.txt
│   ├── sitemap.xml
│   └── site.webmanifest
├── src/
│   ├── components/         # Composants UI réutilisables et sections
│   ├── context/            # Contextes React (Langue FR/EN, Thème clair/sombre)
│   ├── data/               # Données structurées (profil, projets, compétences, parcours)
│   ├── locales/            # Dictionnaires d'internationalisation (fr.js, en.js)
│   ├── pages/              # Pages secondaires (Mentions légales, Confidentialité, 404)
│   ├── utils/              # Variantes d'animation
│   ├── App.jsx             # Routage et mise en page principale
│   ├── index.css           # Design tokens et styles globaux
│   └── main.jsx            # Point d'entrée React
├── index.html
├── vercel.json             # Réécriture SPA et en-têtes de sécurité HTTP
└── vite.config.js
```

## Installation et lancement local

### Prérequis

- Node.js >= 18
- npm

### Étapes

1. Cloner le dépôt :
   ```bash
   git clone https://github.com/faroukaitoujkal/my-portfolio.git
   cd my-portfolio
   ```
2. Installer les dépendances :
   ```bash
   npm install
   ```
3. Configurer les variables d'environnement :
   Copier `.env.example` vers `.env` et renseigner vos identifiants EmailJS :
   ```env
   VITE_EMAILJS_SERVICE_ID=your_emailjs_service_id_here
   VITE_EMAILJS_TEMPLATE_ID=your_emailjs_template_id_here
   VITE_EMAILJS_PUBLIC_KEY=your_emailjs_public_key_here
   ```
4. Lancer le serveur de développement :
   ```bash
   npm run dev
   ```
   Application accessible sur `http://localhost:5173`.

## Commandes utiles

- `npm run dev` — Démarre le serveur de développement Vite
- `npm run lint` — Vérifie la qualité JavaScript/React avec ESLint (`--max-warnings 0`)
- `npm run format` — Formate le code avec Prettier
- `npm run format:check` — Vérifie le formatage Prettier
- `npm run build` — Génère le build de production dans `dist/`
- `npm run preview` — Prévisualise le build de production localement

## Déploiement sur Vercel

- **Framework Preset :** Vite
- **Build Command :** `npm run build`
- **Output Directory :** `dist`
- **Variables d'environnement à configurer dans Vercel :**
  - `VITE_EMAILJS_SERVICE_ID`
  - `VITE_EMAILJS_TEMPLATE_ID`
  - `VITE_EMAILJS_PUBLIC_KEY`
- Les redirections SPA et les en-têtes de sécurité (`CSP`, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`) sont configurés dans `vercel.json`.

## Contact

- **Email :** [faroukaitoujkal@gmail.com](mailto:faroukaitoujkal@gmail.com)
- **LinkedIn :** [linkedin.com/in/farouk-aitoujkal](https://www.linkedin.com/in/farouk-aitoujkal/)
- **GitHub :** [github.com/faroukaitoujkal](https://github.com/faroukaitoujkal)
