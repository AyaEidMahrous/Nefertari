import { useNavigate } from 'react-router';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const collections = [
  {
    id: 1,
    name: 'Lotus Collection',
    description: 'Elegant pieces inspired by the sacred lotus flower, symbolizing purity and rebirth in Egyptian culture.',
    image: 'https://images.unsplash.com/photo-1758995115518-26f90aa61b97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kY3JhZnRlZCUyMHBlbmRhbnQlMjBuZWNrbGFjZSUyMGdvbGR8ZW58MXx8fHwxNzczMTQwMzYwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    itemCount: 8,
  },
  {
    id: 2,
    name: 'Pharaoh Legacy',
    description: 'Bold and regal designs inspired by ancient Egyptian royalty and timeless power.',
    image: 'https://images.unsplash.com/photo-1767096612165-b5a33caa48a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwRWd5cHRpYW4lMjBqZXdlbHJ5JTIwZ29sZCUyMGFjY2Vzc29yaWVzfGVufDF8fHx8MTc3MzE0MDM1M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    itemCount: 12,
  },
  {
    id: 3,
    name: 'Turquoise Dreams',
    description: 'Featuring authentic Egyptian turquoise stones representing protection and good fortune.',
    image: 'https://images.unsplash.com/photo-1736180857448-f166c7e00987?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwcmluZyUyMHR1cnF1b2lzZSUyMHN0b25lfGVufDF8fHx8MTc3MzE0MDM1NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    itemCount: 10,
  },
  {
    id: 4,
    name: 'Desert Sun',
    description: 'Warm gold pieces celebrating the radiant sun god Ra and the golden desert landscape.',
    image: 'https://images.unsplash.com/photo-1625503339883-6ddd78909177?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBuZWNrbGFjZSUyMGRpc3BsYXklMjBiZWlnZXxlbnwxfHx8fDE3NzMxNDAzNTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    itemCount: 15,
  },
  {
    id: 5,
    name: 'Nile River',
    description: 'Flowing designs inspired by the life-giving Nile, featuring turquoise and gold elements.',
    image: 'https://images.unsplash.com/photo-1767921777873-81818b812a4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwYnJhY2VsZXQlMjBsdXh1cnklMjBqZXdlbHJ5fGVufDF8fHx8MTc3MzA2Mzg0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    itemCount: 9,
  },
  {
    id: 6,
    name: 'Sacred Symbols',
    description: 'Meaningful pieces featuring the Ankh, Eye of Horus, and scarab beetle designs.',
    image: 'https://images.unsplash.com/photo-1623248509281-df1746f49fdb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMG5lY2tsYWNlJTIwYmVpZ2UlMjBtaW5pbWFsfGVufDF8fHx8MTc3MzE0MDM1NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    itemCount: 11,
  },
];

export default function CollectionsPage() {
  const navigate = useNavigate();

  const handleCollectionClick = () => {
    navigate('/shop');
  };

  return (
    <div className="min-h-screen bg-[var(--color-ivory)]">
      {/* Hero Banner */}
      <div className="page-hero py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-['Playfair_Display'] text-5xl md:text-6xl text-[var(--color-ink)] mb-4">
            Our Collections
          </h1>
          <div className="w-24 h-1 bg-[var(--color-gold)] mx-auto mb-6"></div>
          <p className="font-['Inter'] text-[var(--color-ink)]/80 text-lg max-w-2xl mx-auto">
            Explore our curated collections, each telling a unique story of Egyptian heritage and artisanal craftsmanship.
          </p>
        </div>
      </div>

      {/* Collections Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((collection) => (
            <div
              key={collection.id}
              onClick={handleCollectionClick}
              className="group cursor-pointer bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[var(--color-ivory)]">
                <ImageWithFallback
                  src={collection.image}
                  alt={collection.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Item Count Badge */}
                <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full">
                  <span className="font-['Inter'] text-sm text-[var(--color-ink)]">
                    {collection.itemCount} Items
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-['Playfair_Display'] text-2xl text-[var(--color-ink)] mb-3 group-hover:text-[var(--color-gold)] transition-colors">
                  {collection.name}
                </h3>
                <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed mb-4">
                  {collection.description}
                </p>
                <button className="font-['Inter'] text-sm text-[var(--color-gold)] tracking-wider hover:underline">
                  EXPLORE COLLECTION →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="page-hero py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl text-[var(--color-ink)] mb-4">
            Can't Find What You're Looking For?
          </h2>
          <p className="font-['Inter'] text-[var(--color-ink)]/80 mb-8">
            Browse our complete catalog or contact us for custom pieces.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/shop')}
              className="px-8 py-4 bg-[var(--color-gold)] text-white font-['Inter'] tracking-wider hover:bg-[var(--color-gold-dark)] transition-colors rounded-sm shadow-md"
            >
              SHOP ALL PRODUCTS
            </button>
            <button
              onClick={() => navigate('/contact')}
              className="px-8 py-4 border-2 border-[var(--color-gold)] text-[var(--color-gold)] font-['Inter'] tracking-wider hover:bg-[var(--color-gold)] hover:text-white transition-all duration-300 rounded-sm"
            >
              CONTACT US
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}