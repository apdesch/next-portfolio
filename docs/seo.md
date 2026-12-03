# SEO

- **Robots (`src/app/robots.ts`):** everything allowed except AI training crawlers (GPTBot,
  ClaudeBot, Google-Extended and others); AI search crawlers stay allowed.
- **Sitemap (`src/app/sitemap.ts`):** `/`, `/resume`, `/about`.
- **Metadata:** every page uses `getPageMetadata` (Next merges metadata shallowly, so Open Graph
  fields aren't inherited).
- **Share image (`src/app/opengraph-image.tsx`):** 1200×630, dark mode photo with the site title and
  "Adam Deschamp · Frontend Engineer". Colors are inline copies of the tokens (Satori can't read
  CSS variables); the background is a smaller copy to stay under the 500KB limit.
- **Structured data:** a JSON-LD `Person` on the home page.
