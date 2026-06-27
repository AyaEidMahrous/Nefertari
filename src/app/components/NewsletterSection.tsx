import { Mail, Shield, Truck, Gift } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

const perks = [
  { icon: Gift, label: '10% Off', sub: 'Your first order' },
  { icon: Truck, label: 'Free Shipping', sub: 'Orders over 2,000 EGP' },
  { icon: Shield, label: 'Exclusive Access', sub: 'New collections first' },
];

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail('');
    toast.success('Welcome to the Nefertari circle!');
  };

  return (
    <section className="py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, var(--color-sand) 0%, rgba(212,133,106,0.18) 100%)' }}>

      {/* Egyptian diamond pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.05]">
        <svg className="w-full h-full">
          <defs>
            <pattern id="nl-pattern" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M30 4 L56 30 L30 56 L4 30 Z" stroke="var(--color-ink)" fill="none" strokeWidth="1"/>
              <circle cx="30" cy="30" r="3" fill="var(--color-ink)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#nl-pattern)" />
        </svg>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center relative z-10">

        {/* Icon */}
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full mb-6 shadow-md"
          style={{ background: 'white' }}>
          <Mail size={24} style={{ color: 'var(--color-gold)' }} />
        </div>

        <h2 className="font-['Playfair_Display'] mb-4" style={{ color: 'var(--color-ink)' }}>
          Join Our Circle
        </h2>
        <div className="brand-divider mb-5" style={{ margin: '0 auto 1.25rem' }} />
        <p className="font-['Inter'] text-lg leading-relaxed mb-10"
          style={{ color: 'var(--color-charcoal)' }}>
          Subscribe for exclusive offers, styling tips, and early access to new collections
          inspired by Egyptian heritage.
        </p>

        {submitted ? (
          <div className="py-6 px-8 rounded-xl text-center"
            style={{ background: 'rgba(30,123,122,0.12)', border: '1px solid rgba(30,123,122,0.3)' }}>
            <p className="font-['Playfair_Display'] text-xl font-semibold mb-1" style={{ color: 'var(--color-turquoise)' }}>
              You're in!
            </p>
            <p className="font-['Inter'] text-sm" style={{ color: 'var(--color-charcoal)' }}>
              Check your inbox for your welcome gift.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                className="flex-1 px-5 py-3.5 rounded-sm font-['Inter'] text-sm
                           focus:outline-none transition-all duration-200"
                style={{
                  background: 'white',
                  border: '1.5px solid var(--color-border)',
                  color: 'var(--color-charcoal)',
                }}
                onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--color-gold)')}
                onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--color-border)')}
              />
              <button type="submit" className="btn-primary whitespace-nowrap">
                Subscribe
              </button>
            </div>
            <p className="font-['Inter'] text-xs mt-4" style={{ color: 'var(--color-warm-gray)' }}>
              We respect your privacy. Unsubscribe any time.
            </p>
          </form>
        )}

        {/* Perks */}
        <div className="flex flex-wrap justify-center gap-8 mt-12 pt-10"
          style={{ borderTop: '1px solid rgba(30,26,20,0.12)' }}>
          {perks.map(({ icon: Icon, label, sub }) => (
            <div key={label} className="flex flex-col items-center gap-2">
              <div className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: 'rgba(196,151,62,0.15)' }}>
                <Icon size={18} style={{ color: 'var(--color-gold)' }} />
              </div>
              <div className="font-['Playfair_Display'] text-base font-semibold"
                style={{ color: 'var(--color-ink)' }}>
                {label}
              </div>
              <div className="font-['Inter'] text-xs" style={{ color: 'var(--color-warm-gray)' }}>
                {sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
