import { useEffect } from 'react';
import { MessageCircle, Check, Home } from 'lucide-react';
import { useParams, Link } from 'react-router-dom';
import PageHero from '@/components/PageHero';
import ProductGrid from '@/components/ProductGrid';
import { getProductsByCategory } from '@/data/products';
import { openWhatsApp, customDesignMessage, homeCustomizationMessage } from '@/utils/whatsapp';
import { getCategoryBySlug } from '@/data/categories';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function Category() {
  useScrollReveal();
  const { slug } = useParams<{ slug: string }>();
  const category = slug ? getCategoryBySlug(slug) : undefined;
  const categoryProducts = category ? getProductsByCategory(category.name) : [];

  useEffect(() => {
    document.title = category
      ? `${category.name} Collection | Awan Interior`
      : 'Category | Awan Interior';
  }, [category]);

  if (!category) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center px-4 pt-20 text-center">
        <h1 className="font-display text-3xl font-bold text-charcoal-900">Category Not Found</h1>
        <Link to="/categories" className="btn-primary mt-8">
          Browse Categories
        </Link>
      </div>
    );
  }

  return (
    <>
      <PageHero
        eyebrow="Collection"
        title={`${category.name} Collection`}
        description={category.description}
        image={category.image}
      />

      <ProductGrid
        products={categoryProducts}
        eyebrow={`${categoryProducts.length} Pieces`}
        title={`Discover ${category.name}`}
        viewAllLink="/shop"
      />

      <section className="bg-cream-100 py-14 sm:py-20">
        <div className="container-luxury">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="section-eyebrow">Made For You</p>
              <h2 className="heading-2xl">Your Space, Your Way</h2>
              <p className="mt-4 text-base leading-relaxed text-charcoal-600">
                Every home has its own character. Talk to Awan Interior about the exact dimensions,
                colors, fabrics and finishes you have in mind.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  'Choose your preferred style',
                  'Customize dimensions and materials',
                  'Discuss directly on WhatsApp',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm font-medium text-charcoal-700">
                    <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-gold-100 text-gold-700">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => openWhatsApp(customDesignMessage())}
                  className="btn-whatsapp w-full sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" />
                  Discuss Your Requirement
                </button>
                <button
                  type="button"
                  onClick={() => openWhatsApp(homeCustomizationMessage())}
                  className="btn-outline w-full sm:w-auto"
                >
                  <Home className="h-4 w-4" />
                  Book a Home Visit
                </button>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl">
              <img
                src={category.image}
                alt={category.name}
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
