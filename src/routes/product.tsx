import { useLocation, type Location } from 'react-router';
import { ArchitectureDiagram } from '~/components/common/ArchitectureDiagram';
import { ArticleLayout, ArticleSection, BulletList } from '~/components/common/ArticleLayout';
import { ExternalLink } from '~/components/common/ExternalLink';
import { NotFound } from '~/components/common/NotFound';
import { StatusLabel } from '~/components/projects/StatusLabel';
import { SkillBadge } from '~/components/skills/SkillBadge';
import { productRole, products } from '~/data/products';
import { profile } from '~/data/profile';
import { pageMeta } from '~/utils/meta';
import { lastSegment } from '~/utils/url';

const findProduct = ({ pathname }: Location) =>
  products.find((product) => product.slug === lastSegment(pathname));

export function meta({ location }: { location: Location }) {
  const product = findProduct(location);
  if (!product) return [{ title: `Page not found | ${profile.shortName}` }];
  return pageMeta({
    title: `${product.title}, product case study | ${profile.shortName}`,
    description: product.summary,
    path: `products/${product.slug}/`,
    type: 'article',
  });
}

export default function ProductPage() {
  const product = findProduct(useLocation());
  if (!product?.caseStudy) return <NotFound />;
  const { problem, features, considerations, diagram } = product.caseStudy;

  return (
    <ArticleLayout
      back={{ to: '/#products', label: 'All products' }}
      title={product.title}
      summary={product.summary}
      aside={
        <div className="space-y-4">
          <ul className="flex flex-wrap gap-2" aria-label="Technologies">
            {product.technologies.map((technology) => (
              <SkillBadge key={technology} name={technology} />
            ))}
          </ul>
          <p className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <StatusLabel status={product.status} />
            <span className="text-sm text-muted">A Mark Technology product</span>
          </p>
          <div className="flex flex-wrap gap-3">
            {product.links.map(({ label, url }) => (
              <ExternalLink key={url} href={url} className="btn">
                {label}
              </ExternalLink>
            ))}
          </div>
        </div>
      }
    >
      <ArticleSection title="The problem">
        <p className="max-w-3xl">{problem}</p>
      </ArticleSection>
      <ArticleSection title="My role">
        <p className="max-w-3xl">{productRole}</p>
      </ArticleSection>
      <ArticleSection title="How it works">
        <ArchitectureDiagram diagram={diagram} />
        <p className="max-w-3xl text-base text-muted">
          This shows how people use the product. It does not describe its internal design.
        </p>
      </ArticleSection>
      <ArticleSection title="Main features">
        <dl className="grid gap-x-12 md:grid-cols-2">
          {features.map(({ name, detail }) => (
            <div key={name} className="border-t border-line py-4">
              <dt className="font-semibold">{name}</dt>
              <dd className="text-muted">{detail}</dd>
            </div>
          ))}
        </dl>
      </ArticleSection>
      <ArticleSection title="Worth noting">
        <BulletList items={considerations} />
      </ArticleSection>
    </ArticleLayout>
  );
}
