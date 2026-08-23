import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Home } from 'lucide-react';
import { openWhatsApp, generalInquiryMessage, homeCustomizationMessage } from '@/utils/whatsapp';

export default function Hero() {
  return (
    <section className="relative flex min-h-[88svh] items-center overflow-hidden sm:min-h-[92svh] lg:min-h-[100svh]">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/8135492/pexels-photo-8135492.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Luxurious living room with premium sofa and elegant decor"
          className="h-full w-full object-cover"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950/85 via-charcoal-950/60 to-charcoal-950/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/70 via-transparent to-charcoal-950/20" />
      </div>

      {/* Content */}
      <div className="container-luxury relative z-10 px-5 pb-10 pt-24 sm:pb-16 sm:pt-28 lg:px-8">
        <div className="max-w-2xl">
          <p className="animate-fade-up mb-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-300 sm:mb-5 sm:text-xs sm:tracking-[0.3em]">
            Premium Furniture & Interior Solutions
          </p>
          <h1
            className="animate-fade-up font-display text-3xl font-bold leading-[1.08] text-cream-50 text-balance sm:text-5xl lg:text-6xl xl:text-7xl"
            style={{ animationDelay: '0.1s' }}
          >
            Crafting Comfort.
            <br />
            <span className="text-gold-300">Designing Your Space.</span>
          </h1>
          <p
            className="animate-fade-up mt-5 max-w-xl text-sm leading-relaxed text-cream-100/80 sm:mt-6 sm:text-lg"
            style={{ animationDelay: '0.2s' }}
          >
            Premium sofas, beds, curtains and custom furniture designed to transform your home.
          </p>
          <div
            className="animate-fade-up mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:items-center sm:gap-4"
            style={{ animationDelay: '0.3s' }}
          >
            <Link
              to="/shop"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-cream-50 px-6 py-3.5 text-sm font-semibold tracking-wide text-charcoal-900 sm:w-auto sm:px-8 sm:py-4 transition-all duration-300 hover:bg-gold-300 hover:shadow-xl"
            >
              Explore Collection
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <button
              type="button"
              onClick={() => openWhatsApp(generalInquiryMessage())}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-cream-50/30 bg-cream-50/10 px-6 py-3.5 text-sm font-semibold tracking-wide text-cream-50 backdrop-blur-sm transition-all duration-300 hover:border-[#25D366] hover:bg-[#25D366] hover:text-white sm:w-auto sm:px-8 sm:py-4"
            >
              <MessageCircle className="h-4 w-4" />
              Order on WhatsApp
            </button>
          </div>
          <button
            type="button"
            onClick={() => openWhatsApp(homeCustomizationMessage())}
            className="animate-fade-up mt-4 inline-flex items-center gap-2 text-xs font-medium text-cream-100/75 underline decoration-gold-300/60 underline-offset-4 transition-colors hover:text-gold-300 sm:hidden"
            style={{ animationDelay: '0.35s' }}
          >
            <Home className="h-3.5 w-3.5" />
            Customize furniture at your home
          </button>

          {/* Stats strip */}
          <div
            className="animate-fade-up mt-14 flex flex-wrap gap-x-10 gap-y-4 border-t border-cream-50/15 pt-6"
            style={{ animationDelay: '0.4s' }}
          >
            {[
              { label: 'Custom Made', value: 'Sofas & Beds' },
              { label: 'Premium', value: 'Curtains' },
              { label: 'Tailored to', value: 'Your Space' },
            ].map((item) => (
              <div key={item.label}>
                <p className="font-display text-lg font-semibold text-cream-50">{item.value}</p>
                <p className="text-xs uppercase tracking-wider text-cream-200/60">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 lg:block">
        <div className="flex flex-col items-center gap-2 text-cream-100/50">
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <div className="h-12 w-px bg-gradient-to-b from-cream-100/50 to-transparent" />
        </div>
      </div>
    </section>
  );
}
