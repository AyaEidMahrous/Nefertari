import { ImageWithFallback } from './figma/ImageWithFallback';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';

const categories = [
  {
    name: 'Necklaces',
    count: '12 pieces',
    image: 'https://images.unsplash.com/photo-1623248509281-df1746f49fdb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMG5lY2tsYWNlJTIwYmVpZ2UlMjBtaW5pbWFsfGVufDF8fHx8MTc3MzE0MDM1NHww&ixlib=rb-4.1.0&q=80&w=800',
  },
  {
    name: 'Bracelets',
    count: '9 pieces',
    image: 'https://images.unsplash.com/photo-1767921777873-81818b812a4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwYnJhY2VsZXQlMjBsdXh1cnklMjBqZXdlbHJ5fGVufDF8fHx8MTc3MzA2Mzg0Mnww&ixlib=rb-4.1.0&q=80&w=800',
  },
  {
    name: 'Rings',
    count: '8 pieces',
    image: 'https://images.unsplash.com/photo-1736180857448-f166c7e00987?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwcmluZyUyMHR1cnF1b2lzZSUyMHN0b25lfGVufDF8fHx8MTc3MzE0MDM1NXww&ixlib=rb-4.1.0&q=80&w=800',
  },
  {
    name: 'Earrings',
    count: '10 pieces',
    image: 'https://images.unsplash.com/photo-1759726995343-f0347a8b424d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkZW4lMjBlYXJyaW5ncyUyMG1pbmltYWwlMjBqZXdlbHJ5fGVufDF8fHx8MTc3MzE0MDM1NXww&ixlib=rb-4.1.0&q=80&w=800',
  },
];

export function CategorySection() {
  return (
    <section className="py-24" style={{ background: 'var(--color-ivory)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-header">
          <p className="font-['Inter'] text-xs tracking-[0.18em] uppercase mb-3" style={{ color: 'var(--color-gold)' }}>
            Curated for you
          </p>
          <h2 className="font-['Playfair_Display']" style={{ color: 'var(--color-ink)' }}>
            Shop by Category
          </h2>
          <div className="brand-divider mt-4 mb-0" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category, idx) => (
            <Link
              to={`/shop?category=${category.name}`}
              key={category.name}
              className="group block"
              style={{ animationDelay: `${idx * 80}ms` }}
            >
              {/* Image container */}
              <div className="relative overflow-hidden rounded-xl aspect-[3/4] mb-4 shadow-sm"
                style={{ border: '1px solid var(--color-border)' }}>
                <ImageWithFallback
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                  style={{ '--tw-scale-x': '1.08', '--tw-scale-y': '1.08' } as React.CSSProperties}
                />
                {/* Dark gradient for text legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent
                                opacity-70 group-hover:opacity-85 transition-opacity duration-300" />

                {/* Category label inside image */}
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="font-['Playfair_Display'] text-xl font-semibold text-white mb-0.5">
                    {category.name}
                  </h3>
                  <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="font-['Inter'] text-white/75 text-xs">{category.count}</span>
                    <ArrowRight size={12} className="text-[var(--color-gold-light)]" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
