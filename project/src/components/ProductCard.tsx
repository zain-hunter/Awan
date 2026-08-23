import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import type { Product } from '@/types';
import { formatPrice } from '@/data/products';
import { openWhatsApp, productInquiryMessage } from '@/utils/whatsapp';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
    <article
      className="group flex flex-col overflow-hidden rounded-2xl bg-cream-50 shadow-sm ring-1 ring-charcoal-900/5 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl hover:ring-charcoal-900/10 reveal"
      style={{ transitionDelay: `${(index % 4) * 80}ms` }}
    >
      {/* Image */}
      <Link
        to={`/product/${product.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-charcoal-100"
        aria-label={`View ${product.name} details`}
      >
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        {/* Category badge */}
        <span className="absolute left-2 top-2 max-w-[58%] truncate rounded-full bg-cream-50/90 px-2 py-1 text-[8px] font-semibold uppercase tracking-wide text-charcoal-800 backdrop-blur-sm sm:left-3 sm:top-3 sm:max-w-none sm:px-3 sm:text-[10px] sm:tracking-wider">
          {product.category}
        </span>
        {/* Customizable badge */}
        {product.customizable && (
          <span className="absolute right-2 top-2 hidden rounded-full bg-gold-500/90 px-2 py-1 text-[8px] font-semibold uppercase tracking-wide text-charcoal-900 backdrop-blur-sm sm:right-3 sm:top-3 sm:inline-block sm:px-3 sm:text-[10px] sm:tracking-wider">
            Customizable
          </span>
        )}
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <h3 className="font-display text-sm font-semibold leading-tight text-charcoal-900 sm:text-lg">
          <Link
            to={`/product/${product.slug}`}
            className="transition-colors hover:text-gold-700"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 hidden text-sm leading-relaxed text-charcoal-600 line-clamp-2 sm:block">
          {product.shortDescription}
        </p>

        <div className="mt-3 flex flex-col items-start gap-1 sm:mt-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-display text-xs font-bold text-charcoal-900 sm:text-base">
            {formatPrice(product)}
          </span>
          {product.customizable && (
            <span className="text-[9px] font-medium uppercase tracking-wider text-gold-600 sm:text-[10px]">
              Made to Order
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="mt-4 flex items-center gap-1.5 sm:mt-5 sm:gap-2.5">
          <Link
            to={`/product/${product.slug}`}
            className="inline-flex flex-1 items-center justify-center gap-1 rounded-full border border-charcoal-200 px-2 py-2.5 text-[10px] font-semibold tracking-wide text-charcoal-800 transition-all duration-300 hover:border-charcoal-900 hover:bg-charcoal-900 hover:text-cream-50 sm:gap-1.5 sm:px-4 sm:text-xs"
          >
            View Details
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => openWhatsApp(productInquiryMessage(product.name))}
            aria-label={`Ask about ${product.name} on WhatsApp`}
            className="inline-flex items-center justify-center rounded-full bg-[#25D366] px-2.5 py-2.5 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#1ebd5d] hover:shadow-md sm:px-4"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">WhatsApp</span>
          </button>
        </div>
      </div>
    </article>
  );
}
