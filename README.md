# Zohaib Jadoon — Software Developer Portfolio

A responsive Minimalist Neumorphism (Soft UI) developer portfolio built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**, translated directly from the Stitch **Portfolio Design System Generator** (`DESIGN.md` + Desktop & Mobile screens).

## Getting Started

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Type-check and build for production
npm run build
```

## Architecture & Design Token Mapping

- **`tailwind.config.js` & `src/index.css`** — Maps every color (`#E7EBEE` cool-gray surface, `#F5F7F9` highlight, `#252B30` slate text, `#E5004B` crimson-pink accent), typography scale (`Poppins`, `Inter`, `JetBrains Mono`), spacing rhythm, motion curve, and dual-tone neumorphic elevation shadow from `DESIGN.md`.
- **`src/data/portfolioData.ts`** — Separates all profile, navigation, services, projects, skills, resume, and contact data from markup.
- **`src/components/ui/`** — Canonical reusable Soft UI primitives (`Button`, `SurfaceCard`, `FilterChip`, `TechTag`, `InputField`, `Typography`, `Icon`, `SectionDivider`).
- **`src/components/sections/`** — Responsive page sections combining both the Desktop (1280px) and Mobile (390px) Stitch layouts, including interactive project category filtering, project detail modal, accessible ARIA resume tabs, mobile navigation drawer, CV toast notification, and contact form validation.
