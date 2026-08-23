import { useEffect } from 'react';
import Hero from '@/components/Hero';
import FeaturedCategories from '@/components/FeaturedCategories';
import ProductGrid from '@/components/ProductGrid';
import WhyChooseUs from '@/components/WhyChooseUs';
import CustomFurnitureSection from '@/components/CustomFurnitureSection';
import Gallery from '@/components/Gallery';
import AboutSection from '@/components/AboutSection';
import Testimonials from '@/components/Testimonials';
import CustomInquiry from '@/components/CustomInquiry';
import ContactSection from '@/components/ContactSection';
import { getFeaturedProducts } from '@/data/products';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function Home() {
  useScrollReveal();
  const featuredProducts = getFeaturedProducts();

  useEffect(() => {
    document.title = 'Awan Interior | Premium Sofas, Beds, Curtains & Custom Furniture';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        "Explore Awan Interior's sofas, beds, curtains and custom furniture. Contact Malik Arslan Fayyaz directly on WhatsApp for orders and customization.",
      );
    }
  }, []);

  return (
    <>
      <Hero />
      <FeaturedCategories />
      <ProductGrid
        products={featuredProducts}
        eyebrow="Featured Products"
        title="Our Featured Collection"
        viewAllLink="/shop"
      />
      <WhyChooseUs />
      <CustomFurnitureSection />
      <Gallery />
      <AboutSection />
      <Testimonials />
      <CustomInquiry />
      <ContactSection />
    </>
  );
}
