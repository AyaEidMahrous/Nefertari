import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Heart, Users, Award, Sparkles } from 'lucide-react';

export default function StoryPage() {
  return (
    <div className="min-h-screen bg-[var(--color-ivory)]">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-[#E8D5C4] to-[#D4856A]/30 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-['Playfair_Display'] text-5xl md:text-6xl text-[var(--color-ink)] mb-4">
            Our Story
          </h1>
          <div className="w-24 h-1 bg-[var(--color-gold)] mx-auto mb-6"></div>
          <p className="font-['Inter'] text-[var(--color-ink)]/80 text-lg max-w-2xl mx-auto">
            A journey of heritage, craftsmanship, and timeless elegance
          </p>
        </div>
      </div>

      {/* Main Story Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Image */}
          <div className="order-2 lg:order-1">
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-full h-full border-2 border-[var(--color-gold)]/30 rounded-lg"></div>
              <div className="relative rounded-lg overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1609444074870-2860a9a613e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxFZ3lwdGlhbiUyMGNyYWZ0c21hbnNoaXAlMjBoYW5kcyUyMGFydGlzYW58ZW58MXx8fHwxNzczMTQwMzU2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Egyptian Craftsmanship"
                  className="w-full h-[500px] object-cover"
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <div className="inline-block px-4 py-2 bg-[var(--color-gold)]/10 border border-[var(--color-gold)]/20 rounded-full mb-6">
              <span className="font-['Inter'] text-[var(--color-gold)] text-sm tracking-widest">WHERE IT ALL BEGAN</span>
            </div>
            
            <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl text-[var(--color-ink)] mb-6">
              Born from Egyptian Heritage
            </h2>
            
            <div className="w-24 h-1 bg-[var(--color-gold)] mb-8"></div>
            
            <div className="space-y-6 font-['Inter'] text-[var(--color-ink)]/80 leading-relaxed">
              <p>
                Nefertari was founded in 2018 with a vision to preserve and celebrate the rich legacy of Egyptian 
                craftsmanship. Our name honors Queen Nefertari, one of ancient Egypt's most beloved queens, known 
                for her grace, beauty, and cultural influence.
              </p>
              
              <p>
                Each piece in our collection is handcrafted by skilled Egyptian artisans in small workshops across 
                Cairo and Alexandria. These master craftspeople use techniques passed down through generations, 
                combining ancient wisdom with contemporary design sensibilities.
              </p>
              
              <p>
                We work directly with local artisans, ensuring fair wages and sustainable practices. Our commitment 
                goes beyond creating beautiful accessories—we're preserving cultural heritage and supporting the 
                livelihoods of talented craftspeople who keep these traditions alive.
              </p>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="bg-white rounded-lg shadow-sm p-12 mb-20">
          <div className="text-center mb-12">
            <h2 className="font-['Playfair_Display'] text-4xl text-[var(--color-ink)] mb-4">
              Our Values
            </h2>
            <div className="w-24 h-1 bg-[var(--color-gold)] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[var(--color-gold)]/10 rounded-full mb-4">
                <Heart className="text-[var(--color-gold)]" size={28} />
              </div>
              <h3 className="font-['Playfair_Display'] text-xl text-[var(--color-ink)] mb-3">
                Handcrafted with Love
              </h3>
              <p className="font-['Inter'] text-[var(--color-warm-gray)] text-sm leading-relaxed">
                Every piece is meticulously crafted by hand, ensuring unique character and exceptional quality.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[var(--color-gold)]/10 rounded-full mb-4">
                <Users className="text-[var(--color-gold)]" size={28} />
              </div>
              <h3 className="font-['Playfair_Display'] text-xl text-[var(--color-ink)] mb-3">
                Community First
              </h3>
              <p className="font-['Inter'] text-[var(--color-warm-gray)] text-sm leading-relaxed">
                We support local artisans and their families, creating sustainable employment opportunities.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[var(--color-gold)]/10 rounded-full mb-4">
                <Award className="text-[var(--color-gold)]" size={28} />
              </div>
              <h3 className="font-['Playfair_Display'] text-xl text-[var(--color-ink)] mb-3">
                Premium Quality
              </h3>
              <p className="font-['Inter'] text-[var(--color-warm-gray)] text-sm leading-relaxed">
                Using only the finest materials including 18k gold and authentic Egyptian gemstones.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[var(--color-gold)]/10 rounded-full mb-4">
                <Sparkles className="text-[var(--color-gold)]" size={28} />
              </div>
              <h3 className="font-['Playfair_Display'] text-xl text-[var(--color-ink)] mb-3">
                Cultural Heritage
              </h3>
              <p className="font-['Inter'] text-[var(--color-warm-gray)] text-sm leading-relaxed">
                Preserving ancient Egyptian symbols and techniques for future generations.
              </p>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          <div className="text-center">
            <div className="font-['Playfair_Display'] text-5xl text-[var(--color-gold)] mb-2">100%</div>
            <div className="font-['Inter'] text-sm text-[var(--color-ink)]/70 tracking-wide">HANDMADE</div>
          </div>
          <div className="text-center">
            <div className="font-['Playfair_Display'] text-5xl text-[var(--color-gold)] mb-2">20+</div>
            <div className="font-['Inter'] text-sm text-[var(--color-ink)]/70 tracking-wide">ARTISANS</div>
          </div>
          <div className="text-center">
            <div className="font-['Playfair_Display'] text-5xl text-[var(--color-gold)] mb-2">5000+</div>
            <div className="font-['Inter'] text-sm text-[var(--color-ink)]/70 tracking-wide">HAPPY CUSTOMERS</div>
          </div>
          <div className="text-center">
            <div className="font-['Playfair_Display'] text-5xl text-[var(--color-gold)] mb-2">6</div>
            <div className="font-['Inter'] text-sm text-[var(--color-ink)]/70 tracking-wide">COLLECTIONS</div>
          </div>
        </div>

        {/* Mission Section */}
        <div className="bg-gradient-to-r from-[#E8D5C4] to-[#D4856A]/30 rounded-lg p-12 text-center">
          <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl text-[var(--color-ink)] mb-6">
            Our Mission
          </h2>
          <div className="w-24 h-1 bg-[var(--color-gold)] mx-auto mb-8"></div>
          <p className="font-['Inter'] text-[var(--color-ink)]/80 text-lg leading-relaxed max-w-3xl mx-auto">
            To bridge the ancient and the modern, creating accessories that honor Egyptian heritage while 
            embracing contemporary elegance. We believe that every piece should tell a story—connecting the 
            wearer to thousands of years of history, culture, and artisanal excellence.
          </p>
        </div>
      </div>
    </div>
  );
}