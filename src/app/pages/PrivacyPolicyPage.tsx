import { Shield, Lock, Eye, Database, UserCheck, FileText } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[var(--color-ivory)]">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-[#E8D5C4] to-[#D4856A]/30 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-[var(--color-gold)]/20 rounded-full flex items-center justify-center">
              <Shield className="text-[var(--color-gold)]" size={32} />
            </div>
          </div>
          <h1 className="font-['Playfair_Display'] text-5xl md:text-6xl text-[var(--color-ink)] mb-4">
            Privacy Policy
          </h1>
          <div className="w-24 h-1 bg-[var(--color-gold)] mx-auto mb-6"></div>
          <p className="font-['Inter'] text-[var(--color-ink)]/80 text-lg max-w-2xl mx-auto">
            Your privacy is important to us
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
              At Nefertari, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or make a purchase from us.
            </p>
            <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed">
              Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, please do not access the site.
            </p>
          </div>
        </section>

        {/* Information We Collect */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-[var(--color-gold)]/10 rounded-full flex items-center justify-center">
              <Database className="text-[var(--color-gold)]" size={24} />
            </div>
            <h2 className="font-['Playfair_Display'] text-3xl text-[var(--color-ink)]">
              Information We Collect
            </h2>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-8 space-y-6">
            <div>
              <h3 className="font-['Playfair_Display'] text-xl text-[var(--color-ink)] mb-3">
                Personal Information
              </h3>
              <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed mb-3">
                We may collect personal information that you voluntarily provide to us when you:
              </p>
              <ul className="font-['Inter'] text-[var(--color-warm-gray)] space-y-2 ml-6">
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-gold)] mt-1">•</span>
                  <span>Make a purchase or place an order</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-gold)] mt-1">•</span>
                  <span>Register for an account</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-gold)] mt-1">•</span>
                  <span>Subscribe to our newsletter</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-gold)] mt-1">•</span>
                  <span>Contact us for customer service</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-gold)] mt-1">•</span>
                  <span>Participate in surveys or promotions</span>
                </li>
              </ul>
              <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed mt-3">
                This information may include: name, email address, phone number, shipping address, billing address, and payment information.
              </p>
            </div>

            <div className="border-t border-[#E8D5C4] pt-6">
              <h3 className="font-['Playfair_Display'] text-xl text-[var(--color-ink)] mb-3">
                Automatically Collected Information
              </h3>
              <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed">
                When you visit our website, we may automatically collect certain information about your device, including information about your web browser, IP address, time zone, and some of the cookies installed on your device. We also collect information about your browsing behavior, such as the pages you view and the links you click.
              </p>
            </div>
          </div>
        </section>

        {/* How We Use Your Information */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-[var(--color-gold)]/10 rounded-full flex items-center justify-center">
              <Eye className="text-[var(--color-gold)]" size={24} />
            </div>
            <h2 className="font-['Playfair_Display'] text-3xl text-[var(--color-ink)]">
              How We Use Your Information
            </h2>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-8">
            <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed mb-4">
              We use the information we collect to:
            </p>
            <ul className="font-['Inter'] text-[var(--color-warm-gray)] space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-[var(--color-gold)] mt-1 font-bold">•</span>
                <span>Process and fulfill your orders, including sending order confirmations and tracking information</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[var(--color-gold)] mt-1 font-bold">•</span>
                <span>Communicate with you about your orders, products, services, and promotional offers</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[var(--color-gold)] mt-1 font-bold">•</span>
                <span>Improve our website and customer service</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[var(--color-gold)] mt-1 font-bold">•</span>
                <span>Personalize your shopping experience</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[var(--color-gold)] mt-1 font-bold">•</span>
                <span>Prevent fraudulent transactions and protect against security threats</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[var(--color-gold)] mt-1 font-bold">•</span>
                <span>Comply with legal obligations and resolve disputes</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Information Sharing */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-[var(--color-gold)]/10 rounded-full flex items-center justify-center">
              <UserCheck className="text-[var(--color-gold)]" size={24} />
            </div>
            <h2 className="font-['Playfair_Display'] text-3xl text-[var(--color-ink)]">
              Sharing Your Information
            </h2>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-8">
            <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed mb-4">
              We may share your information with third parties in the following situations:
            </p>
            <ul className="font-['Inter'] text-[var(--color-warm-gray)] space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-[var(--color-gold)] mt-1 font-bold">•</span>
                <span><strong>Service Providers:</strong> We work with third-party companies to help us operate our business, such as payment processors, shipping companies, and marketing platforms. These providers only have access to information needed to perform their specific functions.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[var(--color-gold)] mt-1 font-bold">•</span>
                <span><strong>Legal Requirements:</strong> We may disclose your information if required by law or in response to valid requests by public authorities.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[var(--color-gold)] mt-1 font-bold">•</span>
                <span><strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of assets, your information may be transferred to the new owner.</span>
              </li>
            </ul>
            <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed mt-4">
              We do not sell, trade, or rent your personal information to third parties for their marketing purposes.
            </p>
          </div>
        </section>

        {/* Data Security */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-[var(--color-gold)]/10 rounded-full flex items-center justify-center">
              <Lock className="text-[var(--color-gold)]" size={24} />
            </div>
            <h2 className="font-['Playfair_Display'] text-3xl text-[var(--color-ink)]">
              Data Security
            </h2>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-8">
            <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed">
              We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include encryption of data in transit, secure servers, and regular security assessments. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
            </p>
          </div>
        </section>

        {/* Your Rights */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-[var(--color-gold)]/10 rounded-full flex items-center justify-center">
              <FileText className="text-[var(--color-gold)]" size={24} />
            </div>
            <h2 className="font-['Playfair_Display'] text-3xl text-[var(--color-ink)]">
              Your Rights
            </h2>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-8">
            <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed mb-4">
              You have the right to:
            </p>
            <ul className="font-['Inter'] text-[var(--color-warm-gray)] space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-[var(--color-gold)] mt-1 font-bold">•</span>
                <span>Access and receive a copy of your personal information</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[var(--color-gold)] mt-1 font-bold">•</span>
                <span>Correct inaccurate or incomplete information</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[var(--color-gold)] mt-1 font-bold">•</span>
                <span>Request deletion of your personal information</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[var(--color-gold)] mt-1 font-bold">•</span>
                <span>Object to or restrict the processing of your information</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[var(--color-gold)] mt-1 font-bold">•</span>
                <span>Opt-out of marketing communications at any time</span>
              </li>
            </ul>
            <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed mt-4">
              To exercise these rights, please contact us at hello@nefertari.eg.
            </p>
          </div>
        </section>

        {/* Cookies */}
        <section className="mb-12">
          <div className="bg-white rounded-lg shadow-sm p-8">
            <h2 className="font-['Playfair_Display'] text-2xl text-[var(--color-ink)] mb-4">
              Cookies and Tracking Technologies
            </h2>
            <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed mb-3">
              We use cookies and similar tracking technologies to enhance your browsing experience, analyze site traffic, and understand where our visitors are coming from. You can control cookies through your browser settings, though disabling cookies may affect your ability to use certain features of our website.
            </p>
          </div>
        </section>

        {/* Children's Privacy */}
        <section className="mb-12">
          <div className="bg-white rounded-lg shadow-sm p-8">
            <h2 className="font-['Playfair_Display'] text-2xl text-[var(--color-ink)] mb-4">
              Children's Privacy
            </h2>
            <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed">
              Our website is not intended for children under the age of 13. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe your child has provided us with personal information, please contact us immediately.
            </p>
          </div>
        </section>

        {/* Changes to Policy */}
        <section className="mb-12">
          <div className="bg-white rounded-lg shadow-sm p-8">
            <h2 className="font-['Playfair_Display'] text-2xl text-[var(--color-ink)] mb-4">
              Changes to This Privacy Policy
            </h2>
            <p className="font-['Inter'] text-[var(--color-warm-gray)] leading-relaxed">
              We may update this privacy policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. We will notify you of any material changes by posting the new privacy policy on this page and updating the "Last Updated" date.
            </p>
          </div>
        </section>

        {/* Contact */}
        <div className="bg-gradient-to-r from-[#E8D5C4] to-[#D4856A]/30 rounded-lg p-8">
          <h2 className="font-['Playfair_Display'] text-2xl text-[var(--color-ink)] mb-4">
            Contact Us
          </h2>
          <p className="font-['Inter'] text-[var(--color-ink)]/80 leading-relaxed mb-4">
            If you have any questions or concerns about this Privacy Policy or our data practices, please contact us:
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