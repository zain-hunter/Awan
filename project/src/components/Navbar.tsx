import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Search, MessageCircle, Sofa } from 'lucide-react';
import { openWhatsApp, generalInquiryMessage } from '@/utils/whatsapp';
import { cn } from '@/utils/cn';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Shop', path: '/shop' },
  { name: 'Categories', path: '/categories' },
  { name: 'Custom Furniture', path: '/custom-furniture' },
  { name: 'About Us', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled
          ? 'bg-cream-50/95 shadow-md backdrop-blur-md'
          : 'bg-transparent',
      )}
    >
      <nav className="container-luxury px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between lg:h-20">
          {/* Logo */}
          <Link to="/" className="group flex items-center gap-2.5" aria-label="Awan Interior home">
            <span
              className={cn(
                'flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-300',
                scrolled
                  ? 'border-charcoal-900 bg-charcoal-900 text-cream-50'
                  : 'border-cream-50/70 bg-cream-50/10 text-cream-50 backdrop-blur-sm',
              )}
            >
              <Sofa className="h-5 w-5" />
            </span>
            <span className="flex min-w-0 flex-col leading-none">
              <span
                className={cn(
                  'truncate font-display text-base font-bold tracking-tight transition-colors duration-300 sm:text-lg',
                  scrolled ? 'text-charcoal-900' : 'text-cream-50',
                )}
              >
                Awan Interior
              </span>
              <span
                className={cn(
                  'hidden text-[10px] font-medium uppercase tracking-[0.2em] transition-colors duration-300 sm:block',
                  scrolled ? 'text-gold-600' : 'text-gold-300',
                )}
              >
                Furniture & Interiors
              </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    cn(
                      'relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300',
                      scrolled
                        ? isActive
                          ? 'text-charcoal-900'
                          : 'text-charcoal-600 hover:text-charcoal-900'
                        : isActive
                          ? 'text-cream-50'
                          : 'text-cream-100/80 hover:text-cream-50',
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.name}
                      {isActive && (
                        <span
                          className={cn(
                            'absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full',
                            scrolled ? 'bg-gold-500' : 'bg-gold-300',
                          )}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((s) => !s)}
              aria-label="Search products"
              className={cn(
                'flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-300',
                scrolled
                  ? 'text-charcoal-700 hover:bg-charcoal-100'
                  : 'text-cream-50 hover:bg-cream-50/10',
              )}
            >
              {searchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
            </button>

            <button
              type="button"
              onClick={() => openWhatsApp(generalInquiryMessage())}
              className="hidden items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:bg-[#1ebd5d] hover:shadow-lg sm:inline-flex"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </button>

            <button
              type="button"
              onClick={() => openWhatsApp(generalInquiryMessage())}
              aria-label="Chat on WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-white transition-colors hover:bg-[#1ebd5d] sm:hidden"
            >
              <MessageCircle className="h-5 w-5" />
            </button>

            {/* Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              className={cn(
                'flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-300 lg:hidden',
                scrolled
                  ? 'text-charcoal-800 hover:bg-charcoal-100'
                  : 'text-cream-50 hover:bg-cream-50/10',
              )}
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Search bar dropdown */}
      {searchOpen && (
        <div className="animate-slide-down border-t border-charcoal-200/50 bg-cream-50/95 backdrop-blur-md">
          <div className="container-luxury py-4">
            <form onSubmit={handleSearch} className="flex items-center gap-3">
              <Search className="h-5 w-5 text-charcoal-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for sofas, beds, curtains..."
                autoFocus
                className="flex-1 bg-transparent text-charcoal-900 placeholder-charcoal-400 focus:outline-none"
              />
              <button type="submit" className="btn-gold px-5 py-2 text-xs">
                Search
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden">
          <div
            className="fixed inset-0 top-16 bg-charcoal-950/40 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="animate-slide-down relative max-h-[calc(100svh-4rem)] overflow-y-auto bg-cream-50 shadow-xl">
            <ul className="container-luxury flex flex-col gap-1 px-4 py-4 sm:px-6">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    end={link.path === '/'}
                    className={({ isActive }) =>
                      cn(
                        'block rounded-lg px-4 py-3 text-base font-medium transition-colors',
                        isActive
                          ? 'bg-charcoal-100 text-charcoal-900'
                          : 'text-charcoal-700 hover:bg-charcoal-50',
                      )
                    }
                  >
                    {link.name}
                  </NavLink>
                </li>
              ))}
              <li className="mt-2 px-4">
                <button
                  type="button"
                  onClick={() => openWhatsApp(generalInquiryMessage())}
                  className="btn-whatsapp w-full"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </button>
              </li>
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
