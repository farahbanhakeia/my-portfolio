import type { L } from '../i18n/LanguageContext'
import logoCmc from '../assets/images/logo-cmc.png'
import logoMarsa from '../assets/images/logo-marsa-maroc.jpg'

export interface Experience {
  id: string
  company: string
  /** Short initials shown when no logo is available. */
  monogram: string
  logo?: string
  role: L
  period: L
  kind?: L
  summary: L
  missions: L[]
  technologies: string[]
}

export const experiences: Experience[] = [
  {
    id: 'gotoschool',
    company: 'GoToSchool',
    monogram: 'GS',
    role: { en: 'Junior AI Engineer', fr: 'Ingénieure IA Junior' },
    period: { en: '2024 – 2026', fr: '2024 – 2026' },
    summary: {
      en: 'Data and AI work for a digital education platform, from data preparation to intelligent features shipped inside the product.',
      fr: "Travail data et IA pour une plateforme numérique éducative, de la préparation des données aux fonctionnalités intelligentes intégrées au produit.",
    },
    missions: [
      {
        en: 'Extracted, cleaned and prepared data with Python and SQL.',
        fr: 'Exploitation, nettoyage et préparation des données avec Python et SQL.',
      },
      {
        en: 'Carried out exploratory and statistical analyses.',
        fr: "Réalisation d'analyses exploratoires et statistiques.",
      },
      {
        en: 'Identified trends, anomalies and relevant variables.',
        fr: 'Identification des tendances, anomalies et variables pertinentes.',
      },
      {
        en: 'Took part in developing, training and evaluating Machine Learning models.',
        fr: "Participation au développement, à l'entraînement et à l'évaluation de modèles de Machine Learning.",
      },
      {
        en: 'Automated data processing workflows.',
        fr: 'Automatisation des traitements de données.',
      },
      {
        en: 'Developed APIs and integrated intelligent features into applications.',
        fr: "Développement d'API et intégration de fonctionnalités intelligentes dans des applications.",
      },
      {
        en: 'Designed indicators and visualizations to track performance.',
        fr: "Conception d'indicateurs et de visualisations pour le suivi des performances.",
      },
      {
        en: 'Contributed to the design and improvement of a digital education platform.',
        fr: "Participation à la conception et à l'amélioration d'une plateforme numérique éducative.",
      },
      {
        en: 'Collaborated on digital solutions dedicated to learning and educational support.',
        fr: "Collaboration technique autour de solutions digitales dédiées à l'apprentissage et à l'accompagnement pédagogique.",
      },
    ],
    technologies: ['Python', 'SQL', 'Machine Learning', 'Data Analysis', 'REST API', 'Web Development'],
  },
  {
    id: 'cmc',
    company: 'CMC Oriental',
    monogram: 'CMC',
    logo: logoCmc,
    role: {
      en: 'AI & Optimization Engineering Intern',
      fr: 'Stagiaire en ingénierie IA & optimisation',
    },
    period: { en: '2026 · 6 months', fr: '2026 · 6 mois' },
    kind: { en: 'Internship', fr: 'Stage' },
    summary: {
      en: 'Built a constraint engine that automates academic timetabling and integrated it into a web application.',
      fr: "Conception d'un moteur de contraintes qui automatise la planification académique, intégré dans une application web.",
    },
    missions: [
      {
        en: 'Developed a constraint engine in Python to optimize academic planning.',
        fr: "Développement en Python d'un moteur de contraintes pour optimiser la planification académique.",
      },
      {
        en: 'Modeled constraints on groups, trainers, rooms and modules.',
        fr: 'Modélisation de contraintes liées aux groupes, formateurs, salles et modules.',
      },
      {
        en: 'Handled availabilities and prevented timetable conflicts.',
        fr: "Gestion des disponibilités et prévention des conflits d'emploi du temps.",
      },
      { en: 'Designed REST APIs.', fr: "Conception d'API REST." },
      {
        en: 'Managed data interactions with MongoDB.',
        fr: 'Gestion des interactions avec MongoDB.',
      },
      {
        en: 'Integrated the solution into a web application.',
        fr: "Intégration de la solution dans une application web.",
      },
      {
        en: 'Worked with the technical team following an Agile approach.',
        fr: "Collaboration avec l'équipe technique selon une approche Agile.",
      },
    ],
    technologies: ['Python', 'CSP', 'MongoDB', 'REST API', 'React', 'Node.js', 'Express.js', 'Git'],
  },
  {
    id: 'marsa',
    company: 'Marsa Maroc',
    monogram: 'MM',
    logo: logoMarsa,
    role: {
      en: 'Data Analyst / Development Intern',
      fr: 'Stagiaire Data Analyst / Développement',
    },
    period: { en: '2023 · 6 months', fr: '2023 · 6 mois' },
    kind: { en: 'Internship', fr: 'Stage' },
    summary: {
      en: 'Turned operational data into KPIs and interactive dashboards, and contributed to software development.',
      fr: 'Transformation de données opérationnelles en KPI et tableaux de bord interactifs, avec une contribution au développement logiciel.',
    },
    missions: [
      {
        en: 'Prepared and analyzed operational data.',
        fr: 'Préparation et analyse de données opérationnelles.',
      },
      {
        en: 'Extracted and queried data with SQL.',
        fr: 'Extraction et exploitation des données avec SQL.',
      },
      { en: 'Created and monitored KPIs.', fr: "Création et suivi d'indicateurs KPI." },
      {
        en: 'Designed interactive dashboards with Power BI.',
        fr: 'Conception de tableaux de bord interactifs avec Power BI.',
      },
      {
        en: 'Used data to answer operational needs.',
        fr: "Participation à l'exploitation des données pour répondre aux besoins opérationnels.",
      },
      {
        en: 'Contributed to software development activities.',
        fr: 'Contribution à des activités de développement logiciel.',
      },
    ],
    technologies: ['SQL', 'Power BI', 'Data Analysis', 'PostgreSQL', 'Angular', 'Spring Boot'],
  },
]
