# Prince Patel: developer portfolio

Portfolio of Er. Prince Patel, Full Stack Developer. It is a fast static site with professional
background, demonstration project plans, and eight engineering case studies with original diagrams.

Built with React, TypeScript, Vite, React Router and Tailwind CSS. There is no backend, database,
analytics or tracking.

## Run it

Requires Node 22.22 or later. Browser tests also need Google Chrome.

```bash
npm ci
npm run dev
```

Open the address that the command prints. The live site is https://patelprince6375.github.io/.

| Command                | Purpose                                                             |
| ---------------------- | ------------------------------------------------------------------- |
| `npm run build`        | Pre-render every page into `dist/`                                  |
| `npm run preview`      | Serve `dist/` the way GitHub Pages does                             |
| `npm run typecheck`    | TypeScript in strict mode                                           |
| `npm run lint`         | ESLint, with no warnings allowed                                    |
| `npm run format:check` | Prettier                                                            |
| `npm test`             | Unit and component tests                                            |
| `npm run test:e2e`     | Browser and accessibility tests at three sizes, after a build       |
| `npm run check:links`  | Links and anchors in `dist/`. Add `-- --external` for outside links |
| `npm run og-image`     | Recreate the social sharing image                                   |

## Update the content

All content is typed data in `src/data/`.

| To change                             | Edit                                            |
| ------------------------------------- | ----------------------------------------------- |
| Name, introduction, contact details   | `profile.ts`                                    |
| Skills and experience                 | `skills.ts`, `experience.ts`                    |
| A project's status or repository link | `projects.ts`                                   |
| Case studies                          | `case-studies.ts`                               |
| Mark Technology products              | `products.ts`                                   |
| Workflow automations                  | `automations.ts`                                |
| Repositories shown first              | `featured-repos.ts`                             |
| Public address                        | `site.ts`                                       |
| CV                                    | `cv/cv.html`, then run `npm run cv` and rebuild |

The Download CV button appears only when `public/documents/prince-patel-cv.pdf` exists. Keep private versions of the
CV in `private/`, which Git ignores.

Set a project's `repositoryUrl` only after its repository is public. Tests fail if a project is marked
Completed without one.

## More documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Security](SECURITY.md)
- [Safety checklist](docs/SAFETY_CHECKLIST.md)
- [Development log](DEVELOPMENT_LOG.md)

## About the content

The Mark Technology pages describe products from the owner's company, using only public information. The
demonstration projects are independent and are not production products. The case studies are original
teaching examples and do not describe any employer's or client's system.

Fonts: IBM Plex Sans and IBM Plex Mono (SIL Open Font License). Icons: Lucide (ISC License).
