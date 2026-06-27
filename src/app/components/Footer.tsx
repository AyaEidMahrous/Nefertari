import { Facebook, Instagram, Mail, MapPin, Phone, Twitter } from 'lucide-react';
import { Link } from 'react-router';

function NefertariLogoMark() {
  return (
    <svg width="32" height="32" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="20" cy="20" r="19" stroke="#C4973E" strokeWidth="1.25" />
      <path d="M20 6 C17 10 14 14 16 18 C18 15 20 12 20 12 C20 12 22 15 24 18 C26 14 23 10 20 6Z"
        fill="#C4973E" opacity="0.8" />
      <path d="M13 14 L13 26 M13 14 L27 26 M27 14 L27 26"
        stroke="#C4973E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  );
}

const shopLinks = [
  { to: '/new-arrivals', label: 'New Arrivals' },
  { to: '/shop?category=Necklaces', label: 'Necklaces' },
  { to: '/shop?category=Bracelets', label: 'Bracelets' },
  { to: '/shop?category=Rings', label: 'Rings' },
  { to: '/shop?category=Earrings', label: 'Earrings' },
  { to: '/collections', label: 'Collections' },
];

const supportLinks = [
  { to: '/story', label: 'Our Story' },
  { to: '/contact', label: 'Contact Us' },
  { to: '/shipping-returns', label: 'Shipping & Returns' },
  { to: '/care-guide', label: 'Care Guide' },
  { to: '/size-guide', label: 'Size Guide' },
  { to: '/faq', label: 'FAQ' },
];

export function Footer() {
  return (
    <footer style={{ background: 'var(--color-ink)', color: 'white' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">

          {/* Brand column */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-5">
              <NefertariLogoMark />
              <span className="font-['Playfair_Display'] text-2xl font-semibold tracking-wide"
                style={{ color: 'var(--color-gold)' }}>
                Nefertari
              </span>
            </Link>
            <p className="font-['Inter'] text-sm leading-relaxed mb-6" style={{ color: 'rgba(255,255,255,0.60)' }}>
              Handcrafted Egyptian accessories blending ancient heritage with modern elegance.
              Made with love in Cairo.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Instagram, label: 'Instagram' },
                { icon: Facebook, label: 'Facebook' },
                { icon: Twitter, label: 'Twitter' },
                { icon: Mail, label: 'Email' },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200"
                  style={{ background: 'rgba(255,255,255,0.08)' }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'var(--color-gold)';
                    (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.08)';
                    (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                  }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Shop column */}
          <div>
            <h4 className="font-['Playfair_Display'] text-lg mb-5">Shop</h4>
            <ul className="space-y-3">
              {shopLinks.map(({ to, label }) => (
                <li key={label}>
                  <Link to={to}
                    className="font-['Inter'] text-sm transition-colors duration-150"
                    style={{ color: 'rgba(255,255,255,0.58)' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-gold-light)')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.58)')}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support column */}
          <div>
            <h4 className="font-['Playfair_Display'] text-lg mb-5">Support</h4>
            <ul className="space-y-3">
              {supportLinks.map(({ to, label }) => (
                <li key={label}>
                  <Link to={to}
                    className="font-['Inter'] text-sm transition-colors duration-150"
                    style={{ color: 'rgba(255,255,255,0.58)' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-gold-light)')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.58)')}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div>
            <h4 className="font-['Playfair_Display'] text-lg mb-5">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="flex-shrink-0 mt-0.5" style={{ color: 'var(--color-gold)' }} />
                <span className="font-['Inter'] text-sm" style={{ color: 'rgba(255,255,255,0.58)' }}>
                  Khan El-Khalili, Cairo<br />Egypt
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="flex-shrink-0" style={{ color: 'var(--color-gold)' }} />
                <span className="font-['Inter'] text-sm" style={{ color: 'rgba(255,255,255,0.58)' }}>
                  +20 123 456 7890
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="flex-shrink-0" style={{ color: 'var(--color-gold)' }} />
                <span className="font-['Inter'] text-sm" style={{ color: 'rgba(255,255,255,0.58)' }}>
                  hello@nefertari.eg
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
          style={{ borderTop: '1px solid rgba(255,255,255,0.10)' }}>
          <p className="font-['Inter'] text-xs" style={{ color: 'rgba(255,255,255,0.40)' }}>
            © 2026 Nefertari. All rights reserved. Handcrafted with love in Egypt.
          </p>
          <div className="flex gap-6">
            {[
              { to: '/privacy-policy', label: 'Privacy Policy' },
              { to: '/terms-of-service', label: 'Terms of Service' },
            ].map(({ to, label }) => (
              <Link key={label} to={to}
                className="font-['Inter'] text-xs transition-colors"
                style={{ color: 'rgba(255,255,255,0.40)' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-gold)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.40)')}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Gold gradient bar at very bottom */}
      <div className="h-[3px]"
        style={{ background: 'linear-gradient(to right, var(--color-gold-dark), var(--color-gold-light), var(--color-gold-dark))' }} />
    </footer>
  );
}
