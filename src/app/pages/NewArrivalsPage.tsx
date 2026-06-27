import { useState } from 'react';
import { Eye, ShoppingCart } from 'lucide-react';
import { useNavigate } from 'react-router';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useCart, Product } from '../context/CartContext';
import { QuickViewModal } from '../components/QuickViewModal';
import { products } from '../data/products';
import { toast } from 'sonner';

export default function NewArrivalsPage() {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Show the latest 8 products as "new arrivals"
  const newArrivals = products.slice(0, 8);

  const handleQuickView = (product: Product) => {
    setQuickViewProduct(product);
  };

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  const handleProductClick = (productId: number) => {
    navigate(`/product/${productId}`);
  };

  return (
    <div className="min-h-screen bg-[var(--color-ivory)]">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-[#E8D5C4] to-[#D4856A]/30 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-['Playfair_Display'] text-5xl md:text-6xl text-[var(--color-ink)] mb-4">
            New Arrivals
          </h1>
          <div className="w-24 h-1 bg-[var(--color-gold)] mx-auto mb-4"></div>
          <p className="font-['Inter'] text-[var(--color-ink)]/80 text-lg">
            Discover our latest handcrafted Egyptian accessories
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {newArrivals.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              <div 
                className="relative aspect-square overflow-hidden cursor-pointer bg-[var(--color-ivory)]"
                onClick={() => handleProductClick(product.id)}
              >
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* New Badge */}
                <div className="absolute top-4 left-4 px-3 py-1 bg-[var(--color-gold)] text-white text-xs font-['Inter'] tracking-wider rounded-full">
                  NEW
                </div>
                
                {/* Hover Actions */}
                <div className={`absolute inset-0 bg-black/40 flex items-center justify-center gap-3 transition-opacity duration-300 ${
                  hoveredProduct === product.id ? 'opacity-100' : 'opacity-0'
                }`}>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleQuickView(product);
                    }}
                    className="p-3 bg-white rounded-full hover:bg-[var(--color-gold)] hover:text-white transition-all duration-300 shadow-lg transform hover:scale-110"
                  >
                    <Eye size={18} />
                  </button>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAddToCart(product);
                    }}
                    className="p-3 bg-white rounded-full hover:bg-[var(--color-gold)] hover:text-white transition-all duration-300 shadow-lg transform hover:scale-110"
                  >
                    <ShoppingCart size={18} />
                  </button>
                </div>
              </div>

              <div className="p-4">
                <div className="text-xs font-['Inter'] text-[var(--color-warm-gray)] mb-1 tracking-wide">
                  {product.category}
                </div>
                <h3 className="font-['Playfair_Display'] text-lg text-[var(--color-ink)] mb-2 group-hover:text-[var(--color-gold)] transition-colors">
                  {product.name}
                </h3>
                <p className="font-['Inter'] text-[var(--color-gold)]">
                  {product.price} EGP
                </p>
              </div>
            </div>
          ))}
        </div>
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