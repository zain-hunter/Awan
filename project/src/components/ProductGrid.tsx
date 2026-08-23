import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { Product } from '@/types';
import ProductCard from './ProductCard';

interface ProductGridProps {
  products: Product[];
  title?: string;
  eyebrow?: string;
  viewAllLink?: string;
  viewAllLabel?: string;
}

export default function ProductGrid({
  products,
  title,
  eyebrow,
  viewAllLink,
  viewAllLabel = 'View All Products',
}: ProductGridProps) {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="container-luxury">
        {(title || viewAllLink) && (
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:mb-12 sm:flex-row sm:items-end">
            <div>
              {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
              {title && <h2 className="heading-2xl">{title}</h2>}
            </div>
            {viewAllLink && (
              <Link
                to={viewAllLink}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-charcoal-800 transition-colors hover:text-gold-700"
              >
                {viewAllLabel}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            )}
          </div>
        )}

        <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {products.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
