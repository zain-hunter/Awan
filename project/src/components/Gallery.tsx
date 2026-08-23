import { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface GalleryImage {
  src: string;
  alt: string;
  category: string;
}

const galleryImages: GalleryImage[] = [
  { src: 'https://images.pexels.com/photos/8135492/pexels-photo-8135492.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Luxurious living room with elegant chandeliers', category: 'Living Rooms' },
  { src: 'https://images.pexels.com/photos/8135275/pexels-photo-8135275.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Beige sofa with plush cushions', category: 'Sofas' },
  { src: 'https://images.pexels.com/photos/8135248/pexels-photo-8135248.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Upscale bedroom with plush bedding', category: 'Bedrooms' },
  { src: 'https://images.pexels.com/photos/462197/pexels-photo-462197.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Elegant white curtains with sunlight', category: 'Curtains' },
  { src: 'https://images.pexels.com/photos/6654031/pexels-photo-6654031.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Woodworking craftsmanship close-up', category: 'Custom Furniture' },
  { src: 'https://images.pexels.com/photos/8082311/pexels-photo-8082311.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Living room with large windows and decor', category: 'Interior Designs' },
  { src: 'https://images.pexels.com/photos/19689228/pexels-photo-19689228.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Living room with blue sofas', category: 'Living Rooms' },
  { src: 'https://images.pexels.com/photos/7533768/pexels-photo-7533768.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Comfortable bed with beige coverlet', category: 'Bedrooms' },
  { src: 'https://images.pexels.com/photos/17947890/pexels-photo-17947890.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Elegant living room with marble stairs', category: 'Interior Designs' },
  { src: 'https://images.pexels.com/photos/16912480/pexels-photo-16912480.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Vintage window drapes with elegant lighting', category: 'Curtains' },
  { src: 'https://images.pexels.com/photos/7045703/pexels-photo-7045703.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Living room with beige curtains and armchairs', category: 'Interior Designs' },
  { src: 'https://images.pexels.com/photos/37145331/pexels-photo-37145331.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Wooden furniture pieces on workshop table', category: 'Custom Furniture' },
];

const galleryCategories = ['All', 'Living Rooms', 'Sofas', 'Bedrooms', 'Curtains', 'Custom Furniture', 'Interior Designs'];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredImages =
    activeCategory === 'All'
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const prevImage = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? prev : (prev - 1 + filteredImages.length) % filteredImages.length));
  }, [filteredImages.length]);

  const nextImage = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? prev : (prev + 1) % filteredImages.length));
  }, [filteredImages.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'ArrowRight') nextImage();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIndex, closeLightbox, prevImage, nextImage]);

  return (
    <section className="bg-cream-100 py-16 sm:py-20 lg:py-24">
      <div className="container-luxury">
        <div className="mb-10 text-center">
          <p className="section-eyebrow">Inspiration Gallery</p>
          <h2 className="heading-2xl">A Look Inside Our Work</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-charcoal-600">
            Browse a selection of furniture and interior pieces crafted and styled by Awan Interior.
          </p>
        </div>

        {/* Category filter */}
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {galleryCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-charcoal-900 text-cream-50'
                  : 'bg-cream-50 text-charcoal-600 hover:bg-charcoal-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry grid */}
        <div className="columns-2 gap-4 sm:columns-3 lg:columns-4 [&>*]:mb-4">
          {filteredImages.map((img, idx) => (
            <button
              key={`${img.src}-${idx}`}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group relative block w-full overflow-hidden rounded-xl break-inside-avoid reveal"
              aria-label={`Open ${img.alt} in lightbox`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-charcoal-950/0 transition-colors duration-500 group-hover:bg-charcoal-950/40" />
              <span className="absolute bottom-3 left-3 rounded-full bg-cream-50/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-charcoal-800 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                {img.category}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-charcoal-950/90 backdrop-blur-sm animate-fade-in"
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close lightbox"
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-cream-50/10 text-cream-50 transition-colors hover:bg-cream-50/20"
          >
            <X className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); prevImage(); }}
            aria-label="Previous image"
            className="absolute left-4 flex h-12 w-12 items-center justify-center rounded-full bg-cream-50/10 text-cream-50 transition-colors hover:bg-cream-50/20 sm:left-8"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); nextImage(); }}
            aria-label="Next image"
            className="absolute right-4 flex h-12 w-12 items-center justify-center rounded-full bg-cream-50/10 text-cream-50 transition-colors hover:bg-cream-50/20 sm:right-8"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
          <figure
            className="animate-scale-in max-h-[85vh] max-w-5xl px-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={filteredImages[lightboxIndex].src.replace('w=800', 'w=1600')}
              alt={filteredImages[lightboxIndex].alt}
              className="max-h-[80vh] w-auto rounded-xl object-contain"
            />
            <figcaption className="mt-4 text-center text-sm text-cream-100/70">
              {filteredImages[lightboxIndex].alt} — {filteredImages[lightboxIndex].category}
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
