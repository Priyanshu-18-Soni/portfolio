# Priyanshu Soni’s portfolio

A student developer portfolio featuring SocietyPro and a browser demo of a graduate admission model. Built with Next.js 16 App Router, React 19 and Tailwind CSS v4.

## Run locally

```sh
npm install
npm run dev
```

Development uses `http://localhost:3000`. Before a production build, set `NEXT_PUBLIC_SITE_URL` to the full public origin in your deployment environment or in `.env.local`. Metadata, the sitemap and Person structured data use this URL. The build downloads Google Fonts for self-hosting.

Run `npm run lint` and `npm run build` to check changes. Run `npm start` to preview the production build.

## Structure

- `src/data/portfolio.js` — all site content, links, model settings and metadata.
- `src/components/` — portfolio sections. Only AdmissionDemo needs browser state.
- `app/` — page, layout, styles, social image, robots and sitemap.
- `public/` — project screenshots. The Resume link opens a local PDF when available at build time, otherwise it opens an email request.
