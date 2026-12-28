# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Primary visitors: prospective employers, technical recruiters, engineering hiring managers, research collaborators, and builders exploring Roydon Tay Kaiying's projects, writeups, reflections, and research.
- Visitor job: catch Roydon's core focus, projects, technical writeups, reflection articles, research paper, and concise experience/education track record at a glance, then jump directly to a writeup, paper, GitHub repository, or LinkedIn profile.

## Product Purpose

Focused personal project showcase and technical writing website for Roydon Tay Kaiying (Data Science and Analytics undergraduate with a minor in Computer Science at the National University of Singapore). It serves as a quiet, scannable hub connecting visitors to his projects and publications, Notion-backed project writeups and reflection articles, concise one-line summaries of his internships and NUS education, and direct profile links to LinkedIn and GitHub. Unlinked project entries, a dedicated skills matrix, resume download, and direct email contact are intentionally omitted.

## Positioning

"Practical AI builder with a research habit" (confirmed) — bridging production ML and recommender engineering (online A/B-tested ranking models, RQ-VAE semantic IDs, multilingual RAG, and deployed agentic chatbots) with applied LLM and agent research (self-evolving meta-agent frameworks, ablation studies, and technical essays).

## Operating Context

Dynamic Next.js 15 App Router web application (`React 19`) deployed to Cloudflare Workers via `@opennextjs/cloudflare` (`wrangler.jsonc`, default URL `https://roydon-portfolio.roydontay21.workers.dev`), with a GitHub Pages redirect workflow in `.github/workflows/gh-pages.yml`. On the home route (`src/app/page.tsx`), visitors get a focused single-column view with a compact intro (portrait, concise bio, LinkedIn, GitHub), a `Projects & Publications` section (`src/content/publications.js` plus linked entries in `src/content/projects.js`), a separate `Writing` section driven by Notion-backed project writeups and reflection articles, one-line internship entries, and a one-line NUS education section. Visitors can toggle between light and dark color schemes (persisted in `localStorage`), browse and filter all writing on `/articles`, read full posts on `/articles/[slug]`, subscribe via `/feed.xml`, or follow external profile links (LinkedIn, GitHub).

## Capabilities and Constraints

- **Confirmed implementation structure:**
  - Home page (`src/app/page.tsx`, `force-dynamic`): `Navbar` (concise links to `#projects`, `#writing` / `/articles`, `#experience`, plus `ThemeToggle`), compact `Hero` intro (small portrait, concise bio, GitHub/LinkedIn links), `ProjectsAndPublicationsSection` (`src/content/publications.js` + any linked entries in `src/content/projects.js`), `WritingSection` (all published Notion posts from `getPublishedPosts()` with tag filtering and `/articles` link), `ExperienceSection` (one-line summaries backed by `src/content/experiences.js`), `EducationSection` (one-line NUS degree & GPA), and quiet `Footer`. Unlinked entries in `src/content/projects.js`, skills tables, resume downloads, and direct email links are omitted.
  - Articles & discovery routes: `/articles` index (`ArticlesListClient`), `/articles/[slug]` detail view (Notion-to-Markdown via `notion-to-md` + `react-markdown`/`remark-gfm`, reading-time estimate, `ArticleTableOfContents`, and `BlogPosting` JSON-LD), Atom feed (`/feed.xml`), dynamic `sitemap.xml`, `robots.txt`, IndexNow key (`/indexnow-key.txt`), and HiDPI Open Graph / Twitter social preview metadata (`public/og-image.png`, `2400×1260`, wired in `src/app/layout.tsx` with `?v=2` cache-busting for LinkedIn).
- **Technical constraints:**
  - Hosted on Cloudflare Workers (`nodejs_compat`, `@opennextjs/cloudflare`); `next.config.mjs` sets `images: { unoptimized: true }`.
  - Article routes query Notion at request time using `NOTION_API_KEY` and `NOTION_DATABASE_ID` (resolved from `process.env` or Cloudflare Worker env) and fall back cleanly to an empty state when Notion credentials are missing or unavailable.
- **Confirmed product decisions:**
  - Focused, quieter, smaller-scale design allowing visitors to grasp the main points in a glimpse rather than full-viewport cards.
  - `Projects & Publications` is the sole home for individual publications (currently the NeurIPS 2026 Meta-Agents workshop paper) and linked projects added to `src/content/projects.js`; unlinked static projects stay omitted. Do not repeat individual publications across the intro, experience one-liners, footer, or Open Graph image (`public/og-image.png`).
  - `Writing` is a separate section driven by all published Notion posts (project writeups, essays, and reflections).
  - Experience entries are presented as one-liners; NUS education/GPA sits in a separate compact one-liner section; About prose is folded into the compact intro.
  - Light and dark color schemes are supported across all routes (`/`, `/articles`, `/articles/[slug]`).
- **Open / undecided product facts (unconfirmed):**
  - Removal timing for the temporary `ArticleTypeTuner` helper mounted on `src/app/articles/[slug]/page.tsx`.

## Brand Commitments

- **Identity:** Roydon Tay Kaiying (`rt` mark / `roydon tay` in `Navbar`, `Roydon Tay Kaiying` in `<title>` and `Footer`).
- **Contact channels:** LinkedIn (`https://www.linkedin.com/in/roydon-tay/`) and GitHub (`https://github.com/RoydonTay`).
- **Voice:** Direct, concise, technically specific engineering and research prose without marketing fluff.

## Evidence on Hand

- `src/content/publications.js` — NeurIPS 2026 Meta-Agents Workshop paper (`https://neurips.cc/virtual/2026/loc/sydney/169856`, non-archival, peer-reviewed; scoped strictly to the `Projects & Publications` section).
- `src/components/Hero.jsx` & `src/components/EducationSection.jsx` — NUS B.Sc. in Data Science and Analytics, Minor in Computer Science (Aug 2023 to Present, GPA `4.58 / 5.00`), and concise AI/ML & agentic systems bio.
- `src/lib/notion.ts` — live Notion database integration sourcing published project writeups, technical articles, and reflections (`Title`, `Slug`, `Date`, `Summary`, `Tags`, `Cover`, and Markdown content).
- `src/content/experiences.js` — four internships (summarized as one-liners on the home page):
  - **DSO** (AI Researcher Intern, May 2026 – Aug 2026): self-evolving meta-agent framework boosting benchmark performance, experiment engineering, and ablation studies across public datasets.
  - **Shopee** (Algorithm Engineer Intern, Jan 2026 – May 2026): neural network architectures from research papers for chatbot intent recommendation with measurable online A/B test gains, RQ-VAE discrete semantic IDs from dense embeddings, and live traffic data analysis.
  - **Synapxe** (AI Engineer Intern, Dec 2024 – Jul 2025): HealthHub AI multilingual RAG chatbot, vaccination eligibility checking & appointment booking agentic chatbot (showcased at AI Accelerate 2025 Conference), and automated evaluation pipelines with trace observability.
  - **PSA BDP** (Data Science Intern, May 2024 – Aug 2024): Harmonized Tariff System (HTS) text-vector similarity retrieval and reranker search tool, and LLM-powered data validation flow.
- `src/assets/image.jpeg` — portrait image rendered compactly in `src/components/Hero.jsx` (`alt="Roydon Tay Kaiying"`).
- `public/og-image.png` — `2400×1260` (2× HiDPI, 1.91:1 aspect ratio) Open Graph and LinkedIn/Twitter social preview card styled in the site's Bound Field Monograph light mineral theme (Cool Mineral Alabaster ground, Deep Slate ink, Mineral Petrol accents, portrait from `src/assets/image.jpeg`, concise AI/ML bio, general focus tags, and site URL — intentionally free of individual paper callouts), declared in `src/app/layout.tsx` (`width: 2400, height: 1260`, `/og-image.png?v=2`).
- **Absences not to fabricate:** No URLs exist in the repository for the static entries in `src/content/projects.js` (so those unlinked entries are omitted from the showcase), no client testimonials or additional unverified metrics exist in the repository, and skills tables, resume downloads, and direct email addresses are deliberately excluded from the web layout. Future work must not invent links, quotes, contact details, sections, or unverified claims.

## Product Principles

1. Lead with verifiable engineering, research, and technical writing substance over generic portfolio slogans.
2. Highlight the connection between applied research rigor and production AI/ML delivery.
3. Never fabricate paper links, metrics, testimonials, or excluded sections where evidence is absent.
4. Keep external profile channels (LinkedIn, GitHub) effortless to reach.
5. Keep individual publications (such as the NeurIPS workshop paper) strictly inside `Projects & Publications` — do not repeat them across the intro, experience rows, footer, or Open Graph image.
