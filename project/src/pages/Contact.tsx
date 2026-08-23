import { FormEvent, useEffect, useState } from 'react';
import { MessageCircle, Phone, User, Send, Home } from 'lucide-react';
import PageHero from '@/components/PageHero';
import ContactSection from '@/components/ContactSection';
import {
  WHATSAPP_DISPLAY_NUMBER,
  openWhatsApp,
  contactFormMessage,
  generalInquiryMessage,
  homeCustomizationMessage,
} from '@/utils/whatsapp';

export default function Contact() {
  const [sent, setSent] = useState(false);

  useEffect(() => {
    document.title = 'Contact Awan Interior | WhatsApp Furniture Orders';
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    openWhatsApp(
      contactFormMessage(
        String(form.get('name') ?? ''),
        String(form.get('phone') ?? ''),
        String(form.get('requirement') ?? ''),
        String(form.get('message') ?? ''),
      ),
    );
    setSent(true);
    event.currentTarget.reset();
  };

  return (
    <>
      <PageHero
        eyebrow="We Are Here to Help"
        title="Let's Talk About Your Space"
        description="Ask a question, request a quote or share your furniture idea directly with Awan Interior."
        image="https://images.pexels.com/photos/7045703/pexels-photo-7045703.jpeg?auto=compress&cs=tinysrgb&w=1920"
      />

      <section className="py-14 sm:py-20">
        <div className="container-luxury">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            {/* Left: contact info */}
            <div>
              <p className="section-eyebrow">Direct Contact</p>
              <h2 className="heading-2xl">A real conversation starts here.</h2>
              <p className="mt-5 text-base leading-relaxed text-charcoal-600">
                The easiest way to reach Awan Interior is WhatsApp. Send a message with your
                requirements and Malik Arslan Fayyaz will guide you through the next step.
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href="tel:+923188188034"
                  className="flex items-center gap-4 rounded-2xl border border-charcoal-200/60 p-4 transition-colors hover:bg-cream-100"
                >
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-gold-100 text-gold-700">
                    <Phone className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-charcoal-500">
                      Call us
                    </span>
                    <span className="text-sm font-semibold text-charcoal-900">
                      {WHATSAPP_DISPLAY_NUMBER}
                    </span>
                  </span>
                </a>

                <button
                  type="button"
                  onClick={() => openWhatsApp(generalInquiryMessage())}
                  className="flex w-full items-center gap-4 rounded-2xl border border-charcoal-200/60 p-4 text-left transition-colors hover:bg-cream-100"
                >
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-charcoal-500">
                      WhatsApp
                    </span>
                    <span className="text-sm font-semibold text-charcoal-900">
                      Chat with Awan Interior
                    </span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => openWhatsApp(homeCustomizationMessage())}
                  className="flex w-full items-center gap-4 rounded-2xl border border-charcoal-200/60 p-4 text-left transition-colors hover:bg-cream-100"
                >
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-charcoal-900 text-cream-50">
                    <Home className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-charcoal-500">
                      Home Visit
                    </span>
                    <span className="text-sm font-semibold text-charcoal-900">
                      Book a home customization visit
                    </span>
                  </span>
                </button>
              </div>
            </div>

            {/* Right: inquiry form */}
            <div className="rounded-2xl bg-cream-100 p-6 sm:p-8">
              <p className="section-eyebrow">Send an Inquiry</p>
              <h2 className="font-display text-2xl font-bold text-charcoal-900">
                Tell us what you need
              </h2>
              <p className="mt-2 text-sm text-charcoal-600">
                Your message will open in WhatsApp, ready to send.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal-600">
                    Name
                  </span>
                  <div className="flex items-center rounded-xl border border-charcoal-200 bg-cream-50 px-4 focus-within:border-gold-500">
                    <User className="mr-3 h-4 w-4 text-charcoal-400" />
                    <input
                      required
                      name="name"
                      className="w-full bg-transparent py-3 text-sm outline-none"
                      placeholder="Your name"
                    />
                  </div>
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal-600">
                    Phone Number
                  </span>
                  <input
                    required
                    name="phone"
                    className="w-full rounded-xl border border-charcoal-200 bg-cream-50 px-4 py-3 text-sm outline-none focus:border-gold-500"
                    placeholder="03XX XXXXXXX"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal-600">
                    Product / Requirement
                  </span>
                  <input
                    required
                    name="requirement"
                    className="w-full rounded-xl border border-charcoal-200 bg-cream-50 px-4 py-3 text-sm outline-none focus:border-gold-500"
                    placeholder="e.g. Custom L-shape sofa"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal-600">
                    Message
                  </span>
                  <textarea
                    required
                    name="message"
                    rows={4}
                    className="w-full resize-none rounded-xl border border-charcoal-200 bg-cream-50 px-4 py-3 text-sm outline-none focus:border-gold-500"
                    placeholder="Tell us about your preferred size, color or fabric..."
                  />
                </label>

                <button type="submit" className="btn-whatsapp w-full">
                  <Send className="h-4 w-4" />
                  Send Inquiry on WhatsApp
                </button>

                {sent && (
                  <p className="text-center text-sm font-medium text-[#168a43]">
                    Your inquiry is ready in WhatsApp.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
