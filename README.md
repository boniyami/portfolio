# Boni Yamin — Developer Portfolio

Responsive, ATS- and recruiter-friendly personal developer portfolio built with **React**, **TypeScript**, and **Vite**.

## Features

- **High-Contrast Developer Aesthetic**: Dark mode default with one-click crisp Light mode toggle (`localStorage` persisted).
- **Accessible & ATS-Friendly**: Semantic landmarks (`header`, `main`, `section`, `footer`), skip-to-content link, keyboard-accessible modal (`Escape` + backdrop close), and print-friendly CSS (`Print / Save PDF`).
- **Filterable Projects Showcase**: Category tabs (`All`, `Full-Stack / .NET`, `Node.js / Express`, `Frontend`, `Databases`) plus a detail modal highlighting architecture and stack details.
- **Modular Data Layer**: All profile, skill, project, and timeline entries live in `src/data/portfolioData.ts` for easy updates.

## Local Development

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```

## Customizing Contact & Resume Links

Update `PROFILE` in `src/data/portfolioData.ts` to replace the placeholder `linkedinUrl`, `email`, and `resumeUrl` values with your live links.
