import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MessageCircle, Check, Ruler, Palette, Package } from 'lucide-react';
import { getProductBySlug, formatPrice, products } from '@/data/products';
import { openWhatsApp, productInquiryMessage, customizationMessage } from '@/utils/whatsapp';
import ProductCard from '@/components/ProductCard';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { cn } from '@/utils/cn';

export default function ProductDetails() {
  useScrollReveal();
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const product = slug ? getProductBySlug(slug) : undefined;

  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setActiveImage(0);
    if (product) {
      document.title = `${product.name} | Awan Interior`;
    }
  }, [product]);

  if (!product) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center px-4 pt-20 text-center">
        <h1 className="font-display text-3xl font-bold text-charcoal-900">Product Not Found</h1>
        <p className="mt-3 text-charcoal-600">
          The product you are looking for does not exist or has been removed.
        </p>
        <button
          type="button"
          onClick={() => navigate('/shop')}
          className="mt-8 btn-primary"
        >
          Back to Shop
        </button>
      </div>
    );
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const availabilityLabel =
    product.availability === 'in-stock'
      ? 'In Stock'
      : product.availability === 'made-to-order'
        ? 'Made to Order'
        : 'Contact for Availability';

  return (
    <>
      {/* Breadcrumb */}
      <div className="border-b border-charcoal-200/50 bg-cream-100 pt-20 lg:pt-24">
        <div className="container-luxury py-4">
          <nav className="flex items-center gap-2 text-xs text-charcoal-500">
            <Link to="/" className="transition-colors hover:text-charcoal-900">Home</Link>
            <span>/</span>
            <Link to="/shop" className="transition-colors hover:text-charcoal-900">Shop</Link>
            <span>/</span>
            <Link to={`/category/${product.category.toLowerCase().replace(/\s+/g, '-')}`} className="transition-colors hover:text-charcoal-900">
              {product.category}
            </Link>
            <span>/</span>
            <span className="text-charcoal-800">{product.name}</span>
          </nav>
        </div>
      </div>

      <section className="py-10 sm:py-14 lg:py-16">
        <div className="container-luxury">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            {/* Images */}
            <div className="lg:sticky lg:top-28 lg:self-start">
              <div className="overflow-hidden rounded-2xl bg-charcoal-100">
                <img
                  src={product.images[activeImage]}
                  alt={product.name}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              {product.images.length > 1 && (
                <div className="mt-4 grid grid-cols-4 gap-3">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImage(idx)}
                      aria-label={`View image ${idx + 1} of ${product.name}`}
                      className={cn(
                        'overflow-hidden rounded-xl ring-2 transition-all duration-300',
                        activeImage === idx
                          ? 'ring-gold-500'
                          : 'ring-transparent hover:ring-charcoal-300',
                      )}
                    >
                      <img
                        src={img}
                        alt={`${product.name} thumbnail ${idx + 1}`}
                        loading="lazy"
                        className="aspect-square w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Details */}
            <div>
              <span className="inline-block rounded-full bg-cream-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-charcoal-700">
                {product.category}
              </span>
              <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-charcoal-900 sm:text-4xl">
                {product.name}
              </h1>

              <div className="mt-4 flex items-center gap-3">
                <span className="font-display text-2xl font-bold text-charcoal-900">
                  {formatPrice(product)}
                </span>
                <span className="rounded-full bg-gold-100 px-3 py-1 text-xs font-semibold text-gold-700">
                  {availabilityLabel}
                </span>
              </div>

              <p className="mt-5 text-base leading-relaxed text-charcoal-600">
                {product.description}
              </p>

              {/* Specs */}
              <div className="mt-7 space-y-4 rounded-2xl border border-charcoal-200/60 bg-cream-100 p-6">
                <div className="flex items-start gap-3">
                  <Package className="mt-0.5 h-5 w-5 flex-shrink-0 text-gold-600" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-500">Material</p>
                    <p className="text-sm text-charcoal-800">{product.material}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-gold-600" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-500">Customization</p>
                    <p className="text-sm text-charcoal-800">
                      {product.customizable ? 'Available — tailored to your requirements' : 'Not available for this product'}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Palette className="mt-0.5 h-5 w-5 flex-shrink-0 text-gold-600" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-500">Available Colors</p>
                    <div className="mt-1.5 flex flex-wrap gap-2">
                      {product.colors.map((color) => (
                        <span
                          key={color}
                          className="rounded-full border border-charcoal-200 bg-cream-50 px-3 py-1 text-xs font-medium text-charcoal-700"
                        >
                          {color}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Ruler className="mt-0.5 h-5 w-5 flex-shrink-0 text-gold-600" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-500">Available Sizes</p>
                    <div className="mt-1.5 flex flex-wrap gap-2">
                      {product.sizes.map((size) => (
                        <span
                          key={size}
                          className="rounded-full border border-charcoal-200 bg-cream-50 px-3 py-1 text-xs font-medium text-charcoal-700"
                        >
                          {size}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* CTAs */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => openWhatsApp(productInquiryMessage(product.name))}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-4 text-sm font-semibold tracking-wide text-white transition-all duration-300 hover:bg-[#1ebd5d] hover:shadow-lg"
                >
                  <MessageCircle className="h-5 w-5" />
                  Order on WhatsApp
                </button>
                {product.customizable && (
                  <button
                    type="button"
                    onClick={() => openWhatsApp(customizationMessage(product.name))}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-charcoal-300 px-7 py-4 text-sm font-semibold tracking-wide text-charcoal-800 transition-all duration-300 hover:border-charcoal-900 hover:bg-charcoal-900 hover:text-cream-50"
                  >
                    Ask About Customization
                  </button>
                )}
              </div>

              {/* Back link */}
              <Link
                to="/shop"
                className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-charcoal-600 transition-colors hover:text-charcoal-900"
              >
                <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
                Back to Shop
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related products */}
      {relatedProducts.length > 0 && (
        <section className="bg-cream-100 py-16 sm:py-20">
          <div className="container-luxury">
            <div className="mb-10 flex items-end justify-between">
              <div>
                <p className="section-eyebrow">You May Also Like</p>
                <h2 className="font-display text-2xl font-bold text-charcoal-900 sm:text-3xl">
                  More from {product.category}
                </h2>
              </div>
              <Link
                to="/shop"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-charcoal-800 transition-colors hover:text-gold-700"
              >
                View All
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
              {relatedProducts.map((p, idx) => (
                <ProductCard key={p.id} product={p} index={idx} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
