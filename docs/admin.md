# Admin design

The "Cards" design, chosen in November 2026. Separate from the public design (like WordPress):
its own color tokens, the system font, and no public typography (that is scoped to `.public-site`).

- **Frame:** header bar ("apdesch Admin", View site, profile menu with an "A" circle and Sign out)
  and a sidebar: Homepage, Projects, Videos, Gallery, Files. The current item has an amber rounded
  highlight. On phones the sidebar is a drawer.
- **Homepage:** numbered sections; rename in place, move up/down, delete when empty, add below.
- **Projects:** card grid with thumbnail, category and date, grouped by home section.
- **Forms:** two columns in a card; Delete on the left, Cancel and Save on the right.
- **Sign in:** the header bar over a plain centered form.
- No animations. Dark mode follows the system. Menus and confirmations use the Popover API.
