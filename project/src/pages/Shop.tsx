import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import PageHero from '@/components/PageHero';
import ProductCard from '@/components/ProductCard';
import { getProductsByCategory, products } from '@/data/products';
import { categories } from '@/data/categories';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { cn } from '@/utils/cn';

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
];

const filterCategories = ['All', ...categories.map((category) => category.name)];

export default function Shop() {
  useScrollReveal();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [visibleCount, setVisibleCount] = useState(12);

  useEffect(() => {
    document.title = 'Shop All Products | Awan Interior';
  }, []);

  useEffect(() => {
    setSearchQuery(initialQuery);
  }, [initialQuery]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q),
      );
    }

    // Category
    if (activeCategory !== 'All') {
      result = getProductsByCategory(activeCategory);
    }

    // Sort
    switch (sortBy) {
      case 'newest':
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'price-low':
        result.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
        break;
      case 'price-high':
        result.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
        break;
      case 'featured':
      default:
        result.sort((a, b) => Number(b.featured) - Number(a.featured));
        break;
    }

    return result;
  }, [searchQuery, activeCategory, sortBy]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    const params = new URLSearchParams(searchParams);
    if (value.trim()) {
      params.set('q', value.trim());
    } else {
      params.delete('q');
    }
    setSearchParams(params, { replace: true });
    setVisibleCount(12);
  };

  return (
    <>
      <PageHero
        eyebrow="Our Collection"
        title="Shop All Products"
        description="Browse our full range of sofas, beds, curtains and custom furniture. Filter by category, search by name, and order directly on WhatsApp."
        image="https://images.pexels.com/photos/8135496/pexels-photo-8135496.jpeg?auto=compress&cs=tinysrgb&w=1920"
      />

      <section className="py-12 sm:py-16">
        <div className="container-luxury">
          {/* Search bar */}
          <div className="mb-6 flex items-center gap-3 rounded-full border border-charcoal-200 bg-cream-50 px-5 py-3.5 shadow-sm">
            <Search className="h-5 w-5 text-charcoal-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search products by name..."
              className="flex-1 bg-transparent text-sm text-charcoal-900 placeholder-charcoal-400 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                className="text-xs font-medium text-charcoal-500 hover:text-charcoal-800"
              >
                Clear
              </button>
            )}
          </div>

          {/* Filters */}
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            {/* Category filter */}
            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
              {filterCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => { setActiveCategory(cat); setVisibleCount(12); }}
                  className={cn(
                    'whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-300',
                    activeCategory === cat
                      ? 'bg-charcoal-900 text-cream-50'
                      : 'bg-cream-100 text-charcoal-600 hover:bg-charcoal-100',
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Sort */}
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-charcoal-500" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-full border border-charcoal-200 bg-cream-50 px-4 py-2 text-xs font-semibold text-charcoal-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Results count */}
          <p className="mb-6 text-sm text-charcoal-500">
            Showing {visibleProducts.length} of {filteredProducts.length} products
          </p>

          {/* Product grid */}
          {visibleProducts.length > 0 ? (
            <>
              <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
                {visibleProducts.map((product, idx) => (
                  <ProductCard key={product.id} product={product} index={idx} />
                ))}
              </div>

              {hasMore && (
                <div className="mt-10 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((c) => c + 8)}
                    className="btn-outline"
                  >
                    Load More Products
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="py-20 text-center">
              <p className="font-display text-xl font-semibold text-charcoal-800">
                No products found
              </p>
              <p className="mt-2 text-sm text-charcoal-500">
                Try a different search or category filter.
              </p>
              <button
                type="button"
                onClick={() => { handleSearchChange(''); setActiveCategory('All'); }}
                className="mt-6 btn-outline"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
