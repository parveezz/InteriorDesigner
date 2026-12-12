import Link from 'next/link';

export default function ConsultationSection() {
      return (
            <section className="w-full py-24 px-4 md:px-8 bg-white relative z-10">
                  <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row items-center gap-16">

                        {/* LEFT SIDE: Image or Visual */}
                        <div className="w-full lg:w-1/2 relative">
                              {/* Decorative background blob */}
                              <div className="absolute inset-0 bg-[#E6D6FF] rounded-[2rem] transform rotate-3 scale-105 -z-10"></div>

                              {/* Placeholder for a nice interior image. Replace src with your actual image later */}
                              <div className="w-full aspect-square md:aspect-[4/3] lg:aspect-square rounded-[2rem] overflow-hidden shadow-xl bg-gray-200 relative">
                                    <img
                                          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop"
                                          alt="Modern interior design consultation"
                                          className="w-full h-full object-cover"
                                    />
                                    {/* Floating Badge */}
                                    <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-lg flex items-center gap-4">
                                          <div className="bg-black text-white p-3 rounded-full">
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>
                                          </div>
                                          <div>
                                                <p className="text-sm font-bold text-black">Free Initial Consultation</p>
                                                <p className="text-xs text-gray-600">No commitment required.</p>
                                          </div>
                                    </div>
                              </div>
                        </div>

                        {/* RIGHT SIDE: Text & CTA */}
                        <div className="w-full lg:w-1/2 flex flex-col items-start">
                              <div className="inline-block px-4 py-1.5 rounded-full bg-[#E6D6FF]/50 text-black font-semibold text-sm mb-6 uppercase tracking-wider">
                                    Let's Work Together
                              </div>

                              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-black mb-6 leading-tight">
                                    Ready to transform your space?
                              </h2>

                              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                                    Whether it's a single room refresh or a full home renovation, we start with a conversation. Tell us about your vision, and we'll help you bring it to life.
                              </p>

                              {/* Bullet Points */}
                              <ul className="flex flex-col gap-4 mb-10 text-gray-700">
                                    <li className="flex items-center gap-3">
                                          <div className="bg-green-100 p-1 rounded-full">
                                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                          </div>
                                          <span className="font-medium">Personalized 3D Mood Boards</span>
                                    </li>
                                    <li className="flex items-center gap-3">
                                          <div className="bg-green-100 p-1 rounded-full">
                                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                          </div>
                                          <span className="font-medium">Transparent Pricing & Timelines</span>
                                    </li>
                                    <li className="flex items-center gap-3">
                                          <div className="bg-green-100 p-1 rounded-full">
                                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                          </div>
                                          <span className="font-medium">End-to-End Project Management</span>
                                    </li>
                              </ul>

                              {/* CTA Buttons */}
                              <div className="flex flex-col sm:flex-row w-full gap-4">
                                    <Link
                                          href="/contact"
                                          className="w-full sm:w-auto bg-black text-white text-center px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-800 transition-all shadow-lg hover:-translate-y-1"
                                    >
                                          Book a Consultation
                                    </Link>
                                    <a
                                          href="tel:+1234567890"
                                          className="w-full sm:w-auto bg-gray-50 text-black border border-gray-200 text-center px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all flex items-center justify-center gap-2"
                                    >
                                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                                          Call Us
                                    </a>
                              </div>
                        </div>

                  </div>
            </section>
      );
}