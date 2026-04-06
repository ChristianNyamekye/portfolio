# christiannyamekye.com

Personal portfolio site for Christian Nyamekye. Built with Next.js 14 + Tailwind CSS.

## Stack
- Next.js 14 (App Router)
- Tailwind CSS
- TypeScript
- Deployed on Vercel

## Deploy

```bash
# Install
npm install

# Dev
npm run dev

# Build
npm run build
```

## Deploy to Vercel

1. Push this directory to a GitHub repo (e.g. `ChristianNyamekye/portfolio`)
2. Import to Vercel → it auto-detects Next.js
3. Add custom domain: `christiannyamekye.com`

## To customize

- **Projects** — edit the `PROJECTS` array in `app/page.tsx`
- **ACM paper link** — find `href: "#"` on the ACM Paper link and replace with the real DOI
- **LinkedIn URL** — update `linkedin.com/in/christiannyamekye` if the slug is different
- **Email** — update `christian.k.nyamekye.26@dartmouth.edu` in the contact section

## What's inside

- Dark terminal aesthetic with subtle grid background
- Smooth scroll with active nav section highlighting
- Projects section with GARB (featured) + Flexa (featured) + Spot + EchecsAI
- Research section with ACM paper + skills grid
- About section with bio + status card
- Contact section with click-to-copy email
