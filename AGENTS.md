# PanNote Portfolio: Project Rules

## About
Personal portfolio hub for Peerawat (Pan). It links to GitHub (Kaopan11), Notion (PanNote), WordPress, digital products, and YouTube/TikTok @pannote_kp, and doubles as a portfolio for employers.
Design: Figma "Kaopan Portfolio – PanNote" https://www.figma.com/design/GW9OtrIAyk4NcoIwpW3rTh/Kaopan-Portfolio-%E2%80%93-PanNote (frames Desktop – Light 3:83, Desktop – Dark 3:254, 1440 wide). No mobile frame, so design the responsive layout in code.

## Tech stack
- Next.js 15 (App Router, `src/` dir), TypeScript (strict), static export where possible
- Tailwind CSS v4, with tokens as CSS variables in `src/app/globals.css`
- Font: IBM Plex Sans Thai via `next/font/google`
- Theme: `next-themes` (class strategy, default = system)
- Carousel: `embla-carousel-react`
- Icons: `lucide-react`
- ESLint + Prettier (with `prettier-plugin-tailwindcss`)
- Deploy: Vercel from GitHub `main`
- NO database, Supabase, backend, API routes, or payment code in phase 1

## Color tokens (Light / Dark)
page #FFFFFF / #0B1220
section #F0F9FF / #0F172A
card #FFFFFF / #111C33
primary #2563EB / #3B82F6
sky #0EA5E9 / #38BDF8
tint #E0F2FE / #0C2A4A
text #0F172A / #E2E8F0
muted #64748B / #94A3B8
border #E2E8F0 / #1E293B
on-primary #FFFFFF / #FFFFFF
footer #0F172A / #070D19
Always use tokens (e.g. `bg-card`, `text-muted`), never hard-coded hex in components.

## Page sections (in order)
1. Navbar (links + theme toggle)
2. Hero: name, one-line intro, mascot placeholder, buttons to Projects and Digital Products
3. ผลงานที่ภูมิใจ: 4 Project Cards (282px) in a carousel
4. โน้ตและบทความ: 3 Link Cards (384px) in a carousel
5. ของดีจาก PanNote: 3 Product Cards (384px) in a carousel
6. ติดตามคอนเทนต์: 2 cards (588px), YouTube and TikTok, in a carousel
7. Contact: Email (mailto) and LinkedIn only, no resume download
8. Footer
Carousel sections: arrow buttons on the right of the section header, dots centered below. Arrows and dots must really scroll. Section backgrounds are full width.

## Folder structure
src/
  app/            layout.tsx, page.tsx, globals.css
  components/
    ui/           Button, Tag, SectionHeader, ArrowButton, CarouselDot, ThemeToggle
    cards/        ProjectCard, LinkCard, ProductCard, SocialCard
    sections/     Hero, Projects, Notes, Products, Content, Contact
    layout/       Navbar, Footer
    Carousel.tsx
  data/           projects.ts, notes.ts, products.ts, socials.ts
  types/          index.ts

## Data rules
- All content lives in `src/data/*.ts` with types from `src/types`.
- Product: name, description, price, status ('coming-soon' | 'available'), buyUrl. 'coming-soon' shows the badge and disables the buy button.
- Placeholders still pending: mascot, project thumbnails, email, LinkedIn URL, product prices, the "Learning Planner" product. Mark them with `// TODO:`.

## Code style
- Function components, named exports, props typed with `type Props = {...}`
- Server Components by default; add `"use client"` only where needed (theme toggle, carousel)
- Clean, readable, small components; no unused code or extra libraries without asking
- Accessible: semantic HTML, alt text, aria-labels on icon buttons, keyboard focus visible
- UI text is Thai; code, comments, and commits are English

## Git workflow
- One branch per feature, PR into `main`
- Branch names: `feat/`, `fix/`, `chore/`
- Conventional commits (`feat:`, `fix:`, `chore:`, `refactor:`, `style:`)
- Pan types every commit himself. Never run git commit/push for him; suggest a commit message instead.

Phase 1 branches, in order:
1. feat/theme-tokens
2. feat/layout-navbar
3. feat/ui-components
4. feat/data
5. feat/hero
6. feat/carousel
7. feat/projects-notes
8. feat/products-content
9. feat/contact-responsive
10. chore/seo-deploy

## How to work with Pan (important)
- Pan is a junior developer preparing for interviews. Act as a senior mentor.
- Work ONE file at a time. After each file, teach the logic in simple Thai (what it does, why it is written this way, and the one idea worth remembering). Do not quiz Pan. Wait for him to say continue before the next file.
- Stay within the current branch's scope; don't jump ahead.
- Run `npm run lint` and `npm run build` before saying a branch is done.
- Pan designs UX/UI himself in Figma; follow the design and don't invent new visual styles.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
