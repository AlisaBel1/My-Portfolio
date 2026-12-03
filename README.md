# Alisa Biliavska — Portfolio

Personal portfolio site: projects, experience, skills and certificates.

**Stack:** React 19, Vite, plain CSS (no UI framework).

## What's inside

- Single-page layout: Hero, About, Skills, Projects & Experience, Contact
- Certificate viewer: modal with image preview and a link to the original PDF
- Custom cursor on mouse devices only; touch devices keep native behaviour
- Responsive down to 360px, keyboard focus styles, `prefers-reduced-motion` support

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run lint
```

## Structure

```text
src/
├── components/   Nav, Cursor, CertModal
├── sections/     Hero, About, Skills, Projects, Contact
└── styles/       globals.css (colors, fonts, base styles)
public/
├── certs/        certificate PDFs + .webp previews
└── alisa-hero.webp
```

## Contact

[LinkedIn](https://www.linkedin.com/in/alisa-biliavska-9a771b349) · [GitHub](https://github.com/AlisaBel1) · alisa.programmerhack@gmail.com
