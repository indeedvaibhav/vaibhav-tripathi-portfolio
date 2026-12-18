# Vaibhav Tripathi — Portfolio

An editorial portfolio built with React, TypeScript, Vite, Tailwind CSS, GSAP, Framer Motion, Lenis and Three.js. It highlights full-stack work, Java and backend engineering, AI/ML learning, selected projects, education and hackathon work.

The layout and interaction patterns are adapted from [Aditya-dxt/Portfolio](https://github.com/Aditya-dxt/Portfolio), which its README identifies as MIT licensed. The original owner's photos, resume, contact details and personal project assets have been removed.

## Run locally

```bash
npm install
npm run dev
```

## Update profile content

Most portfolio content lives in `src/data/portfolio.ts`: identity, tech stack, project descriptions and links, education, hackathons and social links. Update `index.html` for search and social preview metadata. Add your own project images under `public/images/` and connect them in the relevant data or component when available.

The contact form is wired to FormSubmit at the public contact address in `src/data/portfolio.ts`. FormSubmit may require one-time email activation. For production email delivery, configure `RESEND_API_KEY` and `RESEND_FROM` for the Vercel API endpoint.

## Build

```bash
npm run build
npm run preview
```
