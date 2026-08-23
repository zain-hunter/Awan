import { Link } from 'react-router-dom';
import { Sofa, Phone, MessageCircle, Facebook, Instagram, Music2 } from 'lucide-react';
import { WHATSAPP_DISPLAY_NUMBER, openWhatsApp, generalInquiryMessage } from '@/utils/whatsapp';
import { categories } from '@/data/categories';

export default function Footer() {
  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Categories', path: '/categories' },
    { name: 'Custom Furniture', path: '/custom-furniture' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <footer className="bg-charcoal-950 text-cream-100">
      <div className="container-luxury py-16">
        <div className="grid gap-12 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-400/40 bg-gold-400/10 text-gold-300">
                <Sofa className="h-5 w-5" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-lg font-bold text-cream-50">Awan Interior</span>
                <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold-400">
                  Furniture & Interiors
                </span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-cream-200/70">
              Furniture & Interior Solutions. Premium sofas, beds, curtains and custom furniture
              designed to transform your home.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream-100/15 text-cream-200/70 transition-all duration-300 hover:border-gold-400 hover:text-gold-300"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream-100/15 text-cream-200/70 transition-all duration-300 hover:border-gold-400 hover:text-gold-300"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="TikTok"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream-100/15 text-cream-200/70 transition-all duration-300 hover:border-gold-400 hover:text-gold-300"
              >
                <Music2 className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-cream-50">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-cream-200/70 transition-colors hover:text-gold-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-cream-50">
              Categories
            </h3>
            <ul className="mt-5 space-y-3">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/category/${cat.slug}`}
                    className="text-sm text-cream-200/70 transition-colors hover:text-gold-300"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-cream-50">
              Contact
            </h3>
            <ul className="mt-5 space-y-4">
              <li className="text-sm text-cream-200/70">
                <span className="block text-cream-100">Malik Arslan Fayyaz</span>
                <span>Awan Interior</span>
              </li>
              <li>
                <a
                  href="tel:+923188188034"
                  className="flex items-center gap-2 text-sm text-cream-200/70 transition-colors hover:text-gold-300"
                >
                  <Phone className="h-4 w-4" />
                  {WHATSAPP_DISPLAY_NUMBER}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openWhatsApp(generalInquiryMessage())}
                  className="flex items-center gap-2 text-sm text-cream-200/70 transition-colors hover:text-gold-300"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Us
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-cream-100/10">
        <div className="container-luxury py-6">
          <p className="text-center text-xs text-cream-200/50">
            © 2026 Awan Interior. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
