"use client"
import Link from 'next/link';
import Year from './Year';

export default function Footer() {
      return (
            // 👇 Changed outer background to cream (#FAFAF9) to match layout
            <footer className="w-full bg-[#FAFAF9] pb-8 px-4 md:px-8 mt-auto">

                  {/* Main Footer Card */}
                  <div className="bg-white w-full max-w-[1440px] mx-auto rounded-[2rem] px-8 py-12 shadow-sm border border-gray-100">

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

                              {/* Column 1: Brand & About */}
                              <div className="lg:col-span-1">
                                    <Link href="/" className="flex items-center gap-2 mb-4">
                                          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-black">
                                                <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                                                <polyline points="9 22 9 12 15 12 15 22" />
                                          </svg>
                                          <div className="font-extrabold text-xl leading-[1.1] tracking-tight text-black">
                                                S.S<br />Interiors
                                          </div>
                                    </Link>
                                    <p className="text-gray-500 text-sm leading-relaxed mb-6">
                                          Transforming spaces into masterpieces. We bring your vision to life with modern, functional, and breathtaking interior designs.
                                    </p>

                                    {/* Social Icons */}
                                    <div className="flex items-center gap-3">
                                          <a href="#" className="bg-gray-100 p-2.5 rounded-full hover:bg-black hover:text-white transition-colors text-gray-600">
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                                          </a>
                                          <a href="#" className="bg-gray-100 p-2.5 rounded-full hover:bg-black hover:text-white transition-colors text-gray-600">
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                                          </a>
                                          <a href="#" className="bg-gray-100 p-2.5 rounded-full hover:bg-black hover:text-white transition-colors text-gray-600">
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
                                          </a>
                                    </div>
                              </div>

                              {/* Column 2: Quick Links */}
                              <div>
                                    <h4 className="font-bold text-gray-900 mb-4 uppercase tracking-wider text-sm">Explore</h4>
                                    <ul className="flex flex-col gap-3 text-sm text-gray-500">
                                          <li><Link href="/" className="hover:text-black transition-colors">Home</Link></li>
                                          <li><Link href="/portfolio" className="hover:text-black transition-colors">Portfolio (Her Work)</Link></li>
                                          <li><Link href="/testimonials" className="hover:text-black transition-colors">Testimonials</Link></li>
                                          <li><Link href="/about" className="hover:text-black transition-colors">About Her</Link></li>
                                    </ul>
                              </div>

                              {/* Column 3: Services & Contact */}
                              <div>
                                    <h4 className="font-bold text-gray-900 mb-4 uppercase tracking-wider text-sm">Services & Contact</h4>
                                    <ul className="flex flex-col gap-3 text-sm text-gray-500 mb-4">
                                          <li><Link href="/services/residential" className="hover:text-black transition-colors">Residential Design</Link></li>
                                          <li><Link href="/services/commercial" className="hover:text-black transition-colors">Commercial Spaces</Link></li>
                                          <li><Link href="/contact" className="hover:text-black transition-colors">Contact Us</Link></li>
                                    </ul>
                                    <a href="tel:+1234567890" className="text-sm font-bold text-black hover:text-gray-600 transition-colors flex items-center gap-2">
                                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                                          +1 (555) 123-4567
                                    </a>
                              </div>

                              {/* Column 4: Newsletter */}
                              <div>
                                    <h4 className="font-bold text-gray-900 mb-4 uppercase tracking-wider text-sm">Get Design Tips</h4>
                                    <p className="text-sm text-gray-500 mb-4">
                                          Subscribe to our newsletter for the latest interior trends and exclusive offers.
                                    </p>
                                    <form className="flex flex-col gap-2">
                                          <input
                                                type="email"
                                                placeholder="Your email address"
                                                // 👇 Changed focus ring to a neutral gray/black
                                                className="w-full px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-300 text-sm transition-all"
                                                required
                                          />
                                          <button
                                                type="submit"
                                                className="w-full bg-black text-white px-4 py-2.5 rounded-xl font-medium text-sm hover:bg-gray-800 transition-colors"
                                          >
                                                Subscribe
                                          </button>
                                    </form>
                              </div>
                        </div>

                        {/* Bottom Bar: Copyright & Legal */}
                        <div className="border-t border-gray-100 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
                              <p className="text-sm text-gray-400">
                                    © <Year /> S.S Interiors. All rights reserved.
                              </p>

                              <div className="flex gap-4 text-sm text-gray-400">
                                    <Link href="/privacy" className="hover:text-black transition-colors">Privacy Policy</Link>
                                    <Link href="/terms" className="hover:text-black transition-colors">Terms of Service</Link>
                              </div>
                        </div>

                  </div>
            </footer>
      );
}