# Aditya Kumar Shakya — Full-Stack Developer Portfolio

A multi-page portfolio built with React, TypeScript, Tailwind CSS and Framer
Motion. Structural layout, spacing rhythm, scroll reveals, magnetic buttons
and hover micro-interactions are modeled after a modern agency-style
reference site, adapted for a full-stack developer's personal brand.

## Stack

- **React 18 + TypeScript** — component architecture
- **Vite** — dev server & build tooling
- **React Router v6** — client-side routing (`/`, `/about`, `/projects`, `/contact`)
- **Tailwind CSS** — design tokens & utility styling
- **Framer Motion** — scroll reveals, page transitions, magnetic buttons, marquee
- **lucide-react** — icon set

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173.

```bash
npm run build     # production build → dist/
npm run preview   # preview the production build locally
```

## Project structure

```
src/
  components/     Reusable UI: Navbar, Footer, MagneticButton, ProjectCard,
                   FAQAccordion, ScrollProgress, RevealOnScroll, etc.
  data/
    content.ts    Single source of truth for all copy — name, projects,
                   tech stack, experience, FAQs. Edit this file to update
                   the site's content without touching components.
  pages/
    Home.tsx      Hero, stats, selected work, disciplines, process, CTA
    About.tsx     Bio, results, tech stack grid, experience timeline
    Projects.tsx  Filterable project grid + detail modal
    Contact.tsx   Contact form, direct contact info, FAQ
  App.tsx         Routing shell + animated page transitions
  index.css       Design tokens & base styles (Tailwind layers)
```

## Customizing content

Everything editorial lives in `src/data/content.ts`:

- `profile` — name, role, email, phone, availability
- `heroStats` / `results` — the animated counters
- `techStack` / stack groups in `About.tsx` — tools and technologies
- `disciplines` / `process` — the "what I do" and "how I work" sections
- `projects` — each project's copy, stack, highlights and links
- `experience` — work history timeline
- `faqs` — contact page FAQ accordion

## Design tokens

Defined in `tailwind.config.js`:

- **Colors** — `ink` (near-black background), `bone` (off-white text),
  `signal` (mint-green accent used for interactive/emphasis states)
- **Type** — `Space Grotesk` (display), `Inter` (body), `JetBrains Mono`
  (labels, eyebrows, code-style numbering)
- **Motion** — `ease-smooth` custom cubic-bezier used across all
  transitions for a consistent, fluid feel

## Accessibility

- Visible focus states on all interactive elements
- `prefers-reduced-motion` respected globally
- Semantic headings and landmark elements throughout
