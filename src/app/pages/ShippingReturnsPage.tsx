import { Truck, Package, RefreshCw, Clock, Shield, Globe } from 'lucide-react';

export default function ShippingReturnsPage() {
  return (
    <div className="min-h-screen bg-[var(--color-ivory)]">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-[#E8D5C4] to-[#D4856A]/30 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-['Playfair_Display'] text-5xl md:text-6xl text-[var(--color-ink)] mb-4">
            Shipping & Returns
          </h1>
          <div className="w-24 h-1 bg-[var(--color-gold)] mx-auto mb-6"></div>
          <p className="font-['Inter'] text-[var(--color-ink)]/80 text-lg max-w-2xl mx-auto">
            Everything you need to know about our shipping and return policies
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Shipping Section */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-[var(--color-gold)]/10 rounded-full flex items-center justify-center">
              <Truck className="text-[var(--color-gold)]" size={24} />
            </div>
            <h2 className="font-['Playfair_Display'] text-3xl text-[var(--color-ink)]">
              Shipping Information
            </h2>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[var(--color-gold)]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Globe size={20} className="text-[var(--color-gold)]" />
                </div>
                <div>
                  <h3 className="font-['Playfair_Display'] text-xl text-[var(--color-ink)] mb-2">
                    Domestic Shipping (Egypt)
                  </h3>
                  <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed mb-2">
                    Free shipping on all orders over 1,500 EGP. Orders under 1,500 EGP incur a flat rate of 75 EGP.
                  </p>
                  <p className="font-['Inter'] text-sm text-[var(--color-warm-gray)]">
                    • Delivery time: 2-5 business days<br />
                    • Express shipping available for an additional 150 EGP (1-2 business days)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[var(--color-gold)]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Globe size={20} className="text-[var(--color-gold)]" />
                </div>
                <div>
                  <h3 className="font-['Playfair_Display'] text-xl text-[var(--color-ink)] mb-2">
                    International Shipping
                  </h3>
                  <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed mb-2">
                    We ship worldwide! International shipping rates vary by destination and weight.
                  </p>
                  <p className="font-['Inter'] text-sm text-[var(--color-warm-gray)]">
                    • Middle East & North Africa: 7-10 business days<br />
                    • Europe & USA: 10-15 business days<br />
                    • Rest of World: 15-21 business days
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[var(--color-gold)]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock size={20} className="text-[var(--color-gold)]" />
                </div>
                <div>
                  <h3 className="font-['Playfair_Display'] text-xl text-[var(--color-ink)] mb-2">
                    Processing Time
                  </h3>
                  <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed">
                    All orders are processed within 1-2 business days. Orders placed on weekends or holidays will be processed the next business day. You will receive a tracking number via email once your order ships.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[var(--color-gold)]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Package size={20} className="text-[var(--color-gold)]" />
                </div>
                <div>
                  <h3 className="font-['Playfair_Display'] text-xl text-[var(--color-ink)] mb-2">
                    Packaging
                  </h3>
                  <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed">
                    All jewelry is carefully packaged in our signature boxes with protective padding to ensure safe arrival. Each piece includes a certificate of authenticity and care instructions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Returns Section */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-[var(--color-gold)]/10 rounded-full flex items-center justify-center">
              <RefreshCw className="text-[var(--color-gold)]" size={24} />
            </div>
            <h2 className="font-['Playfair_Display'] text-3xl text-[var(--color-ink)]">
              Returns & Exchanges
            </h2>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-8">
            <div className="space-y-6">
              <div>
                <h3 className="font-['Playfair_Display'] text-xl text-[var(--color-ink)] mb-3">
                  30-Day Return Policy
                </h3>
                <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed mb-4">
                  We want you to love your Nefertari pieces. If you're not completely satisfied, you may return unused items in their original condition within 30 days of delivery for a full refund or exchange.
                </p>
              </div>

              <div className="border-t border-[#E8D5C4] pt-6">
                <h4 className="font-['Playfair_Display'] text-lg text-[var(--color-ink)] mb-3">
                  Return Conditions
                </h4>
                <ul className="font-['Inter'] text-[var(--color-warm-gray)] space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--color-gold)] mt-1">•</span>
                    <span>Items must be unworn and in original condition</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--color-gold)] mt-1">•</span>
                    <span>Original packaging and tags must be intact</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--color-gold)] mt-1">•</span>
                    <span>Certificate of authenticity must be included</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--color-gold)] mt-1">•</span>
                    <span>Custom or personalized items are non-refundable</span>
                  </li>
                </ul>
              </div>

              <div className="border-t border-[#E8D5C4] pt-6">
                <h4 className="font-['Playfair_Display'] text-lg text-[var(--color-ink)] mb-3">
                  How to Return
                </h4>
                <ol className="font-['Inter'] text-[var(--color-warm-gray)] space-y-3">
                  <li className="flex gap-3">
                    <span className="font-bold text-[var(--color-gold)]">1.</span>
                    <span>Contact our customer service at hello@nefertari.eg to initiate a return</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-[var(--color-gold)]">2.</span>
                    <span>You will receive a return authorization number and instructions</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-[var(--color-gold)]">3.</span>
                    <span>Securely package the item(s) with all original materials</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-[var(--color-gold)]">4.</span>
                    <span>Ship the package to the address provided (return shipping costs are the responsibility of the customer unless the item is defective)</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-[var(--color-gold)]">5.</span>
                    <span>Refunds are processed within 5-7 business days of receiving your return</span>
                  </li>
                </ol>
              </div>

              <div className="border-t border-[#E8D5C4] pt-6">
                <h4 className="font-['Playfair_Display'] text-lg text-[var(--color-ink)] mb-3">
                  Exchanges
                </h4>
                <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed">
                  If you'd like to exchange an item for a different size or style, please contact us. We'll be happy to assist you with an exchange, subject to availability.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Additional Info */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-[var(--color-gold)]/10 rounded-full flex items-center justify-center">
              <Shield className="text-[var(--color-gold)]" size={24} />
            </div>
            <h2 className="font-['Playfair_Display'] text-3xl text-[var(--color-ink)]">
              Additional Information
            </h2>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-8">
            <div className="space-y-4">
              <div>
                <h4 className="font-['Playfair_Display'] text-lg text-[var(--color-ink)] mb-2">
                  Damaged or Defective Items
                </h4>
                <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed">
                  If you receive a damaged or defective item, please contact us immediately at hello@nefertari.eg with photos. We will arrange for a replacement or full refund at no cost to you.
                </p>
              </div>

              <div>
                <h4 className="font-['Playfair_Display'] text-lg text-[var(--color-ink)] mb-2">
                  Lost or Stolen Packages
                </h4>
                <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed">
                  We are not responsible for packages that are lost or stolen after delivery confirmation. We recommend selecting a shipping address where the package can be received securely.
                </p>
              </div>

              <div>
                <h4 className="font-['Playfair_Display'] text-lg text-[var(--color-ink)] mb-2">
                  Questions?
                </h4>
                <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed">
                  If you have any questions about shipping or returns, please don't hesitate to contact us at hello@nefertari.eg or call +20 123 456 7890.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}