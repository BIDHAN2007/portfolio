# Bidhan — Personal Developer Portfolio

A dark futuristic, interactive personal developer portfolio built with **React**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**.

## Highlights

- **Dark Futuristic Visual System** — Deep black/charcoal surfaces with electric blue, violet, and subtle cyan accents, glassmorphic panels, `Space Grotesk`, `Inter`, and `JetBrains Mono`.
- **Interactive Motion** — Scroll progress hairline, `layoutId` active nav & skill filter indicators, pointer-responsive hero spotlight & 3D-inspired orbital composition, magnetic buttons, and full `prefers-reduced-motion` support.
- **Sections** — Home (Hero), About, Skills & Technologies, Featured Projects (`CampusConnect`), Learning Journey / Experience, and Contact.
- **Centralized Content** — Edit profile details, links, skills, projects, and journey items in [`src/data/portfolio.ts`](./src/data/portfolio.ts).

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Customizing Placeholders

Update `emailPlaceholder` and `linkedinPlaceholder` in [`src/data/portfolio.ts`](./src/data/portfolio.ts), and connect the contact form in [`src/components/Contact.tsx`](./src/components/Contact.tsx) to a backend service (such as Formspree, Resend, or a serverless API route).
