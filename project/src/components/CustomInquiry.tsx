import { MessageCircle } from 'lucide-react';
import { openWhatsApp, customDesignMessage } from '@/utils/whatsapp';

export default function CustomInquiry() {
  return (
    <section className="relative overflow-hidden bg-charcoal-950 py-16 sm:py-20 lg:py-24">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/8082311/pexels-photo-8082311.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950 via-charcoal-950/80 to-charcoal-950/40" />
      </div>

      <div className="container-luxury relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="section-eyebrow text-gold-400">Custom Inquiry</p>
          <h2 className="font-display text-3xl font-bold leading-tight text-cream-50 sm:text-4xl lg:text-5xl">
            Looking for Something Custom?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-cream-100/75">
            Have a specific design, size, fabric or color in mind? We can visit your home, understand your space and help bring your idea to life.
          </p>

          <div className="mt-9">
            <button
              type="button"
              onClick={() => openWhatsApp(customDesignMessage())}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-8 py-4 text-sm font-semibold tracking-wide text-white transition-all duration-300 hover:bg-[#1ebd5d] hover:shadow-xl"
            >
              <MessageCircle className="h-5 w-5" />
              Discuss Your Requirement on WhatsApp
            </button>
          </div>

          <p className="mt-8 font-display text-lg italic text-gold-300">
            Find Your Style. Make It Yours.
          </p>
        </div>
      </div>
    </section>
  );
}
