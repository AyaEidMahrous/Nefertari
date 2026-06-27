import { Ruler, Hand, Circle, Info } from 'lucide-react';

export default function SizeGuidePage() {
  return (
    <div className="min-h-screen bg-[var(--color-ivory)]">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-[#E8D5C4] to-[#D4856A]/30 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-['Playfair_Display'] text-5xl md:text-6xl text-[var(--color-ink)] mb-4">
            Size Guide
          </h1>
          <div className="w-24 h-1 bg-[var(--color-gold)] mx-auto mb-6"></div>
          <p className="font-['Inter'] text-[var(--color-ink)]/80 text-lg max-w-2xl mx-auto">
            Find your perfect fit with our comprehensive sizing guide
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Ring Sizing */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-[var(--color-gold)]/10 rounded-full flex items-center justify-center">
              <Circle className="text-[var(--color-gold)]" size={24} />
            </div>
            <h2 className="font-['Playfair_Display'] text-3xl text-[var(--color-ink)]">
              Ring Size Guide
            </h2>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
            <h3 className="font-['Playfair_Display'] text-xl text-[var(--color-ink)] mb-4">
              How to Measure Your Ring Size
            </h3>
            
            <div className="space-y-6 mb-8">
              <div>
                <h4 className="font-['Inter'] font-semibold text-[var(--color-ink)] mb-3">Method 1: Using a Ring You Already Own</h4>
                <ol className="font-['Inter'] text-[var(--color-warm-gray)] space-y-2">
                  <li className="flex gap-3">
                    <span className="font-bold text-[var(--color-gold)]">1.</span>
                    <span>Select a ring that fits the desired finger comfortably</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-[var(--color-gold)]">2.</span>
                    <span>Measure the inside diameter of the ring in millimeters</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-[var(--color-gold)]">3.</span>
                    <span>Use the chart below to find your size</span>
                  </li>
                </ol>
              </div>

              <div>
                <h4 className="font-['Inter'] font-semibold text-[var(--color-ink)] mb-3">Method 2: Using a String or Paper</h4>
                <ol className="font-['Inter'] text-[var(--color-warm-gray)] space-y-2">
                  <li className="flex gap-3">
                    <span className="font-bold text-[var(--color-gold)]">1.</span>
                    <span>Wrap a piece of string or paper around your finger</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-[var(--color-gold)]">2.</span>
                    <span>Mark where the string or paper overlaps</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-[var(--color-gold)]">3.</span>
                    <span>Measure the length in millimeters</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-[var(--color-gold)]">4.</span>
                    <span>Use the circumference measurement in the chart below</span>
                  </li>
                </ol>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-[var(--color-sand)]/30">
                    <th className="font-['Playfair_Display'] text-left p-4 border border-[#E8D5C4]">US Size</th>
                    <th className="font-['Playfair_Display'] text-left p-4 border border-[#E8D5C4]">UK Size</th>
                    <th className="font-['Playfair_Display'] text-left p-4 border border-[#E8D5C4]">Diameter (mm)</th>
                    <th className="font-['Playfair_Display'] text-left p-4 border border-[#E8D5C4]">Circumference (mm)</th>
                  </tr>
                </thead>
                <tbody className="font-['Inter'] text-[var(--color-ink)]">
                  <tr>
                    <td className="p-4 border border-[#E8D5C4]">4</td>
                    <td className="p-4 border border-[#E8D5C4]">H</td>
                    <td className="p-4 border border-[#E8D5C4]">14.9</td>
                    <td className="p-4 border border-[#E8D5C4]">46.8</td>
                  </tr>
                  <tr className="bg-[var(--color-ivory)]">
                    <td className="p-4 border border-[#E8D5C4]">5</td>
                    <td className="p-4 border border-[#E8D5C4]">J</td>
                    <td className="p-4 border border-[#E8D5C4]">15.7</td>
                    <td className="p-4 border border-[#E8D5C4]">49.3</td>
                  </tr>
                  <tr>
                    <td className="p-4 border border-[#E8D5C4]">6</td>
                    <td className="p-4 border border-[#E8D5C4]">L</td>
                    <td className="p-4 border border-[#E8D5C4]">16.5</td>
                    <td className="p-4 border border-[#E8D5C4]">51.9</td>
                  </tr>
                  <tr className="bg-[var(--color-ivory)]">
                    <td className="p-4 border border-[#E8D5C4]">7</td>
                    <td className="p-4 border border-[#E8D5C4]">N</td>
                    <td className="p-4 border border-[#E8D5C4]">17.3</td>
                    <td className="p-4 border border-[#E8D5C4]">54.4</td>
                  </tr>
                  <tr>
                    <td className="p-4 border border-[#E8D5C4]">8</td>
                    <td className="p-4 border border-[#E8D5C4]">P</td>
                    <td className="p-4 border border-[#E8D5C4]">18.2</td>
                    <td className="p-4 border border-[#E8D5C4]">57.0</td>
                  </tr>
                  <tr className="bg-[var(--color-ivory)]">
                    <td className="p-4 border border-[#E8D5C4]">9</td>
                    <td className="p-4 border border-[#E8D5C4]">R</td>
                    <td className="p-4 border border-[#E8D5C4]">19.0</td>
                    <td className="p-4 border border-[#E8D5C4]">59.5</td>
                  </tr>
                  <tr>
                    <td className="p-4 border border-[#E8D5C4]">10</td>
                    <td className="p-4 border border-[#E8D5C4]">T</td>
                    <td className="p-4 border border-[#E8D5C4]">19.8</td>
                    <td className="p-4 border border-[#E8D5C4]">62.1</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Bracelet Sizing */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-[var(--color-gold)]/10 rounded-full flex items-center justify-center">
              <Hand className="text-[var(--color-gold)]" size={24} />
            </div>
            <h2 className="font-['Playfair_Display'] text-3xl text-[var(--color-ink)]">
              Bracelet Size Guide
            </h2>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
            <h3 className="font-['Playfair_Display'] text-xl text-[var(--color-ink)] mb-4">
              How to Measure Your Wrist
            </h3>
            
            <ol className="font-['Inter'] text-[var(--color-warm-gray)] space-y-3 mb-8">
              <li className="flex gap-3">
                <span className="font-bold text-[var(--color-gold)]">1.</span>
                <span>Use a flexible measuring tape or string</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-[var(--color-gold)]">2.</span>
                <span>Wrap it around your wrist just below the wrist bone</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-[var(--color-gold)]">3.</span>
                <span>Make sure it's snug but not tight</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-[var(--color-gold)]">4.</span>
                <span>Add 1.5-2 cm to your measurement for a comfortable fit</span>
              </li>
            </ol>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-[var(--color-sand)]/30">
                    <th className="font-['Playfair_Display'] text-left p-4 border border-[#E8D5C4]">Size</th>
                    <th className="font-['Playfair_Display'] text-left p-4 border border-[#E8D5C4]">Wrist Circumference</th>
                    <th className="font-['Playfair_Display'] text-left p-4 border border-[#E8D5C4]">Bracelet Length</th>
                  </tr>
                </thead>
                <tbody className="font-['Inter'] text-[var(--color-ink)]">
                  <tr>
                    <td className="p-4 border border-[#E8D5C4]">Extra Small</td>
                    <td className="p-4 border border-[#E8D5C4]">14-15 cm</td>
                    <td className="p-4 border border-[#E8D5C4]">16-17 cm</td>
                  </tr>
                  <tr className="bg-[var(--color-ivory)]">
                    <td className="p-4 border border-[#E8D5C4]">Small</td>
                    <td className="p-4 border border-[#E8D5C4]">15-16 cm</td>
                    <td className="p-4 border border-[#E8D5C4]">17-18 cm</td>
                  </tr>
                  <tr>
                    <td className="p-4 border border-[#E8D5C4]">Medium</td>
                    <td className="p-4 border border-[#E8D5C4]">16-17 cm</td>
                    <td className="p-4 border border-[#E8D5C4]">18-19 cm</td>
                  </tr>
                  <tr className="bg-[var(--color-ivory)]">
                    <td className="p-4 border border-[#E8D5C4]">Large</td>
                    <td className="p-4 border border-[#E8D5C4]">17-18 cm</td>
                    <td className="p-4 border border-[#E8D5C4]">19-20 cm</td>
                  </tr>
                  <tr>
                    <td className="p-4 border border-[#E8D5C4]">Extra Large</td>
                    <td className="p-4 border border-[#E8D5C4]">18-19 cm</td>
                    <td className="p-4 border border-[#E8D5C4]">20-21 cm</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Necklace Sizing */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-[var(--color-gold)]/10 rounded-full flex items-center justify-center">
              <Ruler className="text-[var(--color-gold)]" size={24} />
            </div>
            <h2 className="font-['Playfair_Display'] text-3xl text-[var(--color-ink)]">
              Necklace Length Guide
            </h2>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-8">
            <div className="overflow-x-auto mb-6">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-[var(--color-sand)]/30">
                    <th className="font-['Playfair_Display'] text-left p-4 border border-[#E8D5C4]">Length</th>
                    <th className="font-['Playfair_Display'] text-left p-4 border border-[#E8D5C4]">Description</th>
                    <th className="font-['Playfair_Display'] text-left p-4 border border-[#E8D5C4]">Best For</th>
                  </tr>
                </thead>
                <tbody className="font-['Inter'] text-[var(--color-ink)]">
                  <tr>
                    <td className="p-4 border border-[#E8D5C4]">40 cm (16")</td>
                    <td className="p-4 border border-[#E8D5C4]">Sits at the base of the neck</td>
                    <td className="p-4 border border-[#E8D5C4]">Choker style, crew necks</td>
                  </tr>
                  <tr className="bg-[var(--color-ivory)]">
                    <td className="p-4 border border-[#E8D5C4]">45 cm (18")</td>
                    <td className="p-4 border border-[#E8D5C4]">Rests on the collarbone</td>
                    <td className="p-4 border border-[#E8D5C4]">Most versatile length</td>
                  </tr>
                  <tr>
                    <td className="p-4 border border-[#E8D5C4]">50 cm (20")</td>
                    <td className="p-4 border border-[#E8D5C4]">Falls just below the collarbone</td>
                    <td className="p-4 border border-[#E8D5C4]">V-necks, casual wear</td>
                  </tr>
                  <tr className="bg-[var(--color-ivory)]">
                    <td className="p-4 border border-[#E8D5C4]">60 cm (24")</td>
                    <td className="p-4 border border-[#E8D5C4]">Opera length</td>
                    <td className="p-4 border border-[#E8D5C4]">Formal occasions, layering</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="font-['Inter'] text-[var(--color-warm-gray)] text-sm">
              * Most of our necklaces come with adjustable chains allowing you to customize the length to your preference.
            </p>
          </div>
        </section>

        {/* Tips */}
        <div className="bg-gradient-to-r from-[#E8D5C4] to-[#D4856A]/30 rounded-lg p-8">
          <div className="flex items-start gap-4">
            <Info className="text-[var(--color-gold)] flex-shrink-0 mt-1" size={24} />
            <div>
              <h3 className="font-['Playfair_Display'] text-xl text-[var(--color-ink)] mb-3">
                Helpful Tips
              </h3>
              <ul className="font-['Inter'] text-[var(--color-ink)]/80 space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-gold)] mt-1">•</span>
                  <span>Measure at the end of the day when fingers are largest</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-gold)] mt-1">•</span>
                  <span>Different fingers may require different sizes</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-gold)] mt-1">•</span>
                  <span>Temperature can affect finger size - cold shrinks, heat expands</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-gold)] mt-1">•</span>
                  <span>If between sizes, choose the larger size for comfort</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-gold)] mt-1">•</span>
                  <span>Contact us at hello@nefertari.eg for personalized sizing assistance</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}