import { ImageWithFallback } from './figma/ImageWithFallback';
import { useNavigate } from 'react-router';
import { ArrowRight, Sparkles } from 'lucide-react';

export function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="relative h-[620px] md:h-[740px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1760140176581-aaf37bcb8d3f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHdlYXJpbmclMjBnb2xkJTIwamV3ZWxyeSUyMGVsZWdhbnR8ZW58MXx8fHwxNzczMTQwMzU2fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Woman wearing handcrafted Egyptian gold jewelry"
          className="w-full h-full object-cover object-center"
        />
        {/* Refined gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-transparent" />
        {/* Subtle warm vignette at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/30 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <div className="max-w-lg animate-fade-in-up">

          {/* Season badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/25 bg-white/10 backdrop-blur-sm mb-7">
            <Sparkles size={12} className="text-[var(--color-gold-light)]" />
            <span className="font-['Inter'] text-white/90 text-xs tracking-[0.16em] uppercase">
              Spring Collection 2026
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-['Playfair_Display'] font-bold text-white leading-[1.08] mb-5"
            style={{ fontSize: 'clamp(2.6rem, 6vw, 4.25rem)', textShadow: '0 2px 20px rgba(0,0,0,0.3)' }}>
            Timeless<br />
            Egyptian{' '}
            <em className="not-italic" style={{ color: 'var(--color-gold-light)' }}>Elegance</em>
          </h1>

          {/* Subheading */}
          <p className="font-['Inter'] text-white/80 text-lg leading-relaxed mb-9"
            style={{ textShadow: '0 1px 8px rgba(0,0,0,0.3)' }}>
            Handcrafted accessories inspired by ancient Egyptian heritage —
            designed for the modern woman.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => navigate('/shop')}
              className="btn-primary group"
            >
              Shop Now
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => navigate('/collections')}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-sm border border-white/40 bg-white/10 backdrop-blur-sm text-white text-xs font-semibold tracking-[0.1em] uppercase transition-all hover:bg-white/20 hover:border-white/60"
            >
              Explore Collections
            </button>
          </div>

          {/* Trust bar */}
          <div className="flex items-center gap-6 mt-10 pt-8 border-t border-white/15">
            {[
              { value: '100%', label: 'Handmade' },
              { value: '20+', label: 'Artisans' },
              { value: '5k+', label: 'Customers' },
            ].map(({ value, label }) => (
              <div key={label}>
                <div className="font-['Playfair_Display'] text-xl font-semibold" style={{ color: 'var(--color-gold-light)' }}>
                  {value}
                </div>
                <div className="font-['Inter'] text-white/65 text-xs uppercase tracking-wider mt-0.5">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative Egyptian diamond pattern — bottom right */}
      <div className="absolute bottom-0 right-0 w-56 h-56 opacity-[0.07] pointer-events-none select-none">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <defs>
            <pattern id="hero-lotus" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M25 8 Q28 17 25 26 Q22 17 25 8Z M25 26 L25 36" stroke="white" fill="none" strokeWidth="1.2"/>
              <circle cx="25" cy="37" r="2" fill="white" />
              <path d="M15 20 Q20 18 25 20 Q30 18 35 20" stroke="white" fill="none" strokeWidth="0.8" />
            </pattern>
          </defs>
          <rect width="200" height="200" fill="url(#hero-lotus)"/>
        </svg>
      </div>
    </section>
  );
}
