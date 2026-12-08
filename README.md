# Farah Banhakeia · Portfolio

Personal portfolio of Farah Banhakeia, Data Scientist, AI Engineer and Full Stack Developer.

Live: https://my-portfolio-liart-mu-58.vercel.app/

## Stack

React 19, TypeScript, Vite, Tailwind CSS 4, Framer Motion, lucide-react, simple-icons.

## Structure

```
src/
  data/          Content: profile, experience, skills, projects, education (EN + FR)
  i18n/          Language context, provider and interface strings
  components/    Navbar, project cover and dialog, icons, reveal animation
  sections/      Hero, About, Experience, Skills, Projects, Education, Contact, Footer
public/
  cv/            Downloadable CV (EN and FR)
```

All text lives in `src/data` and `src/i18n/strings.ts` as `{ en, fr }` pairs, so content
can be edited without touching the components.

## Editing content

- **Experience, skills, projects, education**: edit the matching file in `src/data`.
- **CV**: replace `public/cv/Farah_Banhakeia_CV_EN.pdf` and `Farah_Banhakeia_CV_FR.pdf`.
- **Project demo link**: set `demo` on a project in `src/data/projects.ts`. The button
  only appears when the field is set.

## Scripts

```bash
npm install
npm run dev      # local development
npm run build    # type-check and production build
npm run lint     # oxlint
npm run preview  # preview the production build
```
