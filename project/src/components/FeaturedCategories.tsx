import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import CategoryCard from './CategoryCard';
import { categories } from '@/data/categories';

export default function FeaturedCategories() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="container-luxury">
        <div className="mb-10 text-center sm:mb-14">
          <p className="section-eyebrow">Browse by Category</p>
          <h2 className="heading-2xl">Explore Our Collections</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-charcoal-600">
            From sofas and beds to curtains and custom furniture — discover pieces designed for
            comfort, style and your space.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {categories.map((cat, idx) => (
            <CategoryCard key={cat.slug} category={cat} index={idx} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/categories"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-charcoal-800 transition-colors hover:text-gold-700"
          >
            View All Categories
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
