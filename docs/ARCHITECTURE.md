# Architecture

## Overview

React Router pre-renders each known address to HTML at build time. The browser then takes over for
navigation, filtering, the theme and the GitHub list. The text content is readable without JavaScript.

```text
src/data/*.ts -> routes and components -> react-router build -> scripts/postbuild.mjs -> dist/
                                                                (CSP, 404, sitemap, robots)
```

| Folder           | Responsibility                                              |
| ---------------- | ----------------------------------------------------------- |
| `src/data`       | All content, as typed data                                  |
| `src/routes`     | One file per page type                                      |
| `src/components` | `layout`, `sections`, `projects`, `skills` and `common`     |
| `src/services`   | GitHub API access, validation and caching                   |
| `src/hooks`      | Repository loading and active section tracking              |
| `src/utils`      | Pure functions: diagram layout, filtering, metadata, URLs   |
| `src/styles`     | Design tokens and shared styles                             |
| `scripts`        | Post-build step, preview server, link checker, social image |
| `tests`          | `unit`, `components` and `e2e`                              |

## Decisions

- **Pre-rendering instead of a client-only app.** Search engines and link previews get full HTML.
- **One route per known address.** With a dynamic `:slug` route, an unknown address matched a different
  route in the browser than in `404.html`, and the page rendered twice.
- **Diagrams drawn from data.** Nodes sit on a grid and lines have at most one bend. A unit test checks that
  no line crosses an unrelated box.
- **No animation library.** The few transitions are CSS, so Framer Motion would add weight for no gain.
- **Accessibility checked in the browser.** Axe tests real pages in both themes. The JSX accessibility lint
  plugin did not support ESLint 10 when this was built.
- **TypeScript 6.** `typescript-eslint` did not support TypeScript 7 when this was built.

## GitHub data

1. Use the saved copy if it is less than an hour old.
2. Otherwise request the public API with an eight-second limit.
3. Validate the response, leaving out forks and anything malformed.
4. On failure, show an older saved copy with its date. If there is none, show an explanation, a retry button
   and demonstration projects.

## Design tokens

`src/styles/app.css` defines colours for both themes as CSS variables and maps them to Tailwind names such as
`bg-card`, `text-muted` and `border-line`. Tailwind's default palette is turned off, so components can only use
these tokens. Spacing uses Tailwind's standard scale.
