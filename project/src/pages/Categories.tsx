import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import CategoryCard from '@/components/CategoryCard';
import { categories } from '@/data/categories';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function Categories() {
  useScrollReveal();

  useEffect(() => {
    document.title = 'Categories | Awan Interior';
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Explore Our Range"
        title="Collections for Every Space"
        description="Discover thoughtfully crafted sofas, beds, curtains and custom furniture for the way you live."
        image="https://images.pexels.com/photos/29012619/pexels-photo-29012619.jpeg?auto=compress&cs=tinysrgb&w=1920"
      />
      <section className="py-14 sm:py-20 lg:py-24">
        <div className="container-luxury">
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
            {categories.map((category, index) => (
              <CategoryCard key={category.slug} category={category} index={index} />
            ))}
          </div>
          <div className="mt-12 rounded-2xl bg-charcoal-900 px-6 py-10 text-center sm:px-10">
            <p className="section-eyebrow text-gold-400">Have Something Specific in Mind?</p>
            <h2 className="font-display text-3xl font-bold text-cream-50">Let's Create It Together</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-cream-100/70">
              Every piece can be adapted to your space, style and requirements. Explore our custom furniture service.
            </p>
            <Link to="/custom-furniture" className="btn-gold mt-6">
              Explore Custom Furniture <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
