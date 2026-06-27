import { Minus, Plus, X, ShoppingBag, ArrowRight, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useCart } from '../context/CartContext';
import { toast } from 'sonner';

export default function CartPage() {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, cartTotal, cartCount } = useCart();

  const handleRemove = (id: number, name: string) => {
    removeFromCart(id);
    toast.success(`${name} removed from cart`);
  };

  const handleCheckout = () => {
    toast.success('Checkout coming soon!');
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--color-ivory)' }}>
        <div className="text-center py-20 px-4">
          <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-7"
            style={{ background: 'var(--color-sand)' }}>
            <ShoppingBag size={38} style={{ color: 'var(--color-gold)' }} />
          </div>
          <h1 className="font-['Playfair_Display'] text-4xl mb-3" style={{ color: 'var(--color-ink)' }}>
            Your cart is empty
          </h1>
          <p className="font-['Inter'] mb-8" style={{ color: 'var(--color-warm-gray)' }}>
            Discover our beautiful handcrafted Egyptian accessories
          </p>
          <button onClick={() => navigate('/shop')} className="btn-primary">
            Continue Shopping <ArrowRight size={16} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: 'var(--color-ivory)' }}>

      {/* Page Hero */}
      <div className="page-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="font-['Playfair_Display'] mb-2" style={{ color: 'var(--color-ink)' }}>
            Shopping Cart
          </h1>
          <div className="brand-divider" style={{ margin: '0.75rem auto 0' }} />
          <p className="font-['Inter'] text-sm mt-3" style={{ color: 'var(--color-warm-gray)' }}>
            {cartCount} {cartCount === 1 ? 'item' : 'items'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="bg-white rounded-xl p-5 flex gap-5 items-start"
                style={{ border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>

                {/* Image */}
                <div
                  className="w-28 h-28 flex-shrink-0 rounded-lg overflow-hidden cursor-pointer"
                  style={{ background: 'var(--color-ivory)' }}
                  onClick={() => navigate(`/product/${item.id}`)}
                >
                  <ImageWithFallback
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div>
                      <span className="font-['Inter'] text-[10px] tracking-widest uppercase"
                        style={{ color: 'var(--color-gold)' }}>
                        {item.category}
                      </span>
                      <h3
                        className="font-['Playfair_Display'] font-semibold text-lg cursor-pointer hover:text-[var(--color-gold)] transition-colors"
                        style={{ color: 'var(--color-ink)' }}
                        onClick={() => navigate(`/product/${item.id}`)}
                      >
                        {item.name}
                      </h3>
                    </div>
                    <button
                      onClick={() => handleRemove(item.id, item.name)}
                      className="p-1.5 rounded-md transition-colors flex-shrink-0"
                      style={{ color: 'var(--color-warm-gray-light)' }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#C0392B'; (e.currentTarget as HTMLElement).style.background = '#FEF2F2'; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--color-warm-gray-light)'; (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                      aria-label="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    {/* Qty controls */}
                    <div className="flex items-center rounded-lg overflow-hidden"
                      style={{ border: '1px solid var(--color-border)' }}>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center transition-colors hover:bg-[var(--color-sand)]"
                        style={{ color: 'var(--color-charcoal)' }}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-10 text-center font-['Inter'] text-sm font-medium"
                        style={{ color: 'var(--color-ink)', borderLeft: '1px solid var(--color-border)', borderRight: '1px solid var(--color-border)', lineHeight: '2rem' }}>
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center transition-colors hover:bg-[var(--color-sand)]"
                        style={{ color: 'var(--color-charcoal)' }}
                        aria-label="Increase quantity"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    <p className="font-['Playfair_Display'] font-bold text-lg"
                      style={{ color: 'var(--color-gold)' }}>
                      {(item.price * item.quantity).toLocaleString()} EGP
                    </p>
                  </div>
                </div>
              </div>
            ))}

            <button
              onClick={() => navigate('/shop')}
              className="inline-flex items-center gap-2 font-['Inter'] text-sm transition-colors mt-2"
              style={{ color: 'var(--color-warm-gray)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-gold)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-warm-gray)')}
            >
              ← Continue Shopping
            </button>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 sticky top-24"
              style={{ border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-md)' }}>
              <h2 className="font-['Playfair_Display'] text-xl font-bold mb-5 pb-4"
                style={{ color: 'var(--color-ink)', borderBottom: '1px solid var(--color-border)' }}>
                Order Summary
              </h2>

              <div className="space-y-3 mb-5">
                <div className="flex justify-between">
                  <span className="font-['Inter'] text-sm" style={{ color: 'var(--color-warm-gray)' }}>
                    Subtotal ({cartCount} items)
                  </span>
                  <span className="font-['Inter'] text-sm font-medium" style={{ color: 'var(--color-charcoal)' }}>
                    {cartTotal.toLocaleString()} EGP
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="font-['Inter'] text-sm" style={{ color: 'var(--color-warm-gray)' }}>
                    Shipping
                  </span>
                  <span className="font-['Inter'] text-sm font-medium"
                    style={{ color: cartTotal >= 2000 ? 'var(--color-turquoise)' : 'var(--color-charcoal)' }}>
                    {cartTotal >= 2000 ? 'Free' : '80 EGP'}
                  </span>
                </div>
                {cartTotal < 2000 && (
                  <p className="font-['Inter'] text-xs p-3 rounded-lg"
                    style={{ background: 'rgba(196,151,62,0.08)', color: 'var(--color-gold)', border: '1px solid rgba(196,151,62,0.2)' }}>
                    Add {(2000 - cartTotal).toLocaleString()} EGP more for free shipping!
                  </p>
                )}
              </div>

              <div className="flex justify-between py-4 mb-6"
                style={{ borderTop: '1.5px solid var(--color-border)' }}>
                <span className="font-['Playfair_Display'] font-bold text-lg" style={{ color: 'var(--color-ink)' }}>
                  Total
                </span>
                <span className="font-['Playfair_Display'] font-bold text-xl" style={{ color: 'var(--color-gold)' }}>
                  {(cartTotal + (cartTotal >= 2000 ? 0 : 80)).toLocaleString()} EGP
                </span>
              </div>

              <button onClick={handleCheckout} className="btn-primary w-full justify-center">
                Proceed to Checkout <ArrowRight size={16} />
              </button>

              {/* Trust badges */}
              <div className="grid grid-cols-2 gap-2 mt-5">
                {[
                  '🔒 Secure checkout',
                  '↩ Easy returns',
                  '📦 Tracked shipping',
                  '💎 Authentic pieces',
                ].map(t => (
                  <div key={t} className="text-center px-2 py-2 rounded-lg text-xs font-['Inter']"
                    style={{ background: 'var(--color-ivory)', color: 'var(--color-warm-gray)' }}>
                    {t}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
