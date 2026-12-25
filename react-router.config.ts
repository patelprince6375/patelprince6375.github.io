import type { Config } from '@react-router/dev/config';
import { caseStudies } from './src/data/case-studies.ts';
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
    ...caseStudies.map((study) => `/case-studies/${study.slug}`),
  ],
} satisfies Config;
