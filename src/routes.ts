import { index, route, type RouteConfig } from '@react-router/dev/routes';
import { caseStudies } from './data/case-studies.ts';
import { products } from './data/products.ts';
import { projects } from './data/projects.ts';

/**
 * Every known address is its own route. An unknown one always reaches the catch-all, which is
 * the page pre-rendered as 404.html, so the static HTML and the browser agree.
 */
export default [
  index('routes/home.tsx'),
  ...projects.map(({ slug }) =>
    route(`projects/${slug}`, 'routes/project.tsx', { id: `project-${slug}` }),
  ),
  ...products
    .filter((product) => product.caseStudy)
    .map(({ slug }) => route(`products/${slug}`, 'routes/product.tsx', { id: `product-${slug}` })),
  ...caseStudies.map(({ slug }) =>
    route(`case-studies/${slug}`, 'routes/case-study.tsx', { id: `case-study-${slug}` }),
  ),
  route('*', 'routes/not-found.tsx'),
] satisfies RouteConfig;
