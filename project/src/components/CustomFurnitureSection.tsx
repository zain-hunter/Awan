import { MessageCircle, Check, Home } from 'lucide-react';
import { openWhatsApp, customDesignMessage, homeCustomizationMessage } from '@/utils/whatsapp';

const features = [
  'Choose your preferred design',
  'Select fabrics and colors',
  'Customize dimensions for your space',
  'Direct discussion with the owner',
];

const images = [
  'https://images.pexels.com/photos/6654031/pexels-photo-6654031.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/8135275/pexels-photo-8135275.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/6903157/pexels-photo-6903157.jpeg?auto=compress&cs=tinysrgb&w=800',
];

export default function CustomFurnitureSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="container-luxury">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Image collage */}
          <div className="reveal grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="overflow-hidden rounded-2xl">
                <img
                  src={images[0]}
                  alt="Craftsman working with wood"
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="overflow-hidden rounded-2xl">
                <img
                  src={images[1]}
                  alt="Custom designed sofa"
                  loading="lazy"
                  className="aspect-square w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
            <div className="mt-8 space-y-4">
              <div className="overflow-hidden rounded-2xl">
                <img
                  src={images[2]}
                  alt="Custom designed bedroom"
                  loading="lazy"
                  className="aspect-square w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-center rounded-2xl bg-charcoal-900 p-6 text-center">
                <div>
                  <p className="font-display text-2xl font-bold text-gold-300">100%</p>
                  <p className="mt-1 text-xs uppercase tracking-wider text-cream-100/70">
                    Made to Your Specs
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="reveal">
            <p className="section-eyebrow">Custom Furniture</p>
            <h2 className="heading-2xl">Designed Around You</h2>
            <p className="mt-5 text-base leading-relaxed text-charcoal-600">
              Every home is different. Awan Interior creates customized furniture according to your
              preferred design, size, fabric, color and space — so every piece feels truly yours.
            </p>
            <p className="mt-3 text-sm font-medium leading-relaxed text-gold-700">
              We can also customize furniture at your home, taking measurements and designing around your room.
            </p>

            <ul className="mt-7 space-y-3">
              {features.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-gold-100 text-gold-700">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-sm font-medium text-charcoal-700">{feature}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => openWhatsApp(customDesignMessage())}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold tracking-wide text-white transition-all duration-300 hover:bg-[#1ebd5d] hover:shadow-lg sm:px-8 sm:py-4"
              >
                <MessageCircle className="h-4 w-4" />
                Discuss Your Custom Design
              </button>
              <button
                type="button"
                onClick={() => openWhatsApp(homeCustomizationMessage())}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-charcoal-300 px-6 py-3.5 text-sm font-semibold tracking-wide text-charcoal-800 transition-all duration-300 hover:border-charcoal-900 hover:bg-charcoal-900 hover:text-cream-50"
              >
                <Home className="h-4 w-4" />
                Customize at Home
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
