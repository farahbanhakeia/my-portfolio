import type { L } from './LanguageContext'

const s = (en: string, fr: string): L => ({ en, fr })

export const ui = {
  skip: s('Skip to content', 'Aller au contenu'),
  nav: {
    about: s('About', 'À propos'),
    experience: s('Experience', 'Expérience'),
    skills: s('Skills', 'Compétences'),
    projects: s('Projects', 'Projets'),
    education: s('Education', 'Formation'),
    contact: s('Contact', 'Contact'),
    menuOpen: s('Open menu', 'Ouvrir le menu'),
    menuClose: s('Close menu', 'Fermer le menu'),
    main: s('Main navigation', 'Navigation principale'),
    language: s('Language', 'Langue'),
    themeToBlue: s('Switch to the blue theme', 'Passer au thème bleu'),
    themeToRose: s('Switch to the rose theme', 'Passer au thème rose'),
  },
  hero: {
    available: s('Open to opportunities', 'Ouverte aux opportunités'),
    intro: s(
      "Master's graduate in Data Science and Intelligent Systems. I combine data science, machine learning and web development to build predictive models, automate processes and ship reliable applications.",
      "Titulaire d'un Master en Sciences des Données et Systèmes Intelligents. J'associe data science, machine learning et développement web pour concevoir des modèles prédictifs, automatiser des processus et livrer des applications fiables.",
    ),
    viewProjects: s('View My Projects', 'Voir mes projets'),
    downloadCv: s('Download CV', 'Télécharger le CV'),
    photoAlt: s('Portrait of Farah Banhakeia', 'Portrait de Farah Banhakeia'),
  },
  about: {
    eyebrow: s('About me', 'À propos'),
    title: s('A versatile profile across data, AI and software', 'Un profil polyvalent entre data, IA et logiciel'),
    p1: s(
      "I hold a Master's degree in Data Science and Intelligent Systems (DSSI), with experience in AI engineering, data analysis, software development and optimization.",
      "Je suis titulaire d'un Master en Sciences des Données et Systèmes Intelligents (DSSI), avec une expérience en ingénierie IA, analyse de données, développement logiciel et optimisation.",
    ),
    p2: s(
      'My approach brings together Data Science, Machine Learning, Artificial Intelligence and web application development. I am particularly interested in predictive modeling, process automation, intelligent solutions and high-performance applications.',
      "Mon approche réunit Data Science, Machine Learning, Intelligence Artificielle et développement d'applications web. Je m'intéresse particulièrement à la modélisation prédictive, à l'automatisation des processus, aux solutions intelligentes et à la conception d'applications performantes.",
    ),
    p3: s(
      'Rigorous, autonomous and curious, I work with an analytical mindset and a strong motivation to keep learning.',
      "Rigoureuse, autonome et curieuse, je travaille avec un esprit analytique et une forte motivation à continuer d'apprendre.",
    ),
    expertiseTitle: s('Areas of expertise', "Domaines d'expertise"),
    expertise: [
      {
        title: s('Data Science & Analytics', 'Data Science & Analyse'),
        text: s('Exploration, statistics, KPIs and dashboards.', 'Exploration, statistiques, KPI et tableaux de bord.'),
      },
      {
        title: s('Machine Learning & AI', 'Machine Learning & IA'),
        text: s('Predictive modeling, computer vision and NLP.', 'Modélisation prédictive, vision par ordinateur et NLP.'),
      },
      {
        title: s('Full Stack Development', 'Développement Full Stack'),
        text: s('REST APIs and web applications, front to back.', 'API REST et applications web, du front au back.'),
      },
      {
        title: s('Optimization & Automation', 'Optimisation & Automatisation'),
        text: s('Constraint solving and automated data workflows.', 'Résolution de contraintes et traitements de données automatisés.'),
      },
    ],
    workflowTitle: s('From data to product', 'De la donnée au produit'),
    workflowLead: s(
      'The chain I work across, end to end.',
      "La chaîne sur laquelle j'interviens, de bout en bout.",
    ),
    workflow: [
      { title: s('Data', 'Données'), text: s('Collection, SQL, cleaning', 'Collecte, SQL, nettoyage') },
      { title: s('Analysis', 'Analyse'), text: s('EDA, statistics, KPIs', 'EDA, statistiques, KPI') },
      { title: s('Modeling', 'Modélisation'), text: s('Training, evaluation', 'Entraînement, évaluation') },
      { title: s('API', 'API'), text: s('REST services, automation', 'Services REST, automatisation') },
      { title: s('Application', 'Application'), text: s('Web interface, dashboards', 'Interface web, tableaux de bord') },
    ],
    facts: {
      degree: s('Degree', 'Diplôme'),
      degreeValue: s("Master's in Data Science and Intelligent Systems", 'Master Sciences des Données et Systèmes Intelligents'),
      location: s('Location', 'Localisation'),
      goal: s('Target roles', 'Postes visés'),
      goalValue: s(
        'Data Scientist, AI / ML Engineer, Data Analyst, Full Stack Developer',
        'Data Scientist, Ingénieure IA / ML, Data Analyst, Développeuse Full Stack',
      ),
    },
  },
  experience: {
    eyebrow: s('Experience', 'Expérience'),
    title: s('Professional experience', 'Expérience professionnelle'),
    more: s('Show all missions', 'Voir toutes les missions'),
    less: s('Show fewer', 'Réduire'),
    tech: s('Technologies used', 'Technologies utilisées'),
  },
  skills: {
    eyebrow: s('Technical skills', 'Compétences techniques'),
    title: s('Tools and methods I work with', 'Outils et méthodes que je pratique'),
  },
  projects: {
    eyebrow: s('Featured projects', 'Projets phares'),
    title: s('Selected work', 'Réalisations sélectionnées'),
    lead: s(
      'Every project links to its source code. Figures shown come from the repositories.',
      'Chaque projet renvoie vers son code source. Les chiffres affichés proviennent des dépôts.',
    ),
    details: s('Details', 'Détails'),
    code: s('GitHub', 'GitHub'),
    demo: s('Live demo', 'Démo'),
    features: s('Key features', 'Fonctionnalités principales'),
    technologies: s('Technologies', 'Technologies'),
    results: s('Verified results', 'Résultats vérifiés'),
    pipeline: s('How it works', 'Fonctionnement'),
    screenshots: s('Screenshots', "Captures d'écran"),
    close: s('Close', 'Fermer'),
    other: s('More on GitHub', 'Autres projets sur GitHub'),
    allRepos: s('All repositories', 'Tous les dépôts'),
    diagramAlt: s('Processing pipeline', 'Chaîne de traitement'),
    input: s('Input', 'Entrée'),
    output: s('Output', 'Sortie'),
  },
  education: {
    eyebrow: s('Education', 'Formation'),
    title: s('Academic background', 'Parcours académique'),
  },
  languages: {
    eyebrow: s('Languages', 'Langues'),
    title: s('Languages', 'Langues'),
  },
  contact: {
    eyebrow: s('Contact', 'Contact'),
    title: s("Let's talk about your next project", 'Parlons de votre prochain projet'),
    lead: s(
      'I am open to Data Scientist, AI Engineer, Machine Learning Engineer, Data Analyst and Full Stack Developer roles.',
      'Je suis ouverte aux postes de Data Scientist, Ingénieure IA, Machine Learning Engineer, Data Analyst et Développeuse Full Stack.',
    ),
    name: s('Name', 'Nom'),
    email: s('Email', 'E-mail'),
    message: s('Message', 'Message'),
    send: s('Send message', 'Envoyer le message'),
    note: s(
      'Sending opens your email application with the message ready to go.',
      "L'envoi ouvre votre application de messagerie avec le message prêt à partir.",
    ),
    required: s('Please fill in every field with a valid email address.', 'Merci de remplir tous les champs avec une adresse e-mail valide.'),
    opened: s(
      'Your email application should now be open. If nothing happened, write to me directly at the address shown here.',
      "Votre application de messagerie devrait être ouverte. Si rien ne s'est passé, écrivez-moi directement à l'adresse indiquée ici.",
    ),
    subject: s('Contact from your portfolio', 'Contact depuis votre portfolio'),
    copy: s('Copy email address', "Copier l'adresse e-mail"),
    copied: s('Copied', 'Copié'),
  },
  footer: {
    rights: s('All rights reserved.', 'Tous droits réservés.'),
    top: s('Back to top', 'Haut de page'),
  },
  external: s('(opens in a new tab)', '(nouvel onglet)'),
}
