import React from 'react';

export const metadata = {
      title: "Privacy Policy",
      description: "Learn how S.S Interiors collects, uses, and protects your personal information.",
      alternates: {
            canonical: '/privacy',
      },
};

export default function PrivacyPolicy() {
      return (
            <div className="w-full min-h-[80vh] py-16 px-4 md:px-8 flex justify-center">
                  <div className="bg-white w-full max-w-[900px] rounded-[2rem] p-8 md:p-16 shadow-sm border border-gray-100 text-gray-700">

                        <h1 className="text-4xl font-bold text-black mb-4">Privacy Policy</h1>
                        <p className="text-sm text-gray-400 mb-8">Last updated: October 2026</p>

                        <div className="space-y-8">
                              <section>
                                    <h2 className="text-xl font-semibold text-black mb-3">1. Information We Collect</h2>
                                    <p className="leading-relaxed">
                                          At S.S Interiors, we collect information you provide directly to us when you fill out a contact form, subscribe to our newsletter, or communicate with us. This may include your name, email address, phone number, and project details.
                                    </p>
                              </section>

                              <section>
                                    <h2 className="text-xl font-semibold text-black mb-3">2. How We Use Your Information</h2>
                                    <p className="leading-relaxed">
                                          We use the information we collect to respond to your inquiries, provide interior design services, send you marketing communications (if you opted in), and improve our website experience.
                                    </p>
                              </section>

                              <section>
                                    <h2 className="text-xl font-semibold text-black mb-3">3. Sharing of Information</h2>
                                    <p className="leading-relaxed">
                                          We do not sell, trade, or rent your personal information to third parties. We may share information with trusted third-party service providers (like our hosting provider or email service) who assist us in operating our website and conducting our business.
                                    </p>
                              </section>

                              <section>
                                    <h2 className="text-xl font-semibold text-black mb-3">4. Cookies</h2>
                                    <p className="leading-relaxed">
                                          Our website may use "cookies" to enhance your experience. You can choose to set your web browser to refuse cookies or to alert you when cookies are being sent.
                                    </p>
                              </section>

                              <section>
                                    <h2 className="text-xl font-semibold text-black mb-3">5. Contact Us</h2>
                                    <p className="leading-relaxed">
                                          If you have any questions about this Privacy Policy, please contact us at <a href="mailto:hello@ssinteriors.com" className="text-black font-semibold hover:underline">hello@ssinteriors.com</a>.
                                    </p>
                              </section>
                        </div>

                  </div>
            </div>
      );
}