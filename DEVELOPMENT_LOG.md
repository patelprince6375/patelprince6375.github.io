# Development log

## Phase 0: Safety and environment (2026-12-25)

- **Completed:** verified the directory, confirmed it was empty, checked the toolchain.
- **Decision:** the owner approved `prince-portfolio` as the local folder. The project and
  repository name remains `prince-developer-portfolio`.
- **Files created:** `docs/SAFETY_CHECKLIST.md`, `DEVELOPMENT_LOG.md`.
- **Technologies configured:** none. Node 22.23.3, npm 10.9.9 and Git 2.43.0 are available.
- **Tests executed:** none; there is no code yet.
- **Issues remaining:** a CV PDF is needed from the owner for the download button.
- **Next:** Phase 1, architecture plan for owner review.

## Phase 1: Architecture (2026-12-25)

- **Completed:** architecture, design system, page structure and data models. The owner approved the plan.

## Phase 2: Foundation (2026-12-25)

- **Completed:** React 19, React Router 8 with pre-rendering, Vite 8, Tailwind CSS 4, strict TypeScript 6,
  ESLint 10, Prettier, Vitest and Playwright. All direct dependencies are pinned.
- **Decisions:** TypeScript 6 because `typescript-eslint` does not support 7 yet. Axe browser tests replace the
  JSX accessibility lint plugin, which does not support ESLint 10.

## Phases 3 to 5: Design, content and integrations (2026-12-25)

- **Completed:** design tokens, both themes, all named components, responsive layouts, 5 project pages,
  8 case studies with 14 diagrams in total, project filter, GitHub integration, contact links, SEO metadata,
  sitemap and 404 page.
- **Decision:** no Framer Motion, because CSS covers the few transitions needed.

## Phase 6: Testing (2026-12-25)

- **Fixed:** duplicated content on unknown project addresses, clipped diagrams on desktop and tablet, and
  wording that implied planned projects were already being built.
- **Tests executed:** type check, lint, 88 unit and component tests, 47 browser tests at three sizes (1 skipped
  because the mobile drawer does not exist on desktop), and the link check including external links. All passed.
- **Checked in a separate temporary copy:** CV download with a placeholder PDF, and hosting at a domain root.

## Phases 7 and 8: Documentation and deployment preparation (2026-12-25)

- **Completed:** README, architecture, deployment and security documents, CI workflow, and a manual deployment
  workflow.
- **Not tested:** the GitHub workflows, which can only run after the repository is published.
- **Issues remaining:** the CV PDF, and optional employment dates and job titles, are needed from the owner.
- **Next:** owner approval before any push or deployment.

## Publication and first fix (2026-12-25)

- **Published:** the owner pushed the repository and ran the deployment workflow. CI, the deployment and a check
  of the live site passed.
- **Fixed:** a page opened from the home page appeared partway down and glided to the top. Earlier tests missed
  it because they run with reduced motion. A new browser test runs with animations on, and also covers Back.

## Public CV (2026-12-25)

- **Added:** a two-page Full Stack Developer CV, written from the owner's existing CV. `npm run cv` builds it from
  `cv/cv.html` and stops if it is not two pages.
- **Left out:** phone number, street address, date and place of birth, nationality and marital status.
- **Changed:** graduation year to 2022, as stated on the owner's CV. To be confirmed against the certificate.

## Site matched to the CV (2026-12-25)

- **Changed:** title to Full Stack Developer, introduction, skills, job titles, dates, education, search and
  sharing metadata, and the sharing image. At the owner's request the site now names Mark Technology and Mark
  Computer Education. No logos, code or designs from them are used.
- **Added:** a test that compares roles, dates and education on the site with the CV.
- **Next:** Mark Technology product case studies, once the owner supplies the details.

## Mark Technology products (2026-12-25)

- **Added:** a Products section, three product case studies with flow diagrams, and three client projects without
  client names. The CV lists the same products.
- **Sources:** the owner's list, the public pages the owner supplied and, with the owner's written permission for
  seven named folders, package names from dependency files (read only). No source code, `.env` file, sign-in or
  database was accessed, and no logos or screenshots were used.
- **Confirmed by the owner:** technologies, MySQL, and the owner's role: guiding developers and managing delivery
  through CI/CD. Mark WhatsApp was left out because it is based on a purchased script.
- **To be confirmed by the owner:** the flows and client permissions.

## Workflow automations (2026-12-25)

- **Added:** three Zapier workflows built by the owner, with flow diagrams, and Zapier and OpenAI API in the skills
  and CV.
- **Confirmed by the owner:** the WhatsApp API skill, and describing client projects without names.

## Address change (2026-12-25)

- **Changed:** the site address to `https://patelprince6375.github.io/`, which needs the GitHub repository to be
  named `patelprince6375.github.io`. Canonical links are on, and `robots.txt` is now at the root of the domain.

## Demo projects folder (2026-12-25)

- **Added:** `Project/` holds demo projects. Each has its own Git repository, so this repository, ESLint and Prettier
  ignore the folder.
- **Started:** the Laravel API Engineering demo. Its status on the site stays Planned until its repository is public.
- **Completed:** the Laravel API Engineering demo is public and its CI passes, including the Docker setup. The site and CV
  now link to it.
