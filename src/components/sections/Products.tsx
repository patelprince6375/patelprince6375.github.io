import { Section } from '~/components/common/Section';
import { ProductCard } from '~/components/projects/ProductCard';
import { clientProjects, products } from '~/data/products';

export function Products() {
  return (
    <Section
      id="products"
      title="Mark Technology products"
      intro="Products from Mark Technology, the company I founded. I guide the developers on features and workflows, and manage delivery through CI/CD."
      tinted
    >
      <ul className="grid gap-5 md:grid-cols-2">
        {products.map((product) => (
          <li key={product.slug}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
      <h3 className="mt-14 text-2xl">Client projects</h3>
      <p className="mt-2 text-muted">Work for clients of Mark Technology.</p>
      <dl className="mt-5 grid gap-x-12 md:grid-cols-3">
        {clientProjects.map(({ title, summary, technologies }) => (
          <div key={title} className="border-t border-line-strong py-4">
            <dt className="font-semibold">{title}</dt>
            <dd className="mt-1 text-muted">{summary}</dd>
            {technologies.length > 0 && (
              <dd className="mt-2 font-mono text-sm">{technologies.join(', ')}</dd>
            )}
          </div>
        ))}
      </dl>
    </Section>
  );
}
