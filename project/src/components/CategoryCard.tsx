import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { Category } from '@/types';

interface CategoryCardProps {
  category: Category;
  index: number;
}

export default function CategoryCard({ category, index }: CategoryCardProps) {
  return (
    <Link
      to={`/category/${category.slug}`}
      className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-charcoal-900 reveal"
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <img
        src={category.image}
        alt={category.name}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-charcoal-950/30 to-transparent" />

      <div className="absolute inset-0 flex flex-col justify-end p-6">
        <h3 className="font-display text-xl font-bold text-cream-50 sm:text-2xl">
          {category.name}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-cream-100/75 line-clamp-2">
          {category.shortDescription}
        </p>
        <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-300">
          Explore Collection
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
        </span>
      </div>

      {/* Hover border accent */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-cream-50/0 transition-all duration-500 group-hover:ring-gold-300/40" />
    </Link>
  );
}
