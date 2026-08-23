import { useEffect } from 'react';
import { MessageCircle, ArrowRight, Home } from 'lucide-react';
import PageHero from '@/components/PageHero';
import WhyChooseUs from '@/components/WhyChooseUs';
import Gallery from '@/components/Gallery';
import { openWhatsApp, generalInquiryMessage, homeCustomizationMessage } from '@/utils/whatsapp';

export default function About() {
  useEffect(() => {
    document.title = 'About Awan Interior | Furniture & Interior Solutions';
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="Furniture With Feeling"
        description="Awan Interior is a furniture and interior solutions business dedicated to creating comfortable, stylish and customized spaces."
        image="https://images.pexels.com/photos/7546323/pexels-photo-7546323.jpeg?auto=compress&cs=tinysrgb&w=1920"
      />

      <section className="py-14 sm:py-20 lg:py-24">
        <div className="container-luxury">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="section-eyebrow">About Awan Interior</p>
              <h2 className="heading-2xl">
                A considered approach to the spaces we live in.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-charcoal-600">
                From sofas and beds to curtains and custom furniture, we help customers bring their
                preferred designs to life. Our work begins with listening — understanding how you use
                your home, what feels right to you and what will last.
              </p>
              <p className="mt-4 text-base leading-relaxed text-charcoal-600">
                We believe good furniture is more than something you buy. It is the comfortable corner
                you return to, the table around which people gather, and the details that make a space
                feel like yours.
              </p>

              <div className="mt-7 border-l-2 border-gold-400 pl-5">
                <p className="font-display text-xl font-semibold text-charcoal-900">
                  Malik Arslan Fayyaz
                </p>
                <p className="mt-1 text-sm text-charcoal-500">Owner, Awan Interior</p>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => openWhatsApp(generalInquiryMessage())}
                  className="btn-whatsapp w-full sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" />
                  Talk to Us
                </button>
                <button
                  type="button"
                  onClick={() => openWhatsApp(homeCustomizationMessage())}
                  className="btn-outline w-full sm:w-auto"
                >
                  <Home className="h-4 w-4" />
                  Book a Home Visit
                </button>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl">
              <img
                src="https://images.pexels.com/photos/8135492/pexels-photo-8135492.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Warm, elegant living room designed for comfort"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <WhyChooseUs />

      <Gallery />

      <section className="py-14 sm:py-20">
        <div className="container-luxury">
          <div className="mx-auto max-w-3xl rounded-2xl bg-cream-100 p-7 text-center sm:p-12">
            <p className="section-eyebrow">Come Say Hello</p>
            <h2 className="heading-2xl">
              Let's make your space feel more like home.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-charcoal-600">
              Have a question, a room to furnish or an idea you want to explore? We would love to
              hear from you.
            </p>
            <button
              type="button"
              onClick={() => openWhatsApp(generalInquiryMessage())}
              className="btn-primary mt-7"
            >
              Start a Conversation
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
