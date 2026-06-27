import { FileText, Scale, ShoppingBag, AlertCircle, CheckCircle, XCircle } from 'lucide-react';

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-[var(--color-ivory)]">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-[#E8D5C4] to-[#D4856A]/30 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-[var(--color-gold)]/20 rounded-full flex items-center justify-center">
              <Scale className="text-[var(--color-gold)]" size={32} />
            </div>
          </div>
          <h1 className="font-['Playfair_Display'] text-5xl md:text-6xl text-[var(--color-ink)] mb-4">
            Terms of Service
          </h1>
          <div className="w-24 h-1 bg-[var(--color-gold)] mx-auto mb-6"></div>
          <p className="font-['Inter'] text-[var(--color-ink)]/80 text-lg max-w-2xl mx-auto">
            Please read these terms carefully before using our services
          </p>
          <p className="font-['Inter'] text-sm text-[var(--color-ink)]/60 mt-4">
            Last Updated: March 12, 2026
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Introduction */}
        <section className="mb-12">
          <div className="bg-white rounded-lg shadow-sm p-8">
            <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed mb-4">
              Welcome to Nefertari. These Terms of Service ("Terms") govern your access to and use of our website, products, and services. By accessing or using our website, you agree to be bound by these Terms.
            </p>
            <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed">
              If you do not agree to these Terms, please do not use our website or services.
            </p>
          </div>
        </section>

        {/* General Terms */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-[var(--color-gold)]/10 rounded-full flex items-center justify-center">
              <FileText className="text-[var(--color-gold)]" size={24} />
            </div>
            <h2 className="font-['Playfair_Display'] text-3xl text-[var(--color-ink)]">
              General Terms
            </h2>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-8 space-y-6">
            <div>
              <h3 className="font-['Playfair_Display'] text-xl text-[var(--color-ink)] mb-3">
                Eligibility
              </h3>
              <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed">
                You must be at least 18 years old to use our services and make purchases. By using our website, you represent and warrant that you are at least 18 years of age and have the legal capacity to enter into a binding agreement.
              </p>
            </div>

            <div className="border-t border-[#E8D5C4] pt-6">
              <h3 className="font-['Playfair_Display'] text-xl text-[var(--color-ink)] mb-3">
                Account Registration
              </h3>
              <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed mb-3">
                When creating an account, you agree to:
              </p>
              <ul className="font-['Inter'] text-[var(--color-warm-gray)] space-y-2 ml-6">
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-gold)] mt-1">•</span>
                  <span>Provide accurate, current, and complete information</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-gold)] mt-1">•</span>
                  <span>Maintain and promptly update your account information</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-gold)] mt-1">•</span>
                  <span>Keep your password confidential and secure</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-gold)] mt-1">•</span>
                  <span>Accept responsibility for all activities that occur under your account</span>
                </li>
              </ul>
            </div>

            <div className="border-t border-[#E8D5C4] pt-6">
              <h3 className="font-['Playfair_Display'] text-xl text-[var(--color-ink)] mb-3">
                Acceptable Use
              </h3>
              <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed mb-3">
                You agree not to:
              </p>
              <ul className="font-['Inter'] text-[var(--color-warm-gray)] space-y-2 ml-6">
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-gold)] mt-1">•</span>
                  <span>Use the website for any illegal purpose or in violation of any laws</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-gold)] mt-1">•</span>
                  <span>Attempt to gain unauthorized access to our systems or networks</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-gold)] mt-1">•</span>
                  <span>Interfere with or disrupt the website or servers</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-gold)] mt-1">•</span>
                  <span>Use automated systems to access the website without permission</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-gold)] mt-1">•</span>
                  <span>Reproduce, duplicate, or copy any part of the website without permission</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Orders and Payments */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-[var(--color-gold)]/10 rounded-full flex items-center justify-center">
              <ShoppingBag className="text-[var(--color-gold)]" size={24} />
            </div>
            <h2 className="font-['Playfair_Display'] text-3xl text-[var(--color-ink)]">
              Orders and Payments
            </h2>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-8 space-y-6">
            <div>
              <h3 className="font-['Playfair_Display'] text-xl text-[var(--color-ink)] mb-3">
                Order Acceptance
              </h3>
              <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed">
                All orders are subject to acceptance and availability. We reserve the right to refuse or cancel any order for any reason, including but not limited to product availability, errors in pricing or product information, or suspected fraudulent activity.
              </p>
            </div>

            <div className="border-t border-[#E8D5C4] pt-6">
              <h3 className="font-['Playfair_Display'] text-xl text-[var(--color-ink)] mb-3">
                Pricing
              </h3>
              <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed">
                All prices are listed in Egyptian Pounds (EGP) and are subject to change without notice. We make every effort to ensure pricing accuracy, but errors may occur. If we discover a pricing error, we will notify you and give you the option to cancel your order or proceed at the correct price.
              </p>
            </div>

            <div className="border-t border-[#E8D5C4] pt-6">
              <h3 className="font-['Playfair_Display'] text-xl text-[var(--color-ink)] mb-3">
                Payment
              </h3>
              <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed mb-3">
                Payment must be received before we process your order. We accept:
              </p>
              <ul className="font-['Inter'] text-[var(--color-warm-gray)] space-y-2 ml-6">
                <li className="flex items-start gap-2">
                  <CheckCircle size={16} className="text-[var(--color-gold)] mt-1 flex-shrink-0" />
                  <span>Major credit and debit cards (Visa, Mastercard, American Express)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle size={16} className="text-[var(--color-gold)] mt-1 flex-shrink-0" />
                  <span>PayPal</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle size={16} className="text-[var(--color-gold)] mt-1 flex-shrink-0" />
                  <span>Bank transfers</span>
                </li>
              </ul>
            </div>

            <div className="border-t border-[#E8D5C4] pt-6">
              <h3 className="font-['Playfair_Display'] text-xl text-[var(--color-ink)] mb-3">
                Order Modifications and Cancellations
              </h3>
              <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed">
                Orders may be modified or cancelled within 24 hours of placement. After this period, we cannot guarantee changes as your order may already be in production or shipped.
              </p>
            </div>
          </div>
        </section>

        {/* Shipping and Returns */}
        <section className="mb-12">
          <div className="bg-white rounded-lg shadow-sm p-8 space-y-6">
            <div>
              <h2 className="font-['Playfair_Display'] text-2xl text-[var(--color-ink)] mb-4">
                Shipping and Delivery
              </h2>
              <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed">
                Shipping times are estimates and not guaranteed. We are not responsible for delays caused by customs, weather, or carrier issues. Risk of loss and title for items purchased pass to you upon delivery to the carrier. For full shipping details, please see our Shipping & Returns page.
              </p>
            </div>

            <div className="border-t border-[#E8D5C4] pt-6">
              <h2 className="font-['Playfair_Display'] text-2xl text-[var(--color-ink)] mb-4">
                Returns and Refunds
              </h2>
              <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed">
                We offer a 30-day return policy for unworn items in original condition. Custom or personalized items are non-refundable. For complete return information, please see our Shipping & Returns page.
              </p>
            </div>
          </div>
        </section>

        {/* Intellectual Property */}
        <section className="mb-12">
          <div className="bg-white rounded-lg shadow-sm p-8">
            <h2 className="font-['Playfair_Display'] text-2xl text-[var(--color-ink)] mb-4">
              Intellectual Property
            </h2>
            <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed mb-3">
              All content on this website, including but not limited to text, graphics, logos, images, designs, and software, is the property of Nefertari or its content suppliers and is protected by international copyright and trademark laws.
            </p>
            <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed">
              You may not reproduce, distribute, modify, or create derivative works from any content on this website without our express written permission.
            </p>
          </div>
        </section>

        {/* Product Information */}
        <section className="mb-12">
          <div className="bg-white rounded-lg shadow-sm p-8">
            <h2 className="font-['Playfair_Display'] text-2xl text-[var(--color-ink)] mb-4">
              Product Information and Authenticity
            </h2>
            <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed mb-3">
              We make every effort to display our products as accurately as possible. However, we cannot guarantee that colors and details will appear exactly as shown on your screen due to variations in monitors and lighting.
            </p>
            <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed">
              All Nefertari products are handcrafted and authentic. Each piece comes with a certificate of authenticity. We guarantee that our gold jewelry is made with genuine 18k gold and our gemstones are authentic.
            </p>
          </div>
        </section>

        {/* Limitation of Liability */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-[var(--color-gold)]/10 rounded-full flex items-center justify-center">
              <AlertCircle className="text-[var(--color-gold)]" size={24} />
            </div>
            <h2 className="font-['Playfair_Display'] text-3xl text-[var(--color-ink)]">
              Limitation of Liability
            </h2>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-8">
            <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed mb-4">
              To the fullest extent permitted by law, Nefertari shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses resulting from:
            </p>
            <ul className="font-['Inter'] text-[var(--color-warm-gray)] space-y-2 ml-6 mb-4">
              <li className="flex items-start gap-2">
                <XCircle size={16} className="text-[var(--color-gold)] mt-1 flex-shrink-0" />
                <span>Your use or inability to use our services</span>
              </li>
              <li className="flex items-start gap-2">
                <XCircle size={16} className="text-[var(--color-gold)] mt-1 flex-shrink-0" />
                <span>Unauthorized access to or alteration of your data</span>
              </li>
              <li className="flex items-start gap-2">
                <XCircle size={16} className="text-[var(--color-gold)] mt-1 flex-shrink-0" />
                <span>Any conduct or content of any third party on the service</span>
              </li>
            </ul>
            <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed">
              Our total liability shall not exceed the amount you paid for the product or service in question.
            </p>
          </div>
        </section>

        {/* Governing Law */}
        <section className="mb-12">
          <div className="bg-white rounded-lg shadow-sm p-8">
            <h2 className="font-['Playfair_Display'] text-2xl text-[var(--color-ink)] mb-4">
              Governing Law and Dispute Resolution
            </h2>
            <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed mb-3">
              These Terms shall be governed by and construed in accordance with the laws of Egypt, without regard to its conflict of law provisions.
            </p>
            <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed">
              Any disputes arising from these Terms or your use of our services shall be resolved through binding arbitration in Cairo, Egypt, except that either party may seek injunctive relief in any court of competent jurisdiction.
            </p>
          </div>
        </section>

        {/* Changes to Terms */}
        <section className="mb-12">
          <div className="bg-white rounded-lg shadow-sm p-8">
            <h2 className="font-['Playfair_Display'] text-2xl text-[var(--color-ink)] mb-4">
              Changes to Terms
            </h2>
            <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed">
              We reserve the right to modify these Terms at any time. Changes will be effective immediately upon posting to the website. Your continued use of the website after changes are posted constitutes your acceptance of the modified Terms.
            </p>
          </div>
        </section>

        {/* Contact */}
        <div className="bg-gradient-to-r from-[#E8D5C4] to-[#D4856A]/30 rounded-lg p-8">
          <h2 className="font-['Playfair_Display'] text-2xl text-[var(--color-ink)] mb-4">
            Contact Us
          </h2>
          <p className="font-['Inter'] text-[var(--color-ink)]/80 leading-relaxed mb-4">
            If you have any questions about these Terms of Service, please contact us:
          </p>
          <div className="font-['Inter'] text-[var(--color-ink)]/80 space-y-2">
            <p><strong>Email:</strong> hello@nefertari.eg</p>
            <p><strong>Phone:</strong> +20 123 456 7890</p>
            <p><strong>Address:</strong> Khan El-Khalili, Cairo, Egypt</p>
          </div>
        </div>
      </div>
    </div>
  );
}