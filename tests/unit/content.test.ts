import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { automations } from '~/data/automations';
import { caseStudies } from '~/data/case-studies';
import { experience } from '~/data/experience';
import { heroDiagram } from '~/data/hero-diagram';
import { products } from '~/data/products';
import { profile } from '~/data/profile';
import { projects } from '~/data/projects';
import type { Diagram } from '~/types';
import { BOX, layoutDiagram } from '~/utils/diagram-layout';
import { safeExternalUrl } from '~/utils/url';

const diagrams: [string, Diagram][] = [
  ['hero', heroDiagram],
  ...projects.map((project): [string, Diagram] => [project.slug, project.diagram]),
  ...automations.map((automation): [string, Diagram] => [automation.title, automation.diagram]),
  ...products.flatMap((product): [string, Diagram][] =>
    product.caseStudy ? [[product.slug, product.caseStudy.diagram]] : [],
  ),
  ...caseStudies.map((study): [string, Diagram] => [study.slug, study.diagram]),
];

describe.each(diagrams)('diagram: %s', (_name, diagram) => {
  const { nodes, edges } = layoutDiagram(diagram);

  it('gives every node its own position and at least one edge', () => {
    expect(new Set(nodes.map((node) => `${node.col},${node.row}`)).size).toBe(nodes.length);
    for (const node of nodes) {
      expect(edges.some((edge) => edge.from === node.id || edge.to === node.id)).toBe(true);
    }
  });

  it('never routes a line through an unrelated box', () => {
    for (const edge of edges) {
      const others = nodes.filter((node) => node.id !== edge.from && node.id !== edge.to);
      edge.points.slice(1).forEach((end, index) => {
        const start = edge.points[index];
        if (!start) return;
        for (const box of others) {
          const overlaps =
            Math.max(start.x, end.x) >= box.x &&
            Math.min(start.x, end.x) <= box.x + BOX.width &&
            Math.max(start.y, end.y) >= box.y &&
            Math.min(start.y, end.y) <= box.y + BOX.height;
          expect(overlaps, `${edge.from} -> ${edge.to} crosses ${box.id}`).toBe(false);
        }
      });
    }
  });

  it('keeps text short enough to fit', () => {
    for (const node of nodes) {
      expect(node.label.length).toBeLessThanOrEqual(18);
      expect(node.detail?.length ?? 0).toBeLessThanOrEqual(23);
    }
    for (const edge of edges) {
      const vertical = edge.labelAt?.anchor === 'start';
      expect(edge.label?.length ?? 0).toBeLessThanOrEqual(vertical ? 16 : 10);
    }
  });
});

describe('projects', () => {
  it('covers the five planned demonstration projects with unique slugs', () => {
    expect(projects).toHaveLength(5);
    expect(new Set(projects.map((project) => project.slug)).size).toBe(5);
  });

  it('never marks a project completed without a published repository', () => {
    for (const project of projects) {
      if (project.status === 'Completed') expect(project.repositoryUrl).not.toBeNull();
    }
  });

  it('links only to case studies that exist', () => {
    const slugs = caseStudies.map((study) => study.slug);
    for (const project of projects) {
      expect(slugs).toEqual(expect.arrayContaining(project.relatedCaseStudies));
    }
  });
});

describe('products', () => {
  it('link only over HTTPS, and every live product has a link and a case study', () => {
    for (const product of products) {
      for (const link of product.links) expect(safeExternalUrl(link.url)).not.toBeNull();
      if (product.status === 'Live') {
        expect(product.links.length).toBeGreaterThan(0);
        expect(product.caseStudy).toBeDefined();
      }
    }
  });
});

describe('case studies', () => {
  it('covers eight topics with every required part filled in', () => {
    expect(caseStudies).toHaveLength(8);
    for (const study of caseStudies) {
      for (const part of [
        study.problem,
        study.requirements,
        study.architecture,
        study.decisions,
        study.security,
        study.testing,
        study.tradeoffs,
      ]) {
        expect(part.length).toBeGreaterThan(0);
      }
    }
  });
});

describe('CV and site', () => {
  const cv = readFileSync('cv/cv.html', 'utf8')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ');
  const cvMonth = (month: string) => month.split('-').reverse().join('/');

  it('agree on the title and education', () => {
    expect(cv).toContain(profile.title);
    for (const { degree, institution, graduation } of profile.education) {
      expect(cv).toContain(`${degree}, ${institution}, India | ${graduation}`);
    }
  });

  it.each(experience)('agree on $organisation', ({ role, organisation, location, start, end }) => {
    const period = `${cvMonth(start)} - ${end ? cvMonth(end) : 'Present'}`;
    expect(cv).toContain(`${role}, ${organisation} ${location} | ${period}`);
  });
});
