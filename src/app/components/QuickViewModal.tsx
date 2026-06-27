import { X, ShoppingCart, ArrowRight } from 'lucide-react';
import { Product } from '../context/CartContext';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router';

interface QuickViewModalProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export function QuickViewModal({ product, onClose, onAddToCart }: QuickViewModalProps) {
  const navigate = useNavigate();

  const handleAddToCart = () => {
    onAddToCart(product);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(30,26,20,0.65)', backdropFilter: 'blur(6px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 12 }}
        transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
        className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden relative"
        style={{ boxShadow: 'var(--shadow-xl)', border: '1px solid var(--color-border)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full flex items-center justify-center
                     transition-all duration-150"
          style={{ background: 'rgba(255,255,255,0.9)' }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'var(--color-sand)'; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.9)'; }}
          aria-label="Close"
        >
          <X size={18} style={{ color: 'var(--color-charcoal)' }} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Image */}
          <div className="aspect-square md:aspect-auto" style={{ background: 'var(--color-ivory)' }}>
            <ImageWithFallback
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div className="p-7 flex flex-col justify-center">
            <span className="font-['Inter'] text-xs tracking-[0.16em] uppercase mb-3"
              style={{ color: 'var(--color-gold)' }}>
              {product.category}
            </span>
            <h3 className="font-['Playfair_Display'] text-2xl font-bold mb-2"
              style={{ color: 'var(--color-ink)' }}>
              {product.name}
            </h3>
            <p className="font-['Playfair_Display'] text-2xl font-semibold mb-5"
              style={{ color: 'var(--color-gold)' }}>
              {product.price.toLocaleString()} EGP
            </p>

            {product.description && (
              <p className="font-['Inter'] text-sm leading-relaxed mb-7"
                style={{ color: 'var(--color-warm-gray)' }}>
                {product.description}
              </p>
            )}

            <div className="flex flex-col gap-3">
              <button onClick={handleAddToCart} className="btn-primary w-full justify-center">
                <ShoppingCart size={16} />
                Add to Cart
              </button>
              <button
                onClick={() => { onClose(); navigate(`/product/${product.id}`); }}
                className="btn-outline w-full justify-center"
              >
                View Full Details
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
