# OmniArchive — Software Engineer Portfolio & Resume

OmniArchive is a personal software engineering portfolio and interactive resume web application built for **Duc Nguyen**. It is structured following modern Next.js App Router and TypeScript conventions, with separate routes for each section, a soft light/dark theme switcher, searchable project and skill explorers, and a print-ready resume view.

## Features

- **Multi-Page Architecture**: Dedicated routes for the Landing Page (`/`), About (`/about`), Projects (`/projects`), Skills (`/skills`), Resume (`/resume`), and Contact (`/contact`).
- **Soft Light & Tokyo Nightlife Dark Mode**: Contrasting dual themes (`data-theme="light"` soft warm oat/parchment light mode and `data-theme="dark"` sharp Tokyo Nightlife midnight-indigo, electric cyan, and neon violet dark mode) with an accessible segmented toggle in the navigation bar, `localStorage` persistence, and system `prefers-color-scheme` detection without flash-of-unstyled-content (FOUC).
- **Searchable Projects Explorer**: Real-time search bar, category filter tabs (`AI & ML`, `Full-Stack`, `Systems & Networking`, `CLI & Algorithms`), collapsible technology tag filters, and URL query support (`/projects?search=...`).
- **Structured Skills Matrix**: Domain-grouped skills with unified search, category filters, and clickable project badges that cross-link directly into the filtered Projects view.
- **Interactive & Print-Ready Resume**: Clean software engineering resume layout with a built-in **Print / Save PDF** action (`@media print` rules automatically hide chrome such as the navbar and footer).
- **Centralized Data Layer**: Profile, projects, skills, and resume content are strongly typed in `src/types/` and maintained in `src/data/` for effortless updates.

## Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router, Turbopack)
- **Language**: [TypeScript 5](https://www.typescriptlang.org/)
- **UI & Styling**: [React 19](https://react.dev/) & [Tailwind CSS v4](https://tailwindcss.com/)
- **Linting**: ESLint (`eslint-config-next`)

## Project Structure

```text
OmniArchive/
├── src/
│   ├── app/                      # Next.js App Router pages & global styles
│   │   ├── layout.tsx            # Root layout (fonts, theme script, Navbar, Footer)
│   │   ├── globals.css           # Tailwind v4 & Soft Light/Dark CSS variables + print styles
│   │   ├── page.tsx              # Landing page (Hero, featured projects, skills snapshot, CTA)
│   │   ├── about/page.tsx        # Engineering background & focus areas
│   │   ├── projects/page.tsx     # Full portfolio with search, category & tag filtering
│   │   ├── skills/page.tsx       # Technical skills matrix linked to projects
│   │   ├── resume/page.tsx       # Interactive & print-ready resume
│   │   └── contact/page.tsx      # Direct email (with copy-to-clipboard), LinkedIn & GitHub
│   ├── components/
│   │   ├── layout/               # Navbar, Footer, PageHeader
│   │   ├── theme/                # ThemeProvider & ThemeToggle (Soft Light / Soft Dark)
│   │   ├── home/                 # HeroSection
│   │   ├── projects/             # ProjectsExplorer & ProjectCard
│   │   ├── skills/               # SkillsExplorer & SkillCategoryCard
│   │   ├── resume/               # ResumeView & PrintResumeButton
│   │   ├── contact/              # ContactCards
│   │   └── ui/                   # Reusable SearchInput primitive
│   ├── data/                     # Single source of truth for portfolio & resume content
│   │   ├── profile.ts
│   │   ├── projects.ts
│   │   ├── skills.ts
│   │   └── resume.ts
│   └── types/
│       └── portfolio.ts          # Shared TypeScript interfaces
├── public/                       # Static assets
├── prisma/                       # Database schema & migrations (optional backend services)
├── next.config.ts                # Next.js configuration
├── tsconfig.json                 # TypeScript configuration (`@/*` -> `./src/*`)
└── package.json                  # Scripts and dependencies
```

## Getting Started

### Prerequisites

- **Node.js** `20.x` or later
- **npm** `10.x` or later

### Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/Duc-T-Nguyen/OmniArchive.git
cd OmniArchive
npm install
```

### Running Locally

Start the development server (with Turbopack):

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the site.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the local Next.js development server with Turbopack. |
| `npm run build` | Creates an optimized production build. |
| `npm run start` | Serves the production build locally (run `npm run build` first). |
| `npm run lint` | Runs ESLint across the codebase to check for code quality and TypeScript issues. |

## Customizing Content

All portfolio and resume content is decoupled from UI components inside `src/data/`:

- **Personal info & links**: Edit `src/data/profile.ts`
- **Projects**: Add or update entries in `src/data/projects.ts`
- **Skills & project links**: Edit `src/data/skills.ts`
- **Resume sections**: Edit `src/data/resume.ts`
