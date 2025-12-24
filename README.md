# Malay Patel — Portfolio (React + Vite + Tailwind + Netlify Functions)

This repo is designed to deploy on **Netlify** from GitHub.

## Quick start
```bash
npm i
npm run dev
```

## Deploy to Netlify
- Build command: `npm run build`
- Publish directory: `dist`
- Functions directory: `netlify/functions`

### Environment variables (optional)
If you want the contact form to email you via the provided function:
- `CONTACT_TO_EMAIL` (e.g., `mpatel01@umd.edu`)
- `CONTACT_FROM_EMAIL` (e.g., a verified sender like `no-reply@yourdomain.com`)
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`

If you don't set these, the site still works (it falls back to Netlify Forms).

## Edit your content
Update `src/content/profile.ts` and add images to `src/assets/`.

---

Built to match the “Personal Portfolio Website Plan”.


### Unique features included
- Scroll progress bar
- Scrollspy nav highlight
- Ctrl/⌘ K command palette
- Project finder (search + tag filter)
- Skills explorer (search + category filter)
