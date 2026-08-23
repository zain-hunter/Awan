import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function AboutSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="container-luxury">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Content */}
          <div className="reveal order-2 lg:order-1">
            <p className="section-eyebrow">About Us</p>
            <h2 className="heading-2xl">About Awan Interior</h2>
            <p className="mt-5 text-base leading-relaxed text-charcoal-600">
              Awan Interior is a furniture and interior solutions business dedicated to creating
              comfortable, stylish and customized spaces. From sofas and beds to curtains and custom
              furniture, we help customers bring their preferred designs to life.
            </p>

            <div className="mt-7 rounded-2xl border border-charcoal-200/60 bg-cream-100 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                Business Owner
              </p>
              <p className="mt-2 font-display text-xl font-bold text-charcoal-900">
                Malik Arslan Fayyaz
              </p>
              <p className="mt-1 text-sm text-charcoal-600">Awan Interior</p>
            </div>

            <Link
              to="/about"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-charcoal-800 transition-colors hover:text-gold-700"
            >
              Learn More About Us
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Image */}
          <div className="reveal order-1 lg:order-2">
            <div className="overflow-hidden rounded-2xl">
              <img
                src="https://images.pexels.com/photos/7546323/pexels-photo-7546323.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Awan Interior furniture showroom"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
