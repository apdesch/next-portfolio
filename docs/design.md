# Public design

Adam's own design from the 2021 portfolio. Match it; modernize the code, not the look. Tokens live
in `src/app/globals.css`.

## Routes

| Path      | Page                                                       |
| --------- | ---------------------------------------------------------- |
| `/`       | Intro blurb, then sections set on the admin Homepage       |
| `/resume` | Resume: the PDF's wording, plus locations and technologies |
| `/about`  | Portrait, bio, skills                                      |
| `*`       | Title plus "The page you are looking for does not exist."  |

Every page shares the header block: site title, nav, blurb (home only), social links.

## Color

One hue (20) and an amber accent.

| Token            | Value                 | Use                                   |
| ---------------- | --------------------- | ------------------------------------- |
| `primary-dark`   | `hsl(20 0% 8%)`       | Light mode text; dark mode background |
| `primary-darker` | `hsl(20 0% 0%)`       | Button text                           |
| `primary-light`  | `hsl(20 40% 92%)`     | Light mode background; dark mode text |
| `highlight`      | `hsl(36.6 92.2% 30%)` | Text selection, light mode            |
| `highlight-dark` | `hsl(36.5 70.2% 50%)` | Text selection, dark mode             |

- Dark mode follows the OS (no toggle): colors invert over the fixed `alta-plaza.jpg` background,
  with a `hsla(0 0% 5% / 0.6)` overlay. About and Resume cards are frosted glass
  (`hsla(20 0% 8% / 0.5)`, 40px blur).
- Selection recolors text with the accent and keeps the background.

## Typography

- Poppins 400/600/800. Fluid base `calc(0.35vw + 0.5em)`, `0.8em` below `54em`; everything else in `em`.
- Headings weight 400, no margin.
- **Hierarchy (required):** a heading is always smaller than the heading of the section it sits in.

| Element                   | Size    | Notes                                   |
| ------------------------- | ------- | --------------------------------------- |
| Site title "apdesch"      | `6em`   | Weight 600, chromatic-aberration shadow |
| Page / section `h1`       | `2.4em` | Uppercase                               |
| Nav links                 | `1.8em` | Uppercase                               |
| Project title `h2`        | `2em`   |                                         |
| Resume group `h2`         | `1.8em` | Uppercase                               |
| Resume item / skill group | `1.5em` |                                         |
| Project subtitle `h4`     | `1.1em` |                                         |

Paragraph line height `calc(1ex / 0.32)`; list items 1.6.

## Layout

- One centered column, content at most `58em`, `4em` vertical padding; articles `3em` apart.
- One breakpoint, `54em`: smaller base font, `1em` side padding, grids stack.
- **Projects:** image right, text left, bottom-aligned; body under the image. Skills are inverted
  uppercase chips at `0.9em`, 2px radius, no animation.
- **Videos:** 16:9 `youtube-nocookie.com` embeds, caption right-aligned below.
- **Galleries:** justified rows (`--gallery-row-height`) and a `<dialog>` lightbox (previous/next,
  arrow keys, Esc, fullscreen).
- **Home sections:** one `article` each, in admin order; empty sections are hidden.
- **About:** portrait in a left column (stacked on phones, max `20em`), bio beside it, skill
  groups as two columns of chips.
- **Resume:** Projects, Experience, Other Experience, Education. Each item: `h3` name, details
  left and dates right ("Apr – Oct 2017"; education shows the year only), a dot-separated tech
  line, bullets. "View PDF" button on the title line (square, no shadow; frosted in dark mode) and
  a closing link, both only when a resume is marked on the Files page.

## Motion

Everything animates once on load; nothing on hover; links have no underline. With "reduce motion"
on, the final state shows at once.

| Element      | Animation                                    |
| ------------ | -------------------------------------------- |
| Layout       | Fade in, 1s                                  |
| Site title   | Peek up 500ms, then tilts to −5°             |
| Nav links    | Peek down 500ms, staggered 200ms             |
| Home blurb   | Wipe left 1.2s, 200ms delay                  |
| Social icons | Pop in with overshoot 500ms, staggered 300ms |

New public controls stay small and quiet: square buttons, no border or shadow, frosted glass in
dark mode.
