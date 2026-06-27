import { useState } from 'react';
import { Mail, MapPin, Phone, Instagram, Facebook, Clock } from 'lucide-react';
import { toast } from 'sonner';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    toast.success('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-[var(--color-ivory)]">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-[#E8D5C4] to-[#D4856A]/30 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-['Playfair_Display'] text-5xl md:text-6xl text-[var(--color-ink)] mb-4">
            Contact Us
          </h1>
          <div className="w-24 h-1 bg-[var(--color-gold)] mx-auto mb-6"></div>
          <p className="font-['Inter'] text-[var(--color-ink)]/80 text-lg max-w-2xl mx-auto">
            We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1">
            <h2 className="font-['Playfair_Display'] text-3xl text-[var(--color-ink)] mb-6">
              Get in Touch
            </h2>
            <p className="font-['Inter'] text-[var(--color-warm-gray)] mb-8 leading-relaxed">
              Whether you have a question about our products, need assistance with an order, or are interested in custom pieces, we're here to help.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-[var(--color-gold)]/10 rounded-full flex items-center justify-center">
                  <MapPin className="text-[var(--color-gold)]" size={20} />
                </div>
                <div>
                  <h3 className="font-['Playfair_Display'] text-lg text-[var(--color-ink)] mb-1">
                    Visit Us
                  </h3>
                  <p className="font-['Inter'] text-[var(--color-warm-gray)] text-sm">
                    Khan El-Khalili<br />
                    Cairo, Egypt
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-[var(--color-gold)]/10 rounded-full flex items-center justify-center">
                  <Phone className="text-[var(--color-gold)]" size={20} />
                </div>
                <div>
                  <h3 className="font-['Playfair_Display'] text-lg text-[var(--color-ink)] mb-1">
                    Call Us
                  </h3>
                  <p className="font-['Inter'] text-[var(--color-warm-gray)] text-sm">
                    +20 123 456 7890
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-[var(--color-gold)]/10 rounded-full flex items-center justify-center">
                  <Mail className="text-[var(--color-gold)]" size={20} />
                </div>
                <div>
                  <h3 className="font-['Playfair_Display'] text-lg text-[var(--color-ink)] mb-1">
                    Email Us
                  </h3>
                  <p className="font-['Inter'] text-[var(--color-warm-gray)] text-sm">
                    hello@nefertari.eg
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-[var(--color-gold)]/10 rounded-full flex items-center justify-center">
                  <Clock className="text-[var(--color-gold)]" size={20} />
                </div>
                <div>
                  <h3 className="font-['Playfair_Display'] text-lg text-[var(--color-ink)] mb-1">
                    Working Hours
                  </h3>
                  <p className="font-['Inter'] text-[var(--color-warm-gray)] text-sm">
                    Sunday - Thursday: 10:00 AM - 8:00 PM<br />
                    Friday - Saturday: 12:00 PM - 10:00 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="mt-8 pt-8 border-t border-[#E8D5C4]">
              <h3 className="font-['Playfair_Display'] text-lg text-[var(--color-ink)] mb-4">
                Follow Us
              </h3>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-[var(--color-gold)]/10 hover:bg-[var(--color-gold)] text-[var(--color-gold)] hover:text-white flex items-center justify-center transition-all duration-300"
                >
                  <Instagram size={18} />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-[var(--color-gold)]/10 hover:bg-[var(--color-gold)] text-[var(--color-gold)] hover:text-white flex items-center justify-center transition-all duration-300"
                >
                  <Facebook size={18} />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-[var(--color-gold)]/10 hover:bg-[var(--color-gold)] text-[var(--color-gold)] hover:text-white flex items-center justify-center transition-all duration-300"
                >
                  <Mail size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-8">
              <h2 className="font-['Playfair_Display'] text-3xl text-[var(--color-ink)] mb-6">
                Send Us a Message
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block font-['Inter'] text-sm text-[var(--color-ink)] mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-[var(--color-ivory)] border border-[#E8D5C4] rounded-sm font-['Inter'] text-[var(--color-ink)] placeholder:text-[var(--color-warm-gray)] focus:outline-none focus:border-[var(--color-gold)] transition-colors"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block font-['Inter'] text-sm text-[var(--color-ink)] mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-[var(--color-ivory)] border border-[#E8D5C4] rounded-sm font-['Inter'] text-[var(--color-ink)] placeholder:text-[var(--color-warm-gray)] focus:outline-none focus:border-[var(--color-gold)] transition-colors"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block font-['Inter'] text-sm text-[var(--color-ink)] mb-2">
                    Subject *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-[var(--color-ivory)] border border-[#E8D5C4] rounded-sm font-['Inter'] text-[var(--color-ink)] focus:outline-none focus:border-[var(--color-gold)] transition-colors"
                  >
                    <option value="">Select a subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="order">Order Status</option>
                    <option value="custom">Custom Piece Request</option>
                    <option value="wholesale">Wholesale Inquiry</option>
                    <option value="feedback">Feedback</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block font-['Inter'] text-sm text-[var(--color-ink)] mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-[var(--color-ivory)] border border-[#E8D5C4] rounded-sm font-['Inter'] text-[var(--color-ink)] placeholder:text-[var(--color-warm-gray)] focus:outline-none focus:border-[var(--color-gold)] transition-colors resize-none"
                    placeholder="Tell us more about your inquiry..."
                  />
                </div>

                <div>
                  <button
                    type="submit"
                    className="w-full md:w-auto px-8 py-4 bg-[var(--color-gold)] text-white font-['Inter'] tracking-wider hover:bg-[var(--color-gold-dark)] transition-colors rounded-sm shadow-md hover:shadow-lg"
                  >
                    SEND MESSAGE
                  </button>
                </div>

                <p className="font-['Inter'] text-sm text-[var(--color-warm-gray)]">
                  * Required fields
                </p>
              </form>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-20 bg-gradient-to-r from-[#E8D5C4] to-[#D4856A]/30 rounded-lg p-12">
          <div className="text-center mb-12">
            <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl text-[var(--color-ink)] mb-4">
              Frequently Asked Questions
            </h2>
            <div className="w-24 h-1 bg-[var(--color-gold)] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div>
              <h3 className="font-['Playfair_Display'] text-xl text-[var(--color-ink)] mb-3">
                Do you ship internationally?
              </h3>
              <p className="font-['Inter'] text-[var(--color-warm-gray)] text-sm leading-relaxed">
                Yes, we ship worldwide. Shipping times and costs vary by location. Please contact us for specific details about your destination.
              </p>
            </div>

            <div>
              <h3 className="font-['Playfair_Display'] text-xl text-[var(--color-ink)] mb-3">
                Can I request a custom piece?
              </h3>
              <p className="font-['Inter'] text-[var(--color-warm-gray)] text-sm leading-relaxed">
                Absolutely! We love creating custom pieces. Contact us with your ideas, and our artisans will work with you to bring your vision to life.
              </p>
            </div>

            <div>
              <h3 className="font-['Playfair_Display'] text-xl text-[var(--color-ink)] mb-3">
                What is your return policy?
              </h3>
              <p className="font-['Inter'] text-[var(--color-warm-gray)] text-sm leading-relaxed">
                We offer a 30-day return policy for unused items in original condition. Custom pieces are non-refundable. Please see our full return policy for details.
              </p>
            </div>

            <div>
              <h3 className="font-['Playfair_Display'] text-xl text-[var(--color-ink)] mb-3">
                How do I care for my jewelry?
              </h3>
              <p className="font-['Inter'] text-[var(--color-warm-gray)] text-sm leading-relaxed">
                Each piece comes with care instructions. Generally, avoid water and chemicals, store in a soft pouch, and clean gently with a soft cloth.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}