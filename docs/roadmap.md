# Roadmap

Not built yet. Ask before starting any item.

## Features

- Project detail pages: `/projects/[slug]` case studies with their own share image and sitemap entries
- Page transitions with `<ViewTransition>`: subtle, and pages still work without browser support
- Delete a whole gallery at once, with a confirmation showing the photo count
- Upload progress bar (needs Vercel Blob client uploads)
- Icon buttons for Edit and Delete in the admin

## Upkeep

- Database backups: an occasional export, since Neon's free plan only keeps a few hours
- Playwright tests for project create, edit and delete, on their own Neon branch
- Remove placehold.co from `next.config.ts` once no rows use it
- Upgrades on hold: ESLint 10, TypeScript 7

## Maybe

- Better Auth session cookie cache (fewer database lookups)
- Vercel Firewall rules to enforce the AI-crawler blocks in robots.txt
