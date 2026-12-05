# Dnyaneshwar Rale — Software Tester & QA Engineer Portfolio

A modern, responsive portfolio built with **React, TypeScript, Tailwind CSS, Lucide Icons, and Framer Motion** for showcasing Software Testing & Quality Assurance expertise (1.5 years of experience).

## Quick Start

1. Install **Node.js (LTS)** if not already installed (`https://nodejs.org/`).
2. Install dependencies and start the development server:

```bash
npm install
npm run dev
```

3. Build for production:

```bash
npm run build
```

## Easy Configuration

All personal details, configurable placeholders, projects, skills, experience, and backend contact settings live in one file:

- `src/data/portfolioData.ts`

Items you can customize in seconds:
- `PERSONAL_INFO.email` — your active email address
- `PERSONAL_INFO.resumeUrl` — optional path to a static PDF in `public/` (when empty, a clean ATS-friendly PDF resume is generated automatically on click)
- `PERSONAL_INFO.contactEndpoint` — defaults to `/api/contact` (Vercel serverless function)
- `EXPERIENCE_ITEMS` — company name and employment dates

## Vercel Contact Form Setup (Resend)

The contact form submits to [`api/contact.ts`](api/contact.ts), which runs automatically as a Vercel Serverless Function at `/api/contact`.

1. Create a free account at [Resend](https://resend.com/) using `dnyaneshwarrale14@gmail.com` and create an API key.
2. In your Vercel project → **Settings → Environment Variables**, add:
   - `RESEND_API_KEY` = your Resend API key
   - Optional: `CONTACT_TO_EMAIL` (defaults to `dnyaneshwarrale14@gmail.com`)
   - Optional: `CONTACT_FROM_EMAIL` (defaults to `Portfolio Contact <onboarding@resend.dev>`)
3. Redeploy on Vercel.

> Note: Plain `npm run dev` runs Vite without `/api/*` serverless routes; use `npx vercel dev` locally or test on your Vercel deployment.
