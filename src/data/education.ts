import type { L } from '../i18n/LanguageContext'

export interface Degree {
  period: string
  title: L
  school: L
}

export const education: Degree[] = [
  {
    period: '2024 – 2026',
    title: {
      en: "Master's degree in Data Science and Intelligent Systems (DSSI)",
      fr: 'Master Sciences des Données et Systèmes Intelligents (DSSI)',
    },
    school: {
      en: 'Faculty of Applied Sciences of Nador · Mohammed Premier University',
      fr: 'Faculté des Sciences Appliquées de Nador · Université Mohammed Premier',
    },
  },
  {
    period: '2020 – 2024',
    title: {
      en: "Bachelor's degree in Mathematics and Computer Science",
      fr: 'Licence Mathématiques et Informatique',
    },
    school: {
      en: 'Faculty of Applied Sciences of Nador · Mohammed Premier University',
      fr: 'Faculté des Sciences Appliquées de Nador · Université Mohammed Premier',
    },
  },
  {
    period: '2020',
    title: {
      en: 'Baccalaureate in Mathematical Sciences B (French option)',
      fr: 'Baccalauréat Sciences Mathématiques B, option français',
    },
    school: {
      en: 'Abdelkrim El Khattabi High School, Nador',
      fr: 'Lycée Abdelkrim El Khattabi, Nador',
    },
  },
]

export interface SpokenLanguage {
  name: L
  level: L
  code: string
}

export const spokenLanguages: SpokenLanguage[] = [
  {
    code: 'AR',
    name: { en: 'Arabic', fr: 'Arabe' },
    level: { en: 'Native language', fr: 'Langue maternelle' },
  },
  {
    code: 'FR',
    name: { en: 'French', fr: 'Français' },
    level: { en: 'Fluent', fr: 'Courant' },
  },
  {
    code: 'EN',
    name: { en: 'English', fr: 'Anglais' },
    level: { en: 'Fluent', fr: 'Courant' },
  },
]
