import { useState, useMemo } from 'react';
import { Eye, ShoppingCart, SlidersHorizontal, Check, X } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useCart, Product } from '../context/CartContext';
import { QuickViewModal } from '../components/QuickViewModal';
import { products } from '../data/products';
import { toast } from 'sonner';

const categories = ['All', 'Necklaces', 'Bracelets', 'Rings', 'Earrings'];

export default function ShopPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const categoryFromUrl = searchParams.get('category');
  const [selectedCategory, setSelectedCategory] = useState<string>(categoryFromUrl || 'All');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [addedToCart, setAddedToCart] = useState<Set<number>>(new Set());

  const filteredAndSortedProducts = useMemo(() => {
    let result = [...products];
    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }
    switch (sortBy) {
      case 'price-low':  result.sort((a, b) => a.price - b.price); break;
      case 'price-high': result.sort((a, b) => b.price - a.price); break;
      case 'name':       result.sort((a, b) => a.name.localeCompare(b.name)); break;
    }
    return result;
  }, [selectedCategory, sortBy]);

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
    setAddedToCart(prev => new Set(prev).add(product.id));
    setTimeout(() => {
      setAddedToCart(prev => { const n = new Set(prev); n.delete(product.id); return n; });
    }, 2000);
  };

  return (
    <div className="min-h-screen" style={{ background: 'var(--color-ivory)' }}>

      {/* Page Hero */}
      <div className="page-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <p className="font-['Inter'] text-xs tracking-[0.18em] uppercase mb-3"
            style={{ color: 'var(--color-gold)' }}>
            Handcrafted Egyptian Accessories
          </p>
          <h1 className="font-['Playfair_Display'] mb-4" style={{ color: 'var(--color-ink)' }}>
            Shop Collection
          </h1>
          <div className="brand-divider" style={{ margin: '0 auto' }} />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Filter / Sort Bar */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">

          {/* Mobile filter toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-md text-sm font-medium transition-colors"
            style={{
              background: 'white',
              border: '1px solid var(--color-border)',
              color: 'var(--color-charcoal)',
            }}
          >
            <SlidersHorizontal size={16} />
            {showFilters ? 'Hide Filters' : 'Show Filters'}
          </button>

          {/* Category pills */}
          <div className={`flex flex-wrap gap-2 ${showFilters ? '' : 'hidden md:flex'}`}>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className="px-4 py-2 rounded-full text-xs font-semibold tracking-wide uppercase transition-all duration-200"
                style={
                  selectedCategory === cat
                    ? { background: 'var(--color-gold)', color: 'white', boxShadow: '0 2px 8px rgba(196,151,62,0.35)' }
                    : { background: 'white', color: 'var(--color-charcoal)', border: '1px solid var(--color-border)' }
                }
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort + count */}
          <div className="flex items-center gap-4">
            <span className="font-['Inter'] text-sm" style={{ color: 'var(--color-warm-gray)' }}>
              {filteredAndSortedProducts.length} items
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2.5 rounded-md text-sm font-medium focus:outline-none"
              style={{
                background: 'white',
                border: '1px solid var(--color-border)',
                color: 'var(--color-charcoal)',
              }}
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name">Name A–Z</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredAndSortedProducts.map((product) => (
            <div
              key={product.id}
              className="product-card group"
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-square" style={{ background: 'var(--color-ivory)' }}>
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 cursor-pointer"
                  onClick={() => navigate(`/product/${product.id}`)}
                />

                {/* Hover overlay */}
                <div
                  className={`absolute inset-0 flex items-end justify-center pb-4 gap-2 transition-opacity duration-300
                    ${hoveredProduct === product.id ? 'opacity-100' : 'opacity-0'}`}
                  style={{ background: 'linear-gradient(to top, rgba(30,26,20,0.55), transparent)' }}
                >
                  <button
                    onClick={() => setQuickViewProduct(product)}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-semibold text-white transition-all hover:bg-white/20"
                    style={{ background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(4px)', border: '1px solid rgba(255,255,255,0.25)' }}
                  >
                    <Eye size={14} /> Quick View
                  </button>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-semibold transition-all
                      ${addedToCart.has(product.id)
                        ? 'text-white'
                        : 'text-white hover:bg-white/20'
                      }`}
                    style={
                      addedToCart.has(product.id)
                        ? { background: 'var(--color-turquoise)', border: '1px solid var(--color-turquoise)' }
                        : { background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(4px)', border: '1px solid rgba(255,255,255,0.25)' }
                    }
                  >
                    {addedToCart.has(product.id)
                      ? <><Check size={14} /> Added</>
                      : <><ShoppingCart size={14} /> Add to Cart</>
                    }
                  </button>
                </div>

                {/* Category badge */}
                <span
                  className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase"
                  style={{ background: 'rgba(250,247,241,0.92)', color: 'var(--color-gold)', border: '1px solid rgba(196,151,62,0.3)' }}
                >
                  {product.category}
                </span>
              </div>

              {/* Info */}
              <div className="p-4 cursor-pointer" onClick={() => navigate(`/product/${product.id}`)}>
                <h3
                  className="font-['Playfair_Display'] font-semibold text-base mb-1 transition-colors group-hover:text-[var(--color-gold)]"
                  style={{ color: 'var(--color-ink)' }}
                >
                  {product.name}
                </h3>
                <p className="font-['Inter'] font-semibold text-sm" style={{ color: 'var(--color-gold)' }}>
                  {product.price.toLocaleString()} EGP
                </p>
              </div>
            </div>
          ))}
        </div>

        {filteredAndSortedProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="font-['Playfair_Display'] text-2xl mb-3" style={{ color: 'var(--color-ink)' }}>
              No items found
            </p>
            <p className="font-['Inter'] text-sm mb-6" style={{ color: 'var(--color-warm-gray)' }}>
              Try a different category
            </p>
            <button onClick={() => setSelectedCategory('All')} className="btn-outline">
              Show All Products
            </button>
          </div>
        )}
      </div>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}
    </div>
  );
}
