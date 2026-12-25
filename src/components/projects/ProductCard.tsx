import { Link } from 'react-router';
import type { Product } from '~/types';
import { StatusLabel } from './StatusLabel';

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className={`card h-full p-6 ${product.caseStudy ? 'card-link' : ''}`}>
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-xl">
          {product.caseStudy ? (
            <Link to={`/products/${product.slug}/`} className="card-link-target hover:text-accent">
              {product.title}
            </Link>
          ) : (
            product.title
          )}
        </h3>
        <span className="pt-1">
          <StatusLabel status={product.status} />
        </span>
      </div>
      <p className="mt-3 text-muted">{product.summary}</p>
      <p className="mt-4 font-mono text-sm">
        <span className="sr-only">Technologies: </span>
        {product.technologies.join(', ')}
      </p>
    </article>
  );
}
