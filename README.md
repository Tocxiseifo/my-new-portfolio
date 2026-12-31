# Seif Ahmad — Portfolio

A single-page portfolio for **Seif Ahmad**, a Full-Stack Software Engineer based in Alexandria, Egypt. It presents selected full-stack projects, a technical toolkit, a short background, and contact links. Built with React 19, TypeScript, Vite 8, Tailwind CSS v4, Material UI, and Motion.

**Live Demo:** [my-new-portfolio-gamma-eight.vercel.app](https://my-new-portfolio-gamma-eight.vercel.app/)

## Screenshots

![Portfolio home page on desktop](docs/screenshots/portfolio-home.webp)

![Portfolio home page on mobile](docs/screenshots/portfolio-mobile.webp)

## Features

- Animated hero with portrait hover effect and links to the projects section and GitHub
- Selected-work section featuring four verified projects: Vesper (frontend + API), Online Coaching Platform, Shoply, and Commerce (frontend + API)
- Desktop hover previews for project screenshots and inline project links on all screen sizes
- Skills section with ten illustrated skill cards and a row of additional technologies
- About section with a portrait and a resume-consistent professional summary
- Contact section with Email, LinkedIn, GitHub, Facebook, Instagram, and WhatsApp links
- Fixed desktop navigation with a scroll-progress indicator and an accessible mobile drawer
- Responsive layout from small phones up to wide desktops
- Page title, description, theme color, and Open Graph title/description metadata
- Locally bundled display font, optimized WebP images, and no third-party runtime scripts
- ESLint 9 and strict TypeScript checks pass

## Architecture

```text
Browser (static React 19 SPA on Vercel)
   │
   └── App.tsx — single scrolling page
         ├── NavBar (desktop) / Drawer (mobile, Material UI)
         ├── HeroSection
         ├── ProjectSection
         │     └── projectListData.ts — project copy, stacks, links, screenshots
         ├── MySkillsSection
         │     └── SkillsData.ts — skill cards and icons
         ├── AboutMeSection
         │     └── AboutMeData.ts — portrait and summary
         └── ContactSection
               └── ContactData.ts — social and email links
```

- The site is a single page with hash anchors (`#home`, `#Projects`, `#skills`, `#About`, `#Contact`); there is no router or server-side rendering.
- `App.tsx` lays out the sections and resets scroll position and browser scroll restoration on load.
- Content lives in small typed data modules next to each section so text and links can be updated without touching layout code.
- `useMouse` tracks pointer coordinates for the desktop project hover preview. The preview is only rendered on `xl` screens (1280 px and wider).
- Styling uses Tailwind CSS v4 utilities plus theme tokens in `src/index.css`. Material UI provides the mobile app bar, drawer, and icons.
- Motion (`motion/react`) handles entrance animations, the hero portrait hover effect, and the scroll-progress bar.
- The project is deployed as static files (`dist/`) and needs no server runtime or database.

## Tech Stack

| Area | Tools |
|---|---|
| UI | React 19.2, React DOM 19.2 |
| Language | TypeScript 5.9 |
| Build | Vite 8, `@vitejs/plugin-react`, React Compiler Babel plugin |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Component library and icons | Material UI 7, Emotion, `@mui/icons-material` |
| Animation | Motion 12 (`motion/react`) |
| Linting | ESLint 9, TypeScript ESLint, React Hooks and React Refresh plugins |
| Deployment | Static hosting on Vercel |

The skills shown on the page (JavaScript, TypeScript, React, Tailwind CSS, Motion, Axios, shadcn/ui, Material UI, React Router, Node.js, Next.js, Express.js, MongoDB, Mongoose, Socket.IO, JWT, React Hook Form, Zod, Git, GitHub, Vercel) describe the author's toolkit across projects; they are not all dependencies of this repository.

## Folder Structure

```text
my-new-portfolio/
├── docs/
│   └── screenshots/                        # README screenshots (WebP)
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   ├── Fonts/                          # Uni Sans Heavy Italic + license PDF
│   │   └── images/                         # Optimized portrait images
│   ├── components/
│   │   ├── About Me Section/               # About layout, data, portrait image
│   │   ├── Contact Section/                # Contact layout and link data
│   │   ├── LayOut/                         # Desktop navbar and mobile drawer
│   │   ├── MySkills Section/               # Skill cards, icons, and data
│   │   ├── PojectSection/                  # Projects layout, data, screenshots
│   │   └── HeroSection.tsx
│   ├── Hooks/
│   │   └── useMouse.ts                     # Pointer tracking for hover previews
│   ├── App.css                             # Font face and base scroll styles
│   ├── App.tsx                             # Page composition
│   ├── index.css                           # Tailwind import and theme tokens
│   └── main.tsx
├── index.html
├── eslint.config.js
├── vite.config.ts
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
└── package.json
```

## Project Structure

- **Sections:** each visual section has its own folder or file under `src/components/`, together with a `*Data.ts` file when it renders repeated or editable content.
- **Content:** `projectListData.ts` is the source of truth for project names, descriptions, stacks, images, and links. `ContactData.ts` holds email and social URLs; `AboutMeData.ts` holds the About copy.
- **Styling:** Tailwind v4 tokens (`--color-main-color`, `--font-seif`, `--breakpoint-1440`) are declared in `src/index.css`. The self-hosted `seif` font is loaded in `src/App.css` and used for display headings; body copy uses the system sans-serif stack.
- **Images:** portraits and project previews are imported through Vite and emitted as hashed, optimized assets. Source screenshots live in `src/components/PojectSection/Images/`.
- **Navigation:** desktop links use smooth scroll via CSS; the mobile drawer closes before scrolling to the selected anchor.
- **Folder names:** `PojectSection`, `LayOut`, and folder names containing spaces are preserved from the original project to avoid churn in imports.

## Installation

### Prerequisites

- Node.js 20 or newer (tested on Node 24)
- npm

### Run locally

```bash
git clone https://github.com/Tocxiseifo/my-new-portfolio.git
cd my-new-portfolio
npm install
npm run dev
```

Open the URL printed by Vite (by default [http://localhost:5173](http://localhost:5173)).

### Production build

```bash
npm run lint
npm run build
npm run preview
```

`npm run build` runs `tsc -b` and then `vite build`, writing static output to `dist/`. Deploy `dist/` to Vercel or any static host. No SPA rewrites are needed because navigation is hash-based on a single page.

## Environment Variables

This project has no environment variables and no `.env.example`.

- No API keys, tokens, or secrets are used.
- Project links, contact links, and copy are stored in the `src/components/**` data files.

## API

Not applicable. The site is fully static and calls no APIs at runtime. All links to live demos and repositories are plain external anchors opening in a new tab.

## Engineering Decisions

- **Single-page layout with hash navigation:** a portfolio with five sections does not need a router or multiple routes; anchors keep the site fast, simple to host, and easy to share.
- **Content in typed data modules:** project, skill, about, and contact content can be edited by a non-layout change and is checked by TypeScript.
- **`motion/react` imports:** all animations import from the installed `motion` package. Previous imports from `framer-motion` (not listed in `package.json`) were replaced so the project builds from a clean install.
- **Material UI for navigation only:** MUI's temporary drawer and app bar provide keyboard and focus handling for the mobile menu, while Tailwind handles the rest of the layout.
- **Hover previews limited to large screens:** floating previews require pointer hover and enough viewport space, so project information and links remain inline everywhere and previews only render at `xl` and above.
- **Verified, consistent content:** project names, links, stacks, role, and contact details match the author's resume and repository READMEs. The Online Coaching Platform is shown with a live demo only because its source repositories are private, and Commerce is shown without a live demo because it is not deployed.
- **Image optimization and cleanup:** duplicate desktop screenshots, unused portraits, unused font weights, starter SVGs, and a bundled ZIP were removed; the remaining portraits, about photo, and project screenshots were converted to WebP, and the large About photo was resized for the web.
- **Display font with body sans:** the self-hosted Uni Sans font is used for headings and labels for brand consistency, while paragraphs use a system sans-serif stack for readability. The font license PDF is kept in `src/assets/Fonts/`.
- **React Compiler enabled:** the Vite React plugin runs the React Compiler Babel preset for automatic memoization.
- **Contact email as `mailto:`:** the Email link opens the visitor's mail client instead of a webmail inbox. WhatsApp uses the `https://wa.me/<number>` click-to-chat format without a `+` sign.

## Known Limitations

- The site is static: there is no backend, contact form, CMS, analytics, or server-side rendering. Email contact depends on the visitor's configured mail client.
- The hero portraits are AI-generated illustrations rather than photographs. A recent real photo (the About section uses a personal photo) can be swapped in if preferred.
- There is no automated test suite (unit, component, or end-to-end) and no CI workflow. Verification is manual plus `npm run lint` and `npm run build`.
- Project content is hard-coded and must be edited and redeployed to change.
- There are no individual case-study routes, image lightboxes, or galleries; project screenshots are visible only as desktop hover previews.
- Hover previews rely on pointer position and are disabled below 1280 px; touch devices see inline links instead.
- External links (live demos, GitHub, social profiles) depend on third-party services and are not checked at runtime.
- Accessibility has been improved with alt text and aria labels on navigation controls, but the site has not had a formal accessibility audit and Motion animations do not currently check `prefers-reduced-motion`.
- The production JavaScript bundle is emitted as one roughly 500 kB chunk (about 160 kB gzipped) and loads Material UI and Motion on every page view.
- No license file is included.

## Future Improvements

- Add a real contact form using a serverless function or form service with spam protection.
- Replace the AI-generated hero portraits with professional photographs.
- Add Vitest and React Testing Library coverage for the data modules and section rendering, plus Playwright smoke tests for navigation, drawer behavior, and external links.
- Add `prefers-reduced-motion` handling for Motion animations and run a full accessibility and keyboard-navigation audit.
- Code-split or lazy-load below-the-fold sections and heavy libraries to reduce the initial bundle.
- Add dedicated project detail pages or case studies with problem, approach, and outcome for each project.
- Generate project cards from a structured data source or GitHub API feed so the portfolio stays current.
- Add Open Graph and Twitter preview images and a generated sitemap/robots file.
- Add a CI workflow that runs lint and build on every push and pull request.
- Add a license if the code is intended to be reused.

## License

No license has been specified for this repository. All rights are reserved by the author unless a license is added.

## Contact

**Seif Ahmad** — Full-Stack Software Engineer, Alexandria, Egypt

- Email: [seifahmad200811@gmail.com](mailto:seifahmad200811@gmail.com)
- Phone / WhatsApp: [+20 120 037 4973](https://wa.me/201200374973)
- LinkedIn: [linkedin.com/in/seif-venom-19646a438](https://www.linkedin.com/in/seif-venom-19646a438)
- GitHub: [github.com/Tocxiseifo](https://github.com/Tocxiseifo)
- Portfolio: [my-new-portfolio-gamma-eight.vercel.app](https://my-new-portfolio-gamma-eight.vercel.app/)
