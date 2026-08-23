import { useEffect } from 'react';
import { Check, MessageCircle, ArrowRight, Home, Ruler, Palette, Truck } from 'lucide-react';
import PageHero from '@/components/PageHero';
import ProductGrid from '@/components/ProductGrid';
import { getProductsByCategory } from '@/data/products';
import { openWhatsApp, customDesignMessage, homeCustomizationMessage } from '@/utils/whatsapp';

const steps = [
  {
    number: '01',
    title: 'Share Your Vision',
    text: 'Tell us about the room, style, size and feeling you want to create.',
  },
  {
    number: '02',
    title: 'Choose Your Details',
    text: 'Select fabrics, finishes, colors and dimensions with direct guidance.',
  },
  {
    number: '03',
    title: 'Made For Your Space',
    text: 'We craft your furniture to your requirements and keep you close throughout.',
  },
];

const benefits = [
  'Design around your exact dimensions',
  'Choose from fabrics, colors and finishes',
  'Direct communication with Malik Arslan Fayyaz',
  'Furniture made with your lifestyle in mind',
];

const homeFeatures = [
  {
    icon: Home,
    title: 'We Come To Your Home',
    text: 'We visit your space to take measurements, understand your room layout and suggest the best design for your home.',
  },
  {
    icon: Ruler,
    title: 'Measured To Fit',
    text: 'Every piece is built to the exact dimensions of your room — no guesswork, no gaps, just a perfect fit.',
  },
  {
    icon: Palette,
    title: 'Your Colors & Fabrics',
    text: 'Choose from a range of fabrics, colors and finishes that match your walls, floors and personal style.',
  },
  {
    icon: Truck,
    title: 'Crafted & Delivered',
    text: 'Once ready, we carefully deliver and place your furniture exactly where it belongs in your home.',
  },
];

export default function CustomFurniture() {
  useEffect(() => {
    document.title = 'Custom Furniture | Awan Interior';
  }, []);

  const customProducts = getProductsByCategory('Custom Furniture');

  return (
    <>
      <PageHero
        eyebrow="Made For You"
        title="Designed Around You"
        description="Every home is different. We create custom sofas, beds, curtains and furniture according to your design, size, fabric, color and space."
        image="https://images.pexels.com/photos/6654031/pexels-photo-6654031.jpeg?auto=compress&cs=tinysrgb&w=1920"
      />

      {/* Intro section */}
      <section className="py-14 sm:py-20 lg:py-24">
        <div className="container-luxury">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="overflow-hidden rounded-2xl">
              <img
                src="https://images.pexels.com/photos/30216939/pexels-photo-30216939.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Furniture craftsman working carefully in a workshop"
                className="aspect-[4/5] w-full object-cover"
                loading="lazy"
              />
            </div>
            <div>
              <p className="section-eyebrow">Your Ideas, Our Craft</p>
              <h2 className="heading-2xl">Furniture that feels like it belongs to you.</h2>
              <p className="mt-5 text-base leading-relaxed text-charcoal-600">
                A room should work for the way you live. Whether you have a clear sketch or just a
                feeling in mind, Awan Interior helps turn that idea into a comfortable, beautiful piece.
              </p>
              <ul className="mt-7 space-y-3">
                {benefits.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm font-medium text-charcoal-700">
                    <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-gold-100 text-gold-700">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => openWhatsApp(customDesignMessage())}
                className="btn-whatsapp mt-8 w-full sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" />
                Start a Conversation
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Home customization section */}
      <section className="bg-cream-100 py-14 sm:py-20 lg:py-24">
        <div className="container-luxury">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="section-eyebrow">We Visit Your Home</p>
            <h2 className="heading-2xl">We Also Customize Furniture At Your Home</h2>
            <p className="mt-4 text-base leading-relaxed text-charcoal-600">
              Not sure what will fit? We come to your home, take measurements, understand your space
              and design furniture that fits perfectly — built around your room, not the other way around.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {homeFeatures.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="reveal rounded-2xl border border-charcoal-200/60 bg-cream-50 p-6 text-center transition-all duration-500 hover:shadow-lg"
                  style={{ transitionDelay: `${idx * 80}ms` }}
                >
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gold-100 text-gold-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-charcoal-900">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-600">
                    {feature.text}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => openWhatsApp(homeCustomizationMessage())}
              className="btn-primary"
            >
              <Home className="h-4 w-4" />
              Book a Home Visit
            </button>
          </div>
        </div>
      </section>

      {/* Process section */}
      <section className="bg-charcoal-900 py-14 text-cream-50 sm:py-20">
        <div className="container-luxury">
          <div className="mb-10 max-w-2xl">
            <p className="section-eyebrow text-gold-400">The Process</p>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              From conversation to your room.
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-cream-50/10 bg-cream-50/5 p-6 sm:p-8"
              >
                <span className="font-display text-3xl font-bold text-gold-300">
                  {step.number}
                </span>
                <h3 className="mt-6 font-display text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream-100/65">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProductGrid
        products={customProducts}
        eyebrow="Ideas to Begin With"
        title="Custom Furniture Examples"
        viewAllLink="/shop"
      />

      {/* Final CTA */}
      <section className="bg-cream-100 py-14 sm:py-20">
        <div className="container-luxury text-center">
          <p className="section-eyebrow">Ready When You Are</p>
          <h2 className="heading-2xl">Have a space in mind?</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-charcoal-600">
            Send us your requirements on WhatsApp. A simple conversation is the first step.
          </p>
          <button
            type="button"
            onClick={() => openWhatsApp(customDesignMessage())}
            className="btn-primary mt-7"
          >
            Discuss Your Design
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </>
  );
}
