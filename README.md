# Harshil Vaghasiya — Portfolio

Personal portfolio site for **Harshil Vaghasiya**, a Frontend Developer specialising in React, Next.js and Web3.

Built with:

- [Next.js 16](https://nextjs.org) (App Router, Turbopack)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/) for tasteful micro-interactions
- [lucide-react](https://lucide.dev/) icons

## Getting started

> This project uses **yarn**. Make sure Node.js 20+ and yarn 1.x (classic) are installed.

```bash
yarn install      # install dependencies
yarn dev          # start dev server at http://localhost:3000
yarn build        # production build
yarn start        # start the production server
yarn lint         # run eslint
```

## Project structure

```
src/
├─ app/
│  ├─ layout.tsx       # root layout, metadata, fonts
│  ├─ page.tsx         # landing page (composes all sections)
│  └─ globals.css      # Tailwind v4 + theme tokens
├─ components/
│  ├─ Navbar.tsx
│  ├─ Footer.tsx
│  ├─ sections/        # Hero, About, Skills, Experience, Projects, Contact
│  └─ ui/              # Section wrapper, Reveal motion helper
└─ lib/
   ├─ site.ts          # name, contact, socials, nav links
   └─ data.ts          # skills, experience, projects
```

## Editing content

- **Personal info / socials:** [`src/lib/site.ts`](src/lib/site.ts)
- **Skills, experience, projects:** [`src/lib/data.ts`](src/lib/data.ts)
- **Theme tokens & gradients:** [`src/app/globals.css`](src/app/globals.css)

### Add your resume

Drop your PDF at `public/resume.pdf`. The hero's *Download resume* button is wired to `/resume.pdf` via `siteConfig.resumeUrl` in [`src/lib/site.ts`](src/lib/site.ts).

### Add a profile photo / favicon (optional)

- Replace `src/app/favicon.ico` with your own.
- To add a profile photo, drop it in `public/` (e.g. `public/avatar.jpg`) and reference it inside `Hero.tsx` using `next/image`.

### Update contact details

Edit `siteConfig` in [`src/lib/site.ts`](src/lib/site.ts) — email, phone, LinkedIn, GitHub and deployed URL.

### Upgrade the contact form (later)

The Contact section uses a simple `mailto:` handoff. To wire a real form:

1. Add a server action or API route (e.g. using [Resend](https://resend.com) or [Formspree](https://formspree.io)).
2. Replace the *Email me* button in [`src/components/sections/Contact.tsx`](src/components/sections/Contact.tsx) with a form posting to it.

## Deployment

Ready for [Vercel](https://vercel.com):

1. Push this repo to GitHub.
2. Import the repo into Vercel — framework is auto-detected as Next.js.
3. (Optional) Set `NEXT_PUBLIC_SITE_URL` and update `siteConfig.url`.

---

© Harshil Vaghasiya. Crafted with care.
