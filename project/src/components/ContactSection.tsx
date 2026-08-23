import { Phone, MessageCircle, User } from 'lucide-react';
import { WHATSAPP_DISPLAY_NUMBER, openWhatsApp, generalInquiryMessage } from '@/utils/whatsapp';

export default function ContactSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="container-luxury">
        <div className="mb-12 text-center">
          <p className="section-eyebrow">Get In Touch</p>
          <h2 className="heading-2xl">Contact Awan Interior</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-charcoal-600">
            Have a question or want to place an order? Reach out directly — we are happy to help.
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-3">
          {/* Owner */}
          <div className="reveal rounded-2xl border border-charcoal-200/60 bg-cream-50 p-7 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-charcoal-900 text-cream-50">
              <User className="h-6 w-6" />
            </div>
            <h3 className="font-display text-base font-semibold text-charcoal-900">Owner</h3>
            <p className="mt-2 text-sm text-charcoal-600">Malik Arslan Fayyaz</p>
            <p className="text-sm text-charcoal-600">Awan Interior</p>
          </div>

          {/* Phone */}
          <div className="reveal rounded-2xl border border-charcoal-200/60 bg-cream-50 p-7 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gold-500 text-charcoal-900">
              <Phone className="h-6 w-6" />
            </div>
            <h3 className="font-display text-base font-semibold text-charcoal-900">Phone</h3>
            <a
              href="tel:+923188188034"
              className="mt-2 block text-sm text-charcoal-600 transition-colors hover:text-gold-700"
            >
              {WHATSAPP_DISPLAY_NUMBER}
            </a>
            <a
              href="tel:+923188188034"
              className="mt-3 inline-flex items-center gap-2 rounded-full border border-charcoal-200 px-4 py-2 text-xs font-semibold text-charcoal-800 transition-all hover:bg-charcoal-900 hover:text-cream-50"
            >
              <Phone className="h-3.5 w-3.5" />
              Call Now
            </a>
          </div>

          {/* WhatsApp */}
          <div className="reveal rounded-2xl border border-charcoal-200/60 bg-cream-50 p-7 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white">
              <MessageCircle className="h-6 w-6" />
            </div>
            <h3 className="font-display text-base font-semibold text-charcoal-900">WhatsApp</h3>
            <p className="mt-2 text-sm text-charcoal-600">{WHATSAPP_DISPLAY_NUMBER}</p>
            <button
              type="button"
              onClick={() => openWhatsApp(generalInquiryMessage())}
              className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-[#1ebd5d]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
