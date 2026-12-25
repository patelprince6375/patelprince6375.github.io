import type { Config } from '@react-router/dev/config';
import { caseStudies } from './src/data/case-studies.ts';
import { products } from './src/data/products.ts';
import { projects } from './src/data/projects.ts';
import { site } from './src/data/site.ts';

export default {
  appDirectory: 'src',
  basename: site.basePath,
  ssr: false,
  prerender: [
    '/',
    '/404',
    ...projects.map((project) => `/projects/${project.slug}`),
    ...products
      .filter((product) => product.caseStudy)
      .map((product) => `/products/${product.slug}`),
    ...caseStudies.map((study) => `/case-studies/${study.slug}`),
  ],
} satisfies Config;
