import type { L } from '../i18n/LanguageContext'

export type SkillCategoryId =
  | 'programming'
  | 'datascience'
  | 'ai'
  | 'fullstack'
  | 'databases'
  | 'dataeng'
  | 'devops'

export interface SkillCategory {
  id: SkillCategoryId
  title: L
  skills: string[]
}

/**
 * Skills are listed as confirmed by Farah. No proficiency levels are shown on
 * purpose: none have been measured or certified.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: { en: 'Programming & Data', fr: 'Programmation & Data' },
    skills: ['Python', 'SQL', 'Java', 'JavaScript', 'TypeScript', 'Pandas', 'NumPy'],
  },
  {
    id: 'datascience',
    title: { en: 'Data Science & Machine Learning', fr: 'Data Science & Machine Learning' },
    skills: [
      'Exploratory Data Analysis',
      'Statistical Analysis',
      'Data Cleaning & Preparation',
      'Predictive Modeling',
      'Scikit-learn',
      'Model Evaluation',
      'Classification & Prediction',
    ],
  },
  {
    id: 'ai',
    title: { en: 'Artificial Intelligence', fr: 'Intelligence Artificielle' },
    skills: [
      'Machine Learning',
      'Deep Learning',
      'PyTorch',
      'TensorFlow',
      'Hugging Face',
      'Transformers',
      'Large Language Models (LLMs)',
      'LangChain',
      'Computer Vision',
      'YOLO',
      'OpenCV',
    ],
  },
  {
    id: 'fullstack',
    title: { en: 'Full Stack Development', fr: 'Développement Full Stack' },
    skills: [
      'React.js',
      'Angular',
      'Node.js',
      'Express.js',
      'Spring Boot',
      'FastAPI',
      'REST API',
      'JWT Authentication',
    ],
  },
  {
    id: 'databases',
    title: { en: 'Databases', fr: 'Bases de données' },
    skills: ['MySQL', 'PostgreSQL', 'MongoDB'],
  },
  {
    id: 'dataeng',
    title: { en: 'Data Engineering & BI', fr: 'Data Engineering & BI' },
    skills: [
      'ETL / ELT',
      'Data Pipelines',
      'Data Processing',
      'Data Quality',
      'Power BI',
      'KPI & Reporting',
    ],
  },
  {
    id: 'devops',
    title: { en: 'DevOps & Tools', fr: 'DevOps & Outils' },
    skills: ['Git', 'GitHub', 'Docker', 'Linux', 'API Testing', 'CI/CD fundamentals'],
  },
]
