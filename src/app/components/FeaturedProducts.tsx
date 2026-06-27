import { Eye, ShoppingCart } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { useCart } from '../context/CartContext';
import { products as allProducts } from '../data/products';
import { toast } from 'sonner';

// Use the shared products data — no more duplicate hardcoded list
const featuredProducts = allProducts.slice(0, 6);

export function FeaturedProducts() {
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);
  const [addedIds, setAddedIds] = useState<Set<number>>(new Set());
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent, product: typeof allProducts[0]) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
    setAddedIds(prev => new Set(prev).add(product.id));
    setTimeout(() => {
      setAddedIds(prev => { const next = new Set(prev); next.delete(product.id); return next; });
    }, 2000);
  };

  return (
    <section className="py-24" style={{ background: 'white' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="section-header">
          <p className="font-['Inter'] text-xs tracking-[0.18em] uppercase mb-3" style={{ color: 'var(--color-gold)' }}>
            Handcrafted with love
          </p>
          <h2 className="font-['Playfair_Display']" style={{ color: 'var(--color-ink)' }}>
            Featured Collection
          </h2>
          <div className="brand-divider mt-4 mb-5" />
          <p className="font-['Inter'] max-w-xl mx-auto" style={{ color: 'var(--color-warm-gray)', fontSize: '1.0625rem' }}>
            Each piece is carefully handcrafted by skilled Egyptian artisans,
            blending ancient techniques with contemporary design.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              className="product-card group"
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              <Link to={`/product/${product.id}`} className="block">
                {/* Image */}
                <div className="relative overflow-hidden aspect-square bg-[var(--color-ivory)]">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Hover overlay */}
                  <div
                    className={`absolute inset-0 bg-black/40 flex items-center justify-center gap-3
                                transition-opacity duration-300
                                ${hoveredProduct === product.id ? 'opacity-100' : 'opacity-0'}`}
                  >
                    {/* Quick view */}
                    <button
                      onClick={(e) => { e.preventDefault(); navigate(`/product/${product.id}`); }}
                      className="p-3 bg-white rounded-full shadow-lg transition-all duration-200
                                 hover:bg-[var(--color-gold)] hover:text-white hover:scale-110"
                      aria-label="Quick view"
                    >
                      <Eye size={18} />
                    </button>
                    {/* Add to cart */}
                    <button
                      onClick={(e) => handleAddToCart(e, product)}
                      className={`p-3 rounded-full shadow-lg transition-all duration-200 hover:scale-110
                        ${addedIds.has(product.id)
                          ? 'bg-[var(--color-turquoise)] text-white'
                          : 'bg-white hover:bg-[var(--color-gold)] hover:text-white'
                        }`}
                      aria-label="Add to cart"
                    >
                      <ShoppingCart size={18} />
                    </button>
                  </div>

                  {/* Category badge */}
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase text-white/90"
                      style={{ background: 'rgba(30,26,20,0.45)', backdropFilter: 'blur(4px)' }}>
                      {product.category}
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-4">
                  <h3 className="font-['Playfair_Display'] text-lg font-semibold mb-1 transition-colors group-hover:text-[var(--color-gold)]"
                    style={{ color: 'var(--color-ink)' }}>
                    {product.name}
                  </h3>
                  <p className="font-['Inter'] font-semibold text-sm" style={{ color: 'var(--color-gold)' }}>
                    {product.price.toLocaleString()} EGP
                  </p>
                </div>
              </Link>
            </div>
          ))}
        </div>

        <div className="text-center mt-14">
          <button onClick={() => navigate('/shop')} className="btn-outline">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
}
