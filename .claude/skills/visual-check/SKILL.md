---
name: visual-check
description: Screenshot the public site to check a visual change. Use after changing public pages, styles or layout, or when asked to look at the site.
---

Playwright's browser isn't installed; use the Flatpak headless Chromium.

1. Free the port first; a leftover server serves a stale build:
   `ss -ltnp | grep 3123`, then `kill <pid>` (don't `pkill -f`: it matches the shell running it).
2. `pnpm build`, then start `pnpm start -p 3123` in the background and wait until `curl` answers.
3. Screenshot, into the scratchpad:
   `flatpak run io.github.ungoogled_software.ungoogled_chromium --headless --disable-gpu --hide-scrollbars --window-size=1280,3600 --screenshot=<scratchpad>/page.png http://localhost:3123/<path>`
   Use `--window-size=390,2400` for a phone.
4. Read the PNG. A half-shown intro blurb or title is the load animation, not a bug.
5. Stop the server when done.

Signed-in admin screens can't be captured this way: give Adam the steps to try them.
Dark mode and hover can't be emulated with `--screenshot`; drive Chromium over CDP
(`--remote-debugging-port`) if those matter.
