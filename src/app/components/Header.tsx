import { ShoppingBag, Menu, X, Search } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { useCart } from '../context/CartContext';

// Inline SVG Logo — an elegant N flanked by two lotus leaves
function NefertariLogo({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Nefertari logo mark"
    >
      {/* Outer circle */}
      <circle cx="20" cy="20" r="19" stroke="var(--color-gold)" strokeWidth="1.25" />
      {/* Lotus petals */}
      <path d="M20 6 C17 10 14 14 16 18 C18 15 20 12 20 12 C20 12 22 15 24 18 C26 14 23 10 20 6Z"
        fill="var(--color-gold)" opacity="0.8" />
      {/* N letterform */}
      <path d="M13 14 L13 26 M13 14 L27 26 M27 14 L27 26"
        stroke="var(--color-gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  );
}

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { cartCount } = useCart();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu on navigation
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative font-['Inter'] text-xs tracking-[0.14em] uppercase transition-colors duration-200
     hover:text-[var(--color-gold)] pb-0.5
     ${isActive
       ? 'text-[var(--color-gold)] after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:bg-[var(--color-gold)]'
       : 'text-[var(--color-charcoal)]'
     }`;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300
        ${isScrolled
          ? 'bg-[var(--color-ivory)]/96 backdrop-blur-md shadow-[0_2px_20px_rgba(30,26,20,0.08)] border-b border-[var(--color-border)]'
          : 'bg-[var(--color-ivory)]/80 backdrop-blur-sm border-b border-[var(--color-border)]/40'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px]">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group flex-shrink-0" aria-label="Nefertari — Home">
            <NefertariLogo size={38} />
            <span
              className="font-['Playfair_Display'] text-2xl font-semibold tracking-[0.02em]"
              style={{ color: 'var(--color-ink)' }}
            >
              Nefertari
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            <NavLink to="/shop" className={navLinkClass}>Shop</NavLink>
            <NavLink to="/collections" className={navLinkClass}>Collections</NavLink>
            <NavLink to="/new-arrivals" className={navLinkClass}>New Arrivals</NavLink>
            <NavLink to="/story" className={navLinkClass}>Our Story</NavLink>
            <NavLink to="/contact" className={navLinkClass}>Contact</NavLink>
          </nav>

          {/* Action Icons */}
          <div className="flex items-center gap-1">
            {/* Cart */}
            <Link
              to="/cart"
              className="relative p-2.5 rounded-md transition-colors hover:bg-[var(--color-sand)] group"
              aria-label={`Shopping cart${cartCount > 0 ? `, ${cartCount} item${cartCount !== 1 ? 's' : ''}` : ''}`}
            >
              <ShoppingBag
                size={20}
                className="text-[var(--color-charcoal)] group-hover:text-[var(--color-gold)] transition-colors"
              />
              {cartCount > 0 && (
                <span
                  className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold flex items-center justify-center text-white animate-fade-in"
                  style={{ background: 'var(--color-gold)', lineHeight: 1 }}
                >
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </Link>

            {/* Mobile menu toggle */}
            <button
              className="md:hidden p-2.5 rounded-md transition-colors hover:bg-[var(--color-sand)]"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen
                ? <X size={20} className="text-[var(--color-charcoal)]" />
                : <Menu size={20} className="text-[var(--color-charcoal)]" />
              }
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <nav className="py-4 border-t border-[var(--color-border)] space-y-1" aria-label="Mobile navigation">
            {[
              { to: '/shop', label: 'Shop' },
              { to: '/collections', label: 'Collections' },
              { to: '/new-arrivals', label: 'New Arrivals' },
              { to: '/story', label: 'Our Story' },
              { to: '/contact', label: 'Contact' },
            ].map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `block px-3 py-2.5 rounded-md font-['Inter'] text-sm transition-colors
                   ${isActive
                     ? 'text-[var(--color-gold)] bg-[var(--color-sand)]'
                     : 'text-[var(--color-charcoal)] hover:text-[var(--color-gold)] hover:bg-[var(--color-sand)]'
                   }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
