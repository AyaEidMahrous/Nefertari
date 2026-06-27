import { Sparkles, Droplets, Sun, Shield, Heart, AlertCircle } from 'lucide-react';

export default function CareGuidePage() {
  return (
    <div className="min-h-screen bg-[var(--color-ivory)]">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-[#E8D5C4] to-[#D4856A]/30 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-['Playfair_Display'] text-5xl md:text-6xl text-[var(--color-ink)] mb-4">
            Jewelry Care Guide
          </h1>
          <div className="w-24 h-1 bg-[var(--color-gold)] mx-auto mb-6"></div>
          <p className="font-['Inter'] text-[var(--color-ink)]/80 text-lg max-w-2xl mx-auto">
            Preserve the beauty of your handcrafted Nefertari pieces for generations
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* General Care */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-[var(--color-gold)]/10 rounded-full flex items-center justify-center">
              <Heart className="text-[var(--color-gold)]" size={24} />
            </div>
            <h2 className="font-['Playfair_Display'] text-3xl text-[var(--color-ink)]">
              General Care Guidelines
            </h2>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
            <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed mb-6">
              Your Nefertari jewelry is handcrafted with care and the finest materials. Following these simple care instructions will help maintain its beauty and luster for years to come.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[var(--color-gold)]/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Sparkles size={20} className="text-[var(--color-gold)]" />
                </div>
                <div>
                  <h3 className="font-['Playfair_Display'] text-xl text-[var(--color-ink)] mb-2">
                    Daily Wear
                  </h3>
                  <ul className="font-['Inter'] text-[var(--color-warm-gray)] space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="text-[var(--color-gold)] mt-1">•</span>
                      <span>Put jewelry on last, after applying makeup, perfume, and hair products</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[var(--color-gold)] mt-1">•</span>
                      <span>Remove jewelry before physical activities or sports</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[var(--color-gold)] mt-1">•</span>
                      <span>Avoid wearing jewelry while sleeping to prevent tangling or damage</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[var(--color-gold)]/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Droplets size={20} className="text-[var(--color-gold)]" />
                </div>
                <div>
                  <h3 className="font-['Playfair_Display'] text-xl text-[var(--color-ink)] mb-2">
                    Avoid Water & Chemicals
                  </h3>
                  <ul className="font-['Inter'] text-[var(--color-warm-gray)] space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="text-[var(--color-gold)] mt-1">•</span>
                      <span>Remove jewelry before showering, swimming, or washing hands</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[var(--color-gold)] mt-1">•</span>
                      <span>Avoid contact with household cleaners, chlorine, and harsh chemicals</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[var(--color-gold)] mt-1">•</span>
                      <span>Keep away from perfumes, lotions, and hair sprays as they can damage finishes</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[var(--color-gold)]/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Sun size={20} className="text-[var(--color-gold)]" />
                </div>
                <div>
                  <h3 className="font-['Playfair_Display'] text-xl text-[var(--color-ink)] mb-2">
                    Storage
                  </h3>
                  <ul className="font-['Inter'] text-[var(--color-warm-gray)] space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="text-[var(--color-gold)] mt-1">•</span>
                      <span>Store each piece separately in a soft pouch or jewelry box to prevent scratching</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[var(--color-gold)] mt-1">•</span>
                      <span>Keep jewelry in a cool, dry place away from direct sunlight</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[var(--color-gold)] mt-1">•</span>
                      <span>Use anti-tarnish strips or silica gel packets to reduce moisture</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Cleaning Instructions */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-[var(--color-gold)]/10 rounded-full flex items-center justify-center">
              <Sparkles className="text-[var(--color-gold)]" size={24} />
            </div>
            <h2 className="font-['Playfair_Display'] text-3xl text-[var(--color-ink)]">
              Cleaning Your Jewelry
            </h2>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-8">
            <div className="space-y-6">
              <div>
                <h3 className="font-['Playfair_Display'] text-xl text-[var(--color-ink)] mb-3">
                  Gold Jewelry
                </h3>
                <ol className="font-['Inter'] text-[var(--color-warm-gray)] space-y-3">
                  <li className="flex gap-3">
                    <span className="font-bold text-[var(--color-gold)]">1.</span>
                    <span>Mix a few drops of mild dish soap with warm water</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-[var(--color-gold)]">2.</span>
                    <span>Soak jewelry for 10-15 minutes</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-[var(--color-gold)]">3.</span>
                    <span>Gently clean with a soft-bristled brush (like a baby toothbrush)</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-[var(--color-gold)]">4.</span>
                    <span>Rinse thoroughly with clean water</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-[var(--color-gold)]">5.</span>
                    <span>Pat dry with a soft, lint-free cloth</span>
                  </li>
                </ol>
              </div>

              <div className="border-t border-[#E8D5C4] pt-6">
                <h3 className="font-['Playfair_Display'] text-xl text-[var(--color-ink)] mb-3">
                  Turquoise & Gemstone Jewelry
                </h3>
                <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed mb-3">
                  Turquoise and other porous gemstones require special care:
                </p>
                <ul className="font-['Inter'] text-[var(--color-warm-gray)] space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--color-gold)] mt-1">•</span>
                    <span>Use only a soft, slightly damp cloth to clean</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--color-gold)] mt-1">•</span>
                    <span>Never soak turquoise or use harsh cleaners</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--color-gold)] mt-1">•</span>
                    <span>Dry immediately and thoroughly</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--color-gold)] mt-1">•</span>
                    <span>Avoid ultrasonic cleaners</span>
                  </li>
                </ul>
              </div>

              <div className="border-t border-[#E8D5C4] pt-6">
                <h3 className="font-['Playfair_Display'] text-xl text-[var(--color-ink)] mb-3">
                  Polishing
                </h3>
                <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed">
                  Use a jewelry polishing cloth specifically designed for gold to restore shine. Rub gently in one direction rather than back and forth. For intricate pieces, we recommend professional cleaning once a year.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Special Care */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-[var(--color-gold)]/10 rounded-full flex items-center justify-center">
              <Shield className="text-[var(--color-gold)]" size={24} />
            </div>
            <h2 className="font-['Playfair_Display'] text-3xl text-[var(--color-ink)]">
              Special Care Tips
            </h2>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-8">
            <div className="space-y-4">
              <div>
                <h4 className="font-['Playfair_Display'] text-lg text-[var(--color-ink)] mb-2">
                  Necklaces & Chains
                </h4>
                <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed">
                  Store necklaces flat or hanging to prevent tangling. Fasten clasps before storing. If a chain becomes tangled, lay it on a flat surface and use a pin to gently work out knots.
                </p>
              </div>

              <div>
                <h4 className="font-['Playfair_Display'] text-lg text-[var(--color-ink)] mb-2">
                  Rings
                </h4>
                <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed">
                  Remove rings when using hand cream or doing manual work. Stones can loosen over time, so periodically check settings and have them tightened if needed.
                </p>
              </div>

              <div>
                <h4 className="font-['Playfair_Display'] text-lg text-[var(--color-ink)] mb-2">
                  Earrings
                </h4>
                <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed">
                  Clean earring posts regularly with rubbing alcohol. Check backs frequently to ensure they're secure. Replace lost backs promptly to prevent losing earrings.
                </p>
              </div>

              <div>
                <h4 className="font-['Playfair_Display'] text-lg text-[var(--color-ink)] mb-2">
                  Bracelets
                </h4>
                <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed">
                  Avoid wearing bracelets on the same wrist as watches to prevent scratching. Check clasps regularly and have them repaired if they become loose.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Warning Notice */}
        <div className="bg-gradient-to-r from-[#E8D5C4] to-[#D4856A]/30 rounded-lg p-8">
          <div className="flex items-start gap-4">
            <AlertCircle className="text-[var(--color-gold)] flex-shrink-0 mt-1" size={24} />
            <div>
              <h3 className="font-['Playfair_Display'] text-xl text-[var(--color-ink)] mb-3">
                Important Note
              </h3>
              <p className="font-['Inter'] text-[var(--color-ink)]/80 leading-relaxed mb-4">
                Each Nefertari piece is handcrafted and unique. If you have any questions about caring for your specific piece, or if your jewelry needs repair, please contact us at hello@nefertari.eg.
              </p>
              <p className="font-['Inter'] text-[var(--color-ink)]/80 leading-relaxed">
                We offer professional cleaning and repair services to keep your treasured pieces in perfect condition.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}