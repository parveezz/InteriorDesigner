"use client"; // 👈 Required for interactive form state

import { useState } from 'react';
import Link from 'next/link';

export default function ContactPage() {
      // State to track the selected topic
      const [topic, setTopic] = useState("");

      const handleSubmit = (e) => {
            e.preventDefault();
            // Here you will eventually handle the form submission (e.g., sending to an API)
            alert("Form submitted! (We'll hook this up to an email service next)");
      };

      return (
            <div className="w-full min-h-[80vh] flex items-center justify-center py-16 px-4 md:px-8">
                  {/* Main Container */}
                  <div className="bg-white w-full max-w-[1200px] mx-auto rounded-[2rem] p-8 md:p-16 shadow-sm border border-gray-100 flex flex-col lg:flex-row gap-16">

                        {/* LEFT SIDE: Text, Info & Socials */}
                        <div className="w-full lg:w-5/12 flex flex-col">
                              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-black mb-6">
                                    Contact us
                              </h1>

                              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                                    Use the contact form to get in touch or email us at{' '}
                                    <a href="mailto:hello@ssinteriors.com" className="text-black font-semibold underline decoration-[#E6D6FF] decoration-4 underline-offset-4 hover:bg-[#E6D6FF] transition-colors">
                                          hello@ssinteriors.com
                                    </a>.
                                    We'll get back to you asap.
                              </p>

                              {/* Business Hours */}
                              <div className="mb-8 p-4 bg-gray-50 rounded-xl border border-gray-100">
                                    <h3 className="font-semibold text-gray-900 mb-2">Studio Hours</h3>
                                    <p className="text-gray-600 text-sm">Monday - Friday: 9:00 AM - 6:00 PM</p>
                                    <p className="text-gray-600 text-sm">Saturday: By Appointment Only</p>
                              </div>

                              {/* Social Media Links */}
                              <div className="mb-8">
                                    <h3 className="font-semibold text-gray-900 mb-4">Follow our work</h3>
                                    <div className="flex gap-4">
                                          <a href="#" className="flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 hover:bg-black hover:text-white transition-colors text-gray-700">
                                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                                          </a>
                                          <a href="#" className="flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 hover:bg-black hover:text-white transition-colors text-gray-700">
                                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                                          </a>
                                    </div>
                              </div>

                              <div>
                                    <Link href="/portfolio" className="inline-flex items-center text-black font-semibold hover:underline underline-offset-4">
                                          Or view our portfolio first
                                          <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                                    </Link>
                              </div>
                        </div>

                        {/* RIGHT SIDE: The Form */}
                        <div className="w-full lg:w-7/12">
                              <form className="flex flex-col gap-6" onSubmit={handleSubmit}>

                                    {/* Row 1: First & Last Name */}
                                    <div className="flex flex-col md:flex-row gap-6">
                                          <div className="w-full">
                                                <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">First name</label>
                                                <input type="text" id="firstName" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#E6D6FF] focus:border-transparent transition-all text-black" placeholder="Jane" required />
                                          </div>
                                          <div className="w-full">
                                                <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">Last name</label>
                                                <input type="text" id="lastName" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#E6D6FF] focus:border-transparent transition-all text-black" placeholder="Doe" required />
                                          </div>
                                    </div>

                                    {/* Row 2: Email & Phone */}
                                    <div className="flex flex-col md:flex-row gap-6">
                                          <div className="w-full">
                                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                                                <input type="email" id="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#E6D6FF] focus:border-transparent transition-all text-black" placeholder="jane@example.com" required />
                                          </div>
                                          <div className="w-full">
                                                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone number</label>
                                                <input type="tel" id="phone" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#E6D6FF] focus:border-transparent transition-all text-black" placeholder="+1 (555) 000-0000" />
                                          </div>
                                    </div>

                                    {/* Row 3: Dropdown */}
                                    <div>
                                          <label htmlFor="topic" className="block text-sm font-medium text-gray-700 mb-2">Choose a topic</label>
                                          <select
                                                id="topic"
                                                value={topic}
                                                onChange={(e) => setTopic(e.target.value)}
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#E6D6FF] focus:border-transparent transition-all text-black bg-white appearance-none"
                                                required
                                          >
                                                <option value="" disabled>Select one...</option>
                                                <option value="residential">Residential Design</option>
                                                <option value="commercial">Commercial Spaces</option>
                                                <option value="3d">3D Rendering</option>
                                                <option value="general">General Inquiry</option>
                                                <option value="other">Other (Please specify)</option>
                                          </select>
                                    </div>

                                    {/* 👈 CONDITIONAL INPUT: Only shows if "Other" is selected */}
                                    {topic === "other" && (
                                          <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                                                <label htmlFor="otherTopic" className="block text-sm font-medium text-gray-700 mb-2">Please specify your needs</label>
                                                <input
                                                      type="text"
                                                      id="otherTopic"
                                                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#E6D6FF] focus:border-transparent transition-all text-black bg-[#fafafa]"
                                                      placeholder="E.g., I need help with furniture selection..."
                                                      required
                                                />
                                          </div>
                                    )}

                                    {/* Row 4: Message */}
                                    <div>
                                          <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">How can we help you?</label>
                                          <textarea id="message" rows="4" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#E6D6FF] focus:border-transparent transition-all text-black resize-none" placeholder="Type your message..." required></textarea>
                                    </div>

                                    {/* Submit Button + Trust Text */}
                                    <div>
                                          <button type="submit" className="w-full bg-[#0A192F] text-white px-6 py-4 rounded-xl font-bold text-md hover:bg-black transition-colors mb-3">
                                                Send Message
                                          </button>
                                          <p className="text-xs text-center text-gray-400">
                                                We usually respond within 24 hours.
                                          </p>
                                    </div>

                              </form>
                        </div>

                  </div>
            </div>
      );
}