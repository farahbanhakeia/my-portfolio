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
    technologies: [
      'Python', 'CSP', 'JavaScript', 'React', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose',
      'REST API', 'JWT', 'Docker', 'GitHub Actions', 'Git', 'Agile',
    ],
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
    technologies: [
      'SQL', 'PostgreSQL', 'Power BI', 'Data Analysis', 'KPI', 'Java', 'Spring Boot', 'Angular', 'REST API',
    ],
  },
]
