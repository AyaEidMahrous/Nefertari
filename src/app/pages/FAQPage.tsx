import { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

const faqs: FAQItem[] = [
  {
    category: 'Orders & Shipping',
    question: 'How long does shipping take?',
    answer: 'Domestic shipping within Egypt takes 2-5 business days. International shipping varies by destination: Middle East & North Africa (7-10 days), Europe & USA (10-15 days), and Rest of World (15-21 days). Express shipping is available for an additional fee.',
  },
  {
    category: 'Orders & Shipping',
    question: 'Do you ship internationally?',
    answer: 'Yes! We ship worldwide. Shipping costs and delivery times vary by destination. You can see the shipping cost for your location at checkout.',
  },
  {
    category: 'Orders & Shipping',
    question: 'How can I track my order?',
    answer: 'Once your order ships, you will receive a tracking number via email. You can use this number to track your package on the carrier\'s website.',
  },
  {
    category: 'Orders & Shipping',
    question: 'Can I change or cancel my order?',
    answer: 'Orders can be modified or cancelled within 24 hours of placement. Please contact us immediately at hello@nefertari.eg if you need to make changes.',
  },
  {
    category: 'Products',
    question: 'Are your products made with real gold?',
    answer: 'Yes, our gold jewelry is crafted with authentic 18k gold. Each piece comes with a certificate of authenticity verifying the materials used.',
  },
  {
    category: 'Products',
    question: 'Are the gemstones authentic?',
    answer: 'Absolutely. We use only authentic Egyptian turquoise and other genuine gemstones in our jewelry. Each piece is handcrafted by skilled artisans using traditional techniques.',
  },
  {
    category: 'Products',
    question: 'How do I know what size to order?',
    answer: 'Please visit our Size Guide page for detailed instructions on measuring for rings, bracelets, and necklaces. If you need personalized assistance, contact us at hello@nefertari.eg.',
  },
  {
    category: 'Products',
    question: 'Can I request a custom piece?',
    answer: 'Yes! We love creating custom pieces. Contact us with your ideas, budget, and timeline, and our artisans will work with you to create something unique. Custom orders typically take 4-6 weeks.',
  },
  {
    category: 'Returns & Exchanges',
    question: 'What is your return policy?',
    answer: 'We offer a 30-day return policy for unworn items in original condition. The item must include all original packaging and the certificate of authenticity. Custom pieces are non-refundable.',
  },
  {
    category: 'Returns & Exchanges',
    question: 'How do I return an item?',
    answer: 'Contact us at hello@nefertari.eg to initiate a return. We will provide you with a return authorization number and instructions. Refunds are processed within 5-7 business days of receiving your return.',
  },
  {
    category: 'Returns & Exchanges',
    question: 'Can I exchange an item?',
    answer: 'Yes, exchanges are available subject to stock availability. Contact us to arrange an exchange for a different size or style.',
  },
  {
    category: 'Returns & Exchanges',
    question: 'What if my item arrives damaged?',
    answer: 'If you receive a damaged item, please contact us immediately with photos. We will arrange for a replacement or full refund at no cost to you.',
  },
  {
    category: 'Care & Maintenance',
    question: 'How should I care for my jewelry?',
    answer: 'Store jewelry separately in soft pouches, avoid water and chemicals, remove before physical activities, and clean gently with appropriate methods. Visit our Care Guide page for detailed instructions.',
  },
  {
    category: 'Care & Maintenance',
    question: 'Can you repair my jewelry?',
    answer: 'Yes, we offer repair services for Nefertari pieces. Contact us with details about the repair needed, and we\'ll provide a quote and timeline.',
  },
  {
    category: 'Care & Maintenance',
    question: 'Do you offer professional cleaning?',
    answer: 'Yes, we provide professional cleaning services. Contact us to arrange for your pieces to be cleaned and inspected by our artisans.',
  },
  {
    category: 'Payment & Security',
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards (Visa, Mastercard, American Express), PayPal, and bank transfers. All payments are processed securely.',
  },
  {
    category: 'Payment & Security',
    question: 'Is my payment information secure?',
    answer: 'Yes, we use industry-standard encryption and security measures to protect your payment information. We never store your full credit card details.',
  },
  {
    category: 'Payment & Security',
    question: 'Do you offer installment payments?',
    answer: 'Yes, we offer installment payment options for orders over 2,000 EGP. Contact us for more information about payment plans.',
  },
  {
    category: 'About Nefertari',
    question: 'Where are your products made?',
    answer: 'All our jewelry is handcrafted by skilled artisans in small workshops across Cairo and Alexandria, Egypt. We work directly with local craftspeople who use traditional techniques passed down through generations.',
  },
  {
    category: 'About Nefertari',
    question: 'Are your products ethically made?',
    answer: 'Yes, we are committed to ethical practices. We work directly with artisans, ensuring fair wages and good working conditions. We source materials responsibly and prioritize sustainability.',
  },
  {
    category: 'About Nefertari',
    question: 'Can I visit your store in person?',
    answer: 'Yes! Our flagship store is located in Khan El-Khalili, Cairo. We\'re open Sunday-Thursday 10 AM-8 PM and Friday-Saturday 12 PM-10 PM. We recommend calling ahead for personalized appointments.',
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(faqs.map(faq => faq.category)))];
  
  const filteredFaqs = selectedCategory === 'All' 
    ? faqs 
    : faqs.filter(faq => faq.category === selectedCategory);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-[var(--color-ivory)]">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-[#E8D5C4] to-[#D4856A]/30 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-[var(--color-gold)]/20 rounded-full flex items-center justify-center">
              <HelpCircle className="text-[var(--color-gold)]" size={32} />
            </div>
          </div>
          <h1 className="font-['Playfair_Display'] text-5xl md:text-6xl text-[var(--color-ink)] mb-4">
            Frequently Asked Questions
          </h1>
          <div className="w-24 h-1 bg-[var(--color-gold)] mx-auto mb-6"></div>
          <p className="font-['Inter'] text-[var(--color-ink)]/80 text-lg max-w-2xl mx-auto">
            Find answers to common questions about our products, ordering, and more
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Category Filter */}
        <div className="mb-12">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-['Inter'] text-sm tracking-wide transition-all ${
                  selectedCategory === category
                    ? 'bg-[var(--color-gold)] text-white shadow-md'
                    : 'bg-white text-[var(--color-ink)] hover:bg-[var(--color-sand)] border border-[#E8D5C4]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {filteredFaqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-sm overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 flex items-center justify-between gap-4 hover:bg-[var(--color-ivory)] transition-colors"
              >
                <div className="flex-1 text-left">
                  <div className="font-['Inter'] text-xs text-[var(--color-gold)] mb-1 tracking-wider">
                    {faq.category}
                  </div>
                  <h3 className="font-['Playfair_Display'] text-lg text-[var(--color-ink)]">
                    {faq.question}
                  </h3>
                </div>
                <div className="flex-shrink-0">
                  {openIndex === index ? (
                    <ChevronUp className="text-[var(--color-gold)]" size={24} />
                  ) : (
                    <ChevronDown className="text-[var(--color-warm-gray)]" size={24} />
                  )}
                </div>
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-5 pt-2">
                  <div className="pl-4 border-l-2 border-[var(--color-gold)]">
                    <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <div className="mt-16 bg-gradient-to-r from-[#E8D5C4] to-[#D4856A]/30 rounded-lg p-8 text-center">
          <h2 className="font-['Playfair_Display'] text-2xl md:text-3xl text-[var(--color-ink)] mb-4">
            Still Have Questions?
          </h2>
          <p className="font-['Inter'] text-[var(--color-ink)]/80 mb-6">
            We're here to help! Contact our customer service team for personalized assistance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:hello@nefertari.eg"
              className="inline-block px-8 py-4 bg-[var(--color-gold)] text-white font-['Inter'] tracking-wider hover:bg-[var(--color-gold-dark)] transition-colors rounded-sm shadow-md"
            >
              EMAIL US
            </a>
            <a
              href="tel:+201234567890"
              className="inline-block px-8 py-4 border-2 border-[var(--color-gold)] text-[var(--color-gold)] font-['Inter'] tracking-wider hover:bg-[var(--color-gold)] hover:text-white transition-all duration-300 rounded-sm"
            >
              CALL US
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}