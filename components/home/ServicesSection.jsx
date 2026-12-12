"use client";
import { useState } from 'react';

export default function ServicesSection() {
      // State for the toggle buttons
      const [activeTab, setActiveTab] = useState('help');

      // Content for "How We Help"
      const helpContent = [
            {
                  title: "Residential Design",
                  desc: "You've built a home—now gain a strategic partner offering bespoke interior concepts to elevate your everyday living with confidence.",
                  btn: "Read More",
                  color: "to-[#E0F2FE]", // Blue
                  iconColor: "text-blue-500",
                  icon: (
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3" />
                              <path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H7v-2a2 2 0 0 0-4 0Z" />
                              <path d="M5 18v2" /><path d="M19 18v2" />
                        </svg>
                  )
            },
            {
                  title: "Commercial Spaces",
                  desc: "We help growth-minded businesses through strategic office layouts, brand alignment, and functional design.",
                  btn: "View Offices",
                  color: "to-[#EDE9FE]", // Purple
                  iconColor: "text-purple-500",
                  icon: (
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                              <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                        </svg>
                  )
            },
            {
                  title: "3D Visualization",
                  desc: "We embed with your team to build scalable 3D models and photorealistic renders—real partnership included.",
                  btn: "See Examples",
                  color: "to-[#D1FAE5]", // Mint
                  iconColor: "text-emerald-500",
                  icon: (
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                              <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                              <line x1="12" y1="22.08" x2="12" y2="12" />
                        </svg>
                  )
            }
      ];

      // Content for "Problems We Solve"
      const problemsContent = [
            {
                  title: "Designer's Block",
                  desc: "Staring at an empty room and feeling overwhelmed? We give you a clear, step-by-step design roadmap so you never feel stuck again.",
                  btn: "Get Started",
                  color: "to-[#FCE7F3]", // Soft Pink
                  iconColor: "text-pink-500",
                  icon: (
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                              <circle cx="12" cy="12" r="10" />
                              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                              <line x1="12" y1="17" x2="12.01" y2="17" />
                        </svg>
                  )
            },
            {
                  title: "Budget Nightmares",
                  desc: "Afraid of hidden fees and runaway costs? We provide transparent pricing from day one, ensuring your dream space fits your budget.",
                  btn: "See Pricing",
                  color: "to-[#FEF3C7]", // Soft Yellow
                  iconColor: "text-yellow-600",
                  icon: (
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                              <line x1="12" y1="1" x2="12" y2="23" />
                              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                        </svg>
                  )
            },
            {
                  title: "Visualizing the Vision",
                  desc: "Can't picture how it will look in real life? Our photorealistic 3D models guarantee you'll love the result before we buy a single item.",
                  btn: "See 3D Renders",
                  color: "to-[#FEE2E2]", // Soft Red/Orange
                  iconColor: "text-red-500",
                  icon: (
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                              <circle cx="12" cy="12" r="3" />
                        </svg>
                  )
            }
      ];

      // Determine which content to show based on the active tab
      const currentContent = activeTab === 'help' ? helpContent : problemsContent;

      return (
            <section className="w-full py-28 px-4 md:px-8 bg-white relative z-10">
                  <div className="max-w-[1200px] mx-auto flex flex-col items-center">

                        {/* Toggle Buttons */}
                        <div className="flex items-center bg-[#F3F4F6] p-1.5 rounded-full mb-10 shadow-inner">
                              <button
                                    onClick={() => setActiveTab('help')}
                                    className={`px-8 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${activeTab === 'help' ? 'bg-black text-white shadow-md' : 'text-gray-500 hover:text-black'}`}
                              >
                                    How We Help
                              </button>
                              <button
                                    onClick={() => setActiveTab('problems')}
                                    className={`px-8 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${activeTab === 'problems' ? 'bg-black text-white shadow-md' : 'text-gray-500 hover:text-black'}`}
                              >
                                    Problems We Solve
                              </button>
                        </div>

                        {/* Main Heading (Changes based on tab) */}
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mb-16 text-center">
                              {activeTab === 'help' ? 'How We Help You Accelerate' : 'The Problems We Solve For You'}
                        </h2>

                        {/* The 3 Cards Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-[1100px]">
                              {currentContent.map((item, index) => (
                                    <div
                                          key={index}
                                          className={`bg-gradient-to-b from-white via-white ${item.color} rounded-[2.5rem] p-8 flex flex-col items-center text-center border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4`}
                                    >
                                          <h3 className="text-[22px] font-bold text-gray-900 mb-3 tracking-tight">{item.title}</h3>
                                          <p className="text-gray-500 text-[15px] leading-relaxed mb-8 h-24">
                                                {item.desc}
                                          </p>
                                          <button className="bg-white border border-gray-200 text-black px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-gray-50 transition-colors mb-10 shadow-sm flex items-center gap-2 group">
                                                {item.btn} <span className="group-hover:translate-x-1 transition-transform">→</span>
                                          </button>

                                          {/* Floating Icon Box */}
                                          <div className="mt-auto pt-4 w-full flex justify-center">
                                                <div className={`bg-white p-4 rounded-2xl shadow-sm border border-gray-50 ${item.iconColor}`}>
                                                      {item.icon}
                                                </div>
                                          </div>
                                    </div>
                              ))}
                        </div>

                  </div>
            </section>
      );
}