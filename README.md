# Santosh Kumar Yadav — Developer Portfolio

Personal developer portfolio showcasing full-stack and frontend web applications built with **Next.js 15, React 19, TypeScript, Tailwind CSS, shadcn/ui, and Resend**.

🌐 **Live Site:** [santoshkumaryadavportfolio.vercel.app](https://santoshkumaryadavportfolio.vercel.app/)  
💻 **GitHub:** [github.com/Santosh0sky](https://github.com/Santosh0sky)  
🔗 **LinkedIn:** [linkedin.com/in/santosh-yadav-248763191](https://www.linkedin.com/in/santosh-yadav-248763191/)

---

## Tech Stack
- **Framework:** Next.js 15 (App Router & Server Actions)
- **Language:** TypeScript & React 19
- **Styling & UI:** Tailwind CSS, Radix UI / shadcn/ui, Lucide Icons, `next-themes` (Dark/Light mode)
- **Validation & Email:** Zod + React Hook Form + Resend transactional email API
- **Deployment:** Vercel

---

## Features
- Responsive homepage with Hero, Featured Projects grid, Skills showcase, and validated Contact form
- Dynamic individual project detail pages (`/projects/[id]`) with GitHub & Live Demo links
- Dedicated `/about` page covering background, experience, and B.Tech CSE education
- Dark/Light theme toggle with smooth transitions

---

## Running Locally

```bash
# 1. Install dependencies
pnpm install

# 2. Configure environment variables
cp .env.example .env.local
# Add your RESEND_API_KEY and CONTACT_EMAIL in .env.local

# 3. Start development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Build & Production

```bash
pnpm build
pnpm start
```
