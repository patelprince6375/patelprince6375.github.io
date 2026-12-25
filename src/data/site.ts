/**
 * The only place that knows where the site is hosted.
 * For a custom domain, set `origin` to it, set `basePath` to '/', and turn on
 * `canonicalConfirmed` so pages emit canonical links.
 */
export const site = {
  origin: 'https://patelprince6375.github.io',
  basePath: '/prince-developer-portfolio/',
  canonicalConfirmed: false,
  title: 'Er. Prince Patel | Full Stack Developer | PHP, Laravel, React',
  description:
    'Prince Patel is a full stack developer with 4+ years of experience in PHP, Laravel, Node.js, React and MySQL, building SaaS platforms and REST APIs.',
} as const;
