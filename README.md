# Rishikesh Gopal — 3D Personal Portfolio

Modern 3D personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Three.js**, **React Three Fiber**, **Drei**, **GSAP**, **Motion**, and **Tailwind CSS v4**.

## Content Architecture (Easy Editing)

All portfolio content is decoupled from 3D rendering code in `src/data/`:

- `src/data/profile.ts` — Name, Hero headline & intro, About bio, social links, and the 3 downloadable resume tracks (`Balanced`, `AI / ML`, `SDE`).
- `src/data/experience.ts` — Internships, research domains, and the ICVGIP 2025 publication.
- `src/data/projects.ts` — Verified projects, architecture highlights, metrics, and GitHub links.
- `src/data/skills.ts` — Categorized skill groups and 3D badge geometry mapping.
- `src/data/education.ts` — IIIT Vadodara degree, coursework, achievements, and leadership roles.

## Resume Downloads

Three tailored PDF resumes live in `public/resumes/`:
- `Rishikesh_Gopal_Balanced_Resume.pdf`
- `Rishikesh_Gopal_AI_ML_Resume.pdf`
- `Rishikesh_Gopal_SDE_Resume.pdf`

Replace those PDFs with updated exports at any time without touching any component code.

## Scripts

```bash
npm run dev
npm run typecheck
npm run build
npm run start
```
