import { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { Minus, Plus, ShoppingCart, Heart, Share2, Check, ArrowLeft } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import { toast } from 'sonner';

const productDetails = [
  { label: 'Material', value: '18K Gold Plated' },
  { label: 'Origin', value: 'Handmade in Egypt' },
  { label: 'Care', value: 'Avoid contact with water and chemicals' },
  { label: 'Packaging', value: 'Gift-ready box included' },
];

const guarantees = [
  'Handcrafted by Egyptian artisans',
  'Authentic materials & traditional techniques',
  'Free shipping on orders over 2,000 EGP',
  '30-day return policy',
];

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = products.find(p => p.id === Number(id));
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--color-ivory)' }}>
        <div className="text-center">
          <h1 className="font-['Playfair_Display'] text-3xl mb-4" style={{ color: 'var(--color-ink)' }}>
            Product Not Found
          </h1>
          <button onClick={() => navigate('/shop')} className="btn-primary">
            Back to Shop
          </button>
        </div>
      </div>
    );
  }

  const images = [product.image, product.image, product.image];
  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) addToCart(product);
    toast.success(`${quantity > 1 ? `${quantity}× ` : ''}${product.name} added to cart!`);
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  return (
    <div className="min-h-screen" style={{ background: 'var(--color-ivory)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 mb-8 font-['Inter'] text-sm" style={{ color: 'var(--color-warm-gray)' }}>
          <button onClick={() => navigate('/')} className="hover:text-[var(--color-gold)] transition-colors">Home</button>
          <span>/</span>
          <button onClick={() => navigate('/shop')} className="hover:text-[var(--color-gold)] transition-colors">Shop</button>
          <span>/</span>
          <span style={{ color: 'var(--color-charcoal)' }}>{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 mb-24">

          {/* Image Gallery */}
          <div>
            <div className="rounded-2xl overflow-hidden aspect-square mb-4 shadow-lg"
              style={{ background: 'white', border: '1px solid var(--color-border)' }}>
              <ImageWithFallback
                src={images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className="rounded-xl overflow-hidden aspect-square transition-all duration-200"
                  style={{
                    background: 'white',
                    border: selectedImage === i
                      ? '2px solid var(--color-gold)'
                      : '1px solid var(--color-border)',
                    boxShadow: selectedImage === i ? '0 0 0 3px rgba(196,151,62,0.2)' : 'none',
                  }}
                >
                  <ImageWithFallback src={img} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            {/* Category badge */}
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase mb-4"
              style={{ background: 'rgba(196,151,62,0.1)', color: 'var(--color-gold)', border: '1px solid rgba(196,151,62,0.25)' }}>
              {product.category}
            </span>

            <h1 className="font-['Playfair_Display'] mb-4 leading-tight" style={{ color: 'var(--color-ink)' }}>
              {product.name}
            </h1>

            <p className="font-['Playfair_Display'] font-bold text-3xl mb-6" style={{ color: 'var(--color-gold)' }}>
              {product.price.toLocaleString()} EGP
            </p>

            {/* Description */}
            <p className="font-['Inter'] leading-relaxed mb-6 pb-6" style={{ color: 'var(--color-charcoal)', borderBottom: '1px solid var(--color-border)' }}>
              {product.description}
            </p>

            {/* Guarantees */}
            <ul className="space-y-2.5 mb-7">
              {guarantees.map(g => (
                <li key={g} className="flex items-center gap-2.5 font-['Inter'] text-sm"
                  style={{ color: 'var(--color-charcoal)' }}>
                  <span className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-white text-[10px]"
                    style={{ background: 'var(--color-gold)' }}>✓</span>
                  {g}
                </li>
              ))}
            </ul>

            {/* Quantity */}
            <div className="mb-6">
              <label className="block font-['Inter'] text-sm font-medium mb-2"
                style={{ color: 'var(--color-charcoal)' }}>
                Quantity
              </label>
              <div className="inline-flex items-center rounded-lg overflow-hidden"
                style={{ border: '1px solid var(--color-border)' }}>
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center transition-colors hover:bg-[var(--color-sand)]"
                  style={{ color: 'var(--color-charcoal)' }}>
                  <Minus size={16} />
                </button>
                <span className="w-12 text-center font-['Inter'] font-medium"
                  style={{ color: 'var(--color-ink)', borderLeft: '1px solid var(--color-border)', borderRight: '1px solid var(--color-border)' }}>
                  {quantity}
                </span>
                <button onClick={() => setQuantity(q => q + 1)}
                  className="w-10 h-10 flex items-center justify-center transition-colors hover:bg-[var(--color-sand)]"
                  style={{ color: 'var(--color-charcoal)' }}>
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex gap-3 mb-8">
              <button
                onClick={handleAddToCart}
                className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-sm font-['Inter'] text-sm font-semibold tracking-wide uppercase transition-all duration-300
                  ${added ? '' : 'btn-primary'}`}
                style={added ? {
                  background: 'var(--color-turquoise)',
                  color: 'white',
                  boxShadow: '0 2px 8px rgba(30,123,122,0.35)',
                } : {}}
              >
                {added ? <><Check size={18}/> Added!</> : <><ShoppingCart size={18}/> Add to Cart</>}
              </button>
              <button className="w-12 h-12 flex items-center justify-center rounded-sm transition-colors"
                style={{ border: '1.5px solid var(--color-border)', color: 'var(--color-warm-gray)' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-gold)'; (e.currentTarget as HTMLElement).style.color = 'var(--color-gold)'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-border)'; (e.currentTarget as HTMLElement).style.color = 'var(--color-warm-gray)'; }}
                aria-label="Add to wishlist">
                <Heart size={18} />
              </button>
              <button className="w-12 h-12 flex items-center justify-center rounded-sm transition-colors"
                style={{ border: '1.5px solid var(--color-border)', color: 'var(--color-warm-gray)' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-gold)'; (e.currentTarget as HTMLElement).style.color = 'var(--color-gold)'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-border)'; (e.currentTarget as HTMLElement).style.color = 'var(--color-warm-gray)'; }}
                aria-label="Share">
                <Share2 size={18} />
              </button>
            </div>

            {/* Product Details */}
            <div className="rounded-xl p-5" style={{ background: 'var(--color-sand)', border: '1px solid var(--color-border)' }}>
              <h3 className="font-['Playfair_Display'] text-lg font-semibold mb-4" style={{ color: 'var(--color-ink)' }}>
                Product Details
              </h3>
              <dl className="space-y-2.5">
                {productDetails.map(({ label, value }) => (
                  <div key={label} className="flex gap-3 text-sm">
                    <dt className="font-medium w-24 flex-shrink-0 font-['Inter']" style={{ color: 'var(--color-charcoal)' }}>{label}</dt>
                    <dd className="font-['Inter']" style={{ color: 'var(--color-warm-gray)' }}>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <div className="section-header">
              <h2 className="font-['Playfair_Display']" style={{ color: 'var(--color-ink)' }}>
                You May Also Like
              </h2>
              <div className="brand-divider mt-4" />
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedProducts.map(rp => (
                <div key={rp.id} className="product-card group cursor-pointer"
                  onClick={() => { navigate(`/product/${rp.id}`); window.scrollTo(0, 0); }}>
                  <div className="aspect-square overflow-hidden" style={{ background: 'var(--color-ivory)' }}>
                    <ImageWithFallback
                      src={rp.image}
                      alt={rp.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-['Playfair_Display'] font-semibold text-base mb-1 group-hover:text-[var(--color-gold)] transition-colors"
                      style={{ color: 'var(--color-ink)' }}>
                      {rp.name}
                    </h3>
                    <p className="font-['Inter'] text-sm font-semibold" style={{ color: 'var(--color-gold)' }}>
                      {rp.price.toLocaleString()} EGP
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
