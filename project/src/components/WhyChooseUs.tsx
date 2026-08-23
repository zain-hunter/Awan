import { Hammer, Palette, Ruler, Sofa, PhoneCall, Sparkles } from 'lucide-react';

const benefits = [
  {
    icon: Hammer,
    title: 'Quality Craftsmanship',
    description: 'Carefully crafted furniture using quality materials and proven techniques.',
  },
  {
    icon: Palette,
    title: 'Custom Designs',
    description: 'Choose designs, colors, fabrics and dimensions according to your requirements.',
  },
  {
    icon: Sofa,
    title: 'Comfortable & Stylish',
    description: 'Furniture designed to combine everyday comfort with modern aesthetics.',
  },
  {
    icon: PhoneCall,
    title: 'Personalized Service',
    description: 'Direct communication with the owner throughout the entire process.',
  },
  {
    icon: Ruler,
    title: 'Made for Your Space',
    description: 'Custom dimensions and designs tailored for different room sizes.',
  },
  {
    icon: Sparkles,
    title: 'Direct WhatsApp Ordering',
    description: 'Easy and direct communication with Awan Interior for orders and inquiries.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-charcoal-900 py-16 sm:py-20 lg:py-24">
      <div className="container-luxury">
        <div className="mb-12 text-center">
          <p className="section-eyebrow text-gold-400">Why Awan Interior</p>
          <h2 className="font-display text-3xl font-bold text-cream-50 sm:text-4xl lg:text-5xl">
            Crafted With Care, Made For You
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, idx) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="reveal group rounded-2xl border border-cream-100/10 bg-cream-50/5 p-7 transition-all duration-500 hover:border-gold-400/30 hover:bg-cream-50/10"
                style={{ transitionDelay: `${(idx % 3) * 100}ms` }}
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-gold-400/15 text-gold-300 transition-colors duration-300 group-hover:bg-gold-400 group-hover:text-charcoal-900">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-semibold text-cream-50">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cream-200/70">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
