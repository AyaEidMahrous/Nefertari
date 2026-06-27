import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: 'Layla Ahmed',
    location: 'Cairo, Egypt',
    rating: 5,
    text: 'Absolutely stunning! The craftsmanship is exceptional. I wear my Lotus pendant every day and always receive compliments. Truly a piece of Egyptian art.',
    initials: 'LA',
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    location: 'New York, USA',
    rating: 5,
    text: 'I fell in love with the Turquoise Eye Ring. The quality is outstanding and the packaging was beautiful. It feels like owning a piece of Egyptian history.',
    initials: 'SJ',
  },
  {
    id: 3,
    name: 'Nour Hassan',
    location: 'Alexandria, Egypt',
    rating: 5,
    text: 'The attention to detail is remarkable. Each piece tells a story. I now own three items from Nefertari and am already planning to add more to my collection!',
    initials: 'NH',
  },
];

export function ReviewsSection() {
  return (
    <section className="py-24" style={{ background: 'white' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="section-header">
          <p className="font-['Inter'] text-xs tracking-[0.18em] uppercase mb-3"
            style={{ color: 'var(--color-gold)' }}>
            What our customers say
          </p>
          <h2 className="font-['Playfair_Display']" style={{ color: 'var(--color-ink)' }}>
            Customer Stories
          </h2>
          <div className="brand-divider mt-4 mb-5" />
          <p className="font-['Inter']" style={{ color: 'var(--color-warm-gray)', fontSize: '1.0625rem' }}>
            Hear from those who carry a piece of Egypt with them every day
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="relative rounded-xl p-7 transition-all duration-300 hover:-translate-y-1"
              style={{
                background: 'var(--color-ivory)',
                border: '1px solid var(--color-border)',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              {/* Quote icon */}
              <Quote
                size={28}
                className="absolute top-6 right-6 opacity-15"
                style={{ color: 'var(--color-gold)' }}
              />

              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} size={15} className="fill-[var(--color-gold)] text-[var(--color-gold)]" />
                ))}
              </div>

              {/* Review text */}
              <p className="font-['Inter'] leading-relaxed mb-6 text-[0.9375rem]"
                style={{ color: 'var(--color-charcoal)' }}>
                {review.text}
              </p>

              {/* Reviewer */}
              <div className="flex items-center gap-3 pt-5"
                style={{ borderTop: '1px solid var(--color-border)' }}>
                {/* Avatar */}
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, var(--color-gold), var(--color-gold-dark))' }}>
                  {review.initials}
                </div>
                <div>
                  <div className="font-['Playfair_Display'] font-semibold text-[0.9375rem]"
                    style={{ color: 'var(--color-ink)' }}>
                    {review.name}
                  </div>
                  <div className="font-['Inter'] text-xs" style={{ color: 'var(--color-warm-gray-light)' }}>
                    {review.location}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Overall rating bar */}
        <div className="mt-14 flex justify-center">
          <div className="inline-flex items-center gap-4 px-8 py-4 rounded-full"
            style={{
              background: 'linear-gradient(135deg, rgba(196,151,62,0.08), rgba(196,151,62,0.14))',
              border: '1px solid rgba(196,151,62,0.25)',
            }}>
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={18} className="fill-[var(--color-gold)] text-[var(--color-gold)]" />
              ))}
            </div>
            <span className="font-['Playfair_Display'] text-2xl font-bold"
              style={{ color: 'var(--color-ink)' }}>
              4.9
            </span>
            <span className="font-['Inter'] text-sm" style={{ color: 'var(--color-warm-gray)' }}>
              based on 1,240 reviews
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
