/**
 * The only place that knows where the site is hosted. For a custom domain, change `origin`.
 * `basePath` is '/' because the site is at the root of its domain. `canonicalConfirmed` makes
 * pages emit canonical links.
 */
export const site = {
  origin: 'https://patelprince6375.github.io',
  basePath: '/',
  canonicalConfirmed: true,
  title: 'Er. Prince Patel | Full Stack Developer | PHP, Laravel, React',
  description:
    'Prince Patel is a full stack developer with 4+ years of experience in PHP, Laravel, Node.js, React and MySQL, building SaaS platforms and REST APIs.',
} as const;
