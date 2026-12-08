import type { L } from '../i18n/LanguageContext'

export const profile = {
  name: 'Farah Banhakeia',
  email: 'farahbanhakeia01@gmail.com',
  linkedin: 'https://linkedin.com/in/farah-banhakeia-09591a41a/',
  github: 'https://github.com/farahbanhakeia',
  site: 'https://my-portfolio-liart-mu-58.vercel.app/',
  location: { en: 'Casablanca, Morocco', fr: 'Casablanca, Maroc' } as L,
  roles: [
    { en: 'Data Scientist', fr: 'Data Scientist' },
    { en: 'AI Engineer', fr: 'Ingénieure IA' },
    { en: 'Full Stack Developer', fr: 'Développeuse Full Stack' },
  ] as L[],
  cv: {
    en: { href: '/cv/Farah_Banhakeia_CV_EN.pdf', file: 'Farah_Banhakeia_CV_EN.pdf' },
    fr: { href: '/cv/Farah_Banhakeia_CV_FR.pdf', file: 'Farah_Banhakeia_CV_FR.pdf' },
  },
}
