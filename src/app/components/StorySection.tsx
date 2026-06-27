import { ImageWithFallback } from './figma/ImageWithFallback';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';

const stats = [
  { value: '100%', label: 'Handmade' },
  { value: '20+', label: 'Artisans' },
  { value: '5,000+', label: 'Customers' },
];

export function StorySection() {
  return (
    <section className="py-24" style={{ background: 'var(--color-sand)', position: 'relative', overflow: 'hidden' }}>
      {/* Subtle background texture */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]">
        <svg className="w-full h-full">
          <defs>
            <pattern id="story-diamond" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M20 2 L38 20 L20 38 L2 20 Z" stroke="var(--color-ink)" fill="none" strokeWidth="0.8"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#story-diamond)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          {/* Image — left */}
          <div className="order-2 lg:order-1">
            <div className="relative">
              {/* Offset border accent */}
              <div className="absolute -top-4 -left-4 w-full h-full rounded-2xl"
                style={{ border: '1.5px solid var(--color-gold)', opacity: 0.35 }} />
              <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[4/5]">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1609444074870-2860a9a613e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxFZ3lwdGlhbiUyMGNyYWZ0c21hbnNoaXAlMjBoYW5kcyUyMGFydGlzYW58ZW58MXx8fHwxNzczMTQwMzU2fDA&ixlib=rb-4.1.0&q=80&w=900"
                  alt="Egyptian artisan crafting jewelry"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating stat card */}
              <div className="absolute -bottom-6 -right-4 bg-white rounded-xl px-5 py-4 shadow-lg"
                style={{ border: '1px solid var(--color-border)' }}>
                <div className="font-['Playfair_Display'] text-2xl font-bold" style={{ color: 'var(--color-gold)' }}>
                  Since 2019
                </div>
                <div className="font-['Inter'] text-xs mt-0.5" style={{ color: 'var(--color-warm-gray)' }}>
                  Crafting Heritage
                </div>
              </div>
            </div>
          </div>

          {/* Content — right */}
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6"
              style={{ background: 'rgba(196,151,62,0.12)', border: '1px solid rgba(196,151,62,0.25)' }}>
              <span className="font-['Inter'] text-xs tracking-[0.16em] uppercase"
                style={{ color: 'var(--color-gold)' }}>
                Our Story
              </span>
            </div>

            <h2 className="font-['Playfair_Display'] mb-5" style={{ color: 'var(--color-ink)' }}>
              Handmade in the<br />Heart of Egypt
            </h2>

            <div className="brand-divider mb-8" />

            <div className="space-y-5 mb-10" style={{ color: 'var(--color-charcoal)' }}>
              <p className="leading-relaxed">
                Every piece from Nefertari tells a story of ancient Egyptian heritage and modern elegance.
                Our artisans blend centuries-old techniques with contemporary design to create accessories
                that are both timeless and unique.
              </p>
              <p className="leading-relaxed">
                From the vibrant streets of Cairo to the historic workshops along the Nile, each creation
                is meticulously handcrafted using traditional methods passed down through generations —
                using authentic Egyptian gold, turquoise, and semi-precious stones.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mb-10 pb-10"
              style={{ borderBottom: '1px solid var(--color-border)' }}>
              {stats.map(({ value, label }) => (
                <div key={label} className="text-center">
                  <div className="font-['Playfair_Display'] text-2xl font-bold mb-1"
                    style={{ color: 'var(--color-gold)' }}>
                    {value}
                  </div>
                  <div className="font-['Inter'] text-xs uppercase tracking-wider"
                    style={{ color: 'var(--color-warm-gray)' }}>
                    {label}
                  </div>
                </div>
              ))}
            </div>

            <Link to="/story" className="btn-primary inline-flex">
              Read Our Full Story
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
