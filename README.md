# Varun Gaba — Next-Gen Developer & AI Engineer Portfolio

A modular, dark-first, high-performance portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **React Router**, **React Hook Form**, and **Zod**.

All personal content, projects, skills, internships, education, achievements, and social links live in centralized TypeScript files under `src/data/` so you can update your entire portfolio without touching UI components.

---

## Quick Start

1. **Install dependencies** (requires Node.js 18+ and npm):
   ```bash
   npm install
   ```
2. **Start development server**:
   ```bash
   npm run dev
   ```
3. **Type-check & build for production**:
   ```bash
   npm run build
   ```
4. **Preview production build**:
   ```bash
   npm run preview
   ```

---

## How to Customize Your Portfolio

### 1. Update Personal Info, Availability & Email
Edit `src/data/profile.ts`:
- `name`, `greeting`, `headline`, `supportingText`
- `titles` (animated rotating titles in Hero)
- `domains` (technical domains shown in Bento Grid)
- `email`, `location`
- `availability` (`show`, `label`, `status`)
- `currentFocus` (list shown in Home Bento Grid)

Edit `src/data/socialLinks.ts` to add your real GitHub, LinkedIn, and other links.

### 2. Add Your Profile Photo & Images
1. Place your real photo (e.g., `avatar.webp` or `avatar.jpg`) inside `src/assets/images/` (or `public/`).
2. Open `src/data/profile.ts` and import/reference it in `profileImage` and update `profileImageAlt`.
3. Replace `public/og-image.png` with a custom 1200×630 social preview card if desired.

### 3. Upload Your Actual Resume
1. Replace `public/resume.pdf` with your real PDF resume (keep the filename `resume.pdf` or update `resumePath` and `resumeFileName` in `src/data/profile.ts`).

### 4. Add or Edit Projects
Edit `src/data/projects.ts`:
- Replace the editable placeholder projects with your real builds.
- Each project automatically powers `/projects` (search + category filters) and `/projects/:slug` (full case study page).
- Set `featured: true` to display a project on the Home page.

### 5. Add Internships & Experience
Edit `src/data/experience.ts`:
- Add your real internship companies, positions, durations, locations, responsibilities, technologies, achievements, and optional `certificateUrl`.

### 6. Update Education & Achievements
- **Education**: Edit `src/data/education.ts` to fill in your B.Tech. and M.Tech. institution names, specializations, dates, coursework, and highlights.
- **About & Milestones**: Edit `src/data/about.ts` for your narrative, philosophy, personal interests, and timeline milestones.
- **Certifications & Achievements**: Edit `src/data/achievements.ts` to add certifications, hackathons, workshops, training programs, and awards.

### 7. Update Skills
Edit `src/data/skills.ts` to add new programming languages, frameworks, AI/ML tools, cybersecurity tools, or cloud platforms.

---

## Contact Form & Optional Backend

By default, if `VITE_CONTACT_API_URL` is empty, the Contact page validates inputs with Zod and opens the user's email client (`mailto:`) instead of faking a successful API submission.

To enable live backend form submissions:
1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Set `VITE_CONTACT_API_URL=/api/contact` in `.env`.
3. Set `CONTACT_WEBHOOK_URL` (for example, a Formspree or Slack/Discord/email relay webhook) and run the Express server in `server/index.ts`.

---

## Deployment (Vercel / Replit / Static Hosts)

### Vercel (Recommended — Automatic GitHub CI/CD)
This repository includes a production-ready [vercel.json](./vercel.json) with Vite build settings, React Router SPA rewrites, immutable asset caching, and strict HTTP security headers (see [SECURITY.md](./SECURITY.md)).

1. Push your latest commits to GitHub (`varungaba-bit/my_portfolio`).
2. Sign in to [vercel.com](https://vercel.com) with your GitHub account and click **Add New → Project**.
3. Import `varungaba-bit/my_portfolio`:
   - **Framework Preset**: `Vite` (auto-detected from `vercel.json`)
   - **Install Command**: `npm install`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. *(Optional)* Add environment variables under **Project Settings → Environment Variables** (`VITE_SITE_URL`, `VITE_CONTACT_API_URL`).
5. Click **Deploy**. Every future push to `main` automatically rebuilds and publishes to Vercel.

Or deploy from a terminal with Node.js + Vercel CLI installed:
```bash
npm install -g vercel
vercel login
vercel --prod
```

- **Replit**: `vite.config.ts` binds to `0.0.0.0` on ports `5173` (dev) and `4173` (preview). Run `npm install && npm run build` and serve `dist/` or run `npm run preview`.
- Update `VITE_SITE_URL`, `public/robots.txt`, and `public/sitemap.xml` with your live Vercel domain after deploying.
