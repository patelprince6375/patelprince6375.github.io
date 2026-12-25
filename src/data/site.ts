/**
 * The only place that knows where the site is hosted.
 * For a custom domain, set `origin` to it, set `basePath` to '/', and turn on
 * `canonicalConfirmed` so pages emit canonical links.
 */
export const site = {
  origin: 'https://patelprince6375.github.io',
  basePath: '/prince-developer-portfolio/',
  canonicalConfirmed: false,
  title: 'Er. Prince Patel | PHP Laravel Backend Engineer',
  description:
    'Prince Patel is a PHP and Laravel backend engineer in India with 4+ years of professional experience in SaaS applications, REST APIs and MySQL.',
} as const;
