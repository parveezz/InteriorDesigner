"use client";

import { useRef } from 'react';
import Image from 'next/image';

export default function CustomersSection() {
      const scrollContainerRef = useRef(null);

      const scroll = (direction) => {
            if (scrollContainerRef.current) {
                  const { current } = scrollContainerRef;
                  const scrollAmount = direction === 'left' ? -350 : 350;
                  current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            }
      };

      const customers = [
            {
                  name: "SoFi",
                  image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=800&auto=format&fit=crop",
                  logo: "SoFi"
            },
            {
                  name: "M&S",
                  image: "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?q=80&w=800&auto=format&fit=crop",
                  logo: "M&S"
            },
            {
                  name: "Burger King",
                  image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop",
                  logo: "Burger King"
            },
            {
                  name: "Client 4",
                  image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop",
                  logo: "Company 4"
            }
      ];

      return (
            // Changed background to a warm white/cream
            <section className="py-24 px-4 md:px-8 bg-[#FAFAF9] relative z-10 overflow-hidden">
                  <div className="max-w-[1300px] mx-auto">

                        {/* Header & Navigation Arrows */}
                        <div className="flex justify-between items-end mb-10">
                              <div>
                                    <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Trusted By</h2>
                                    <h3 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">Our Customers</h3>
                              </div>

                              <div className="flex gap-2">
                                    {/* Left Arrow (Changed to Black/Dark Gray) */}
                                    <button
                                          onClick={() => scroll('left')}
                                          className="w-12 h-12 bg-black hover:bg-gray-800 text-white rounded-xl flex items-center justify-center transition-all shadow-sm active:scale-95"
                                          aria-label="Scroll left"
                                    >
                                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <line x1="19" y1="12" x2="5" y2="12"></line>
                                                <polyline points="12 19 5 12 12 5"></polyline>
                                          </svg>
                                    </button>

                                    {/* Right Arrow (Changed to Black/Dark Gray) */}
                                    <button
                                          onClick={() => scroll('right')}
                                          className="w-12 h-12 bg-black hover:bg-gray-800 text-white rounded-xl flex items-center justify-center transition-all shadow-sm active:scale-95"
                                          aria-label="Scroll right"
                                    >
                                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <line x1="5" y1="12" x2="19" y2="12"></line>
                                                <polyline points="12 5 19 12 12 19"></polyline>
                                          </svg>
                                    </button>
                              </div>
                        </div>

                        {/* Horizontal Scrolling Container */}
                        <div
                              ref={scrollContainerRef}
                              className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 hide-scrollbar"
                              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                        >
                              {customers.map((customer, index) => (
                                    <div
                                          key={index}
                                          className="relative flex-none w-[85vw] md:w-[400px] aspect-[16/10] rounded-2xl overflow-hidden snap-start group cursor-pointer shadow-sm border border-gray-100"
                                    >
                                          <Image
                                                src={customer.image}
                                                alt={customer.name}
                                                fill
                                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                                          />

                                          {/* Slight dark overlay so white logos pop */}
                                          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors duration-300"></div>

                                          {/* Client Logo / Text */}
                                          <div className="absolute bottom-6 left-6 text-white">
                                                <span className="text-3xl font-bold tracking-tight drop-shadow-md">{customer.logo}</span>
                                          </div>
                                    </div>
                              ))}
                        </div>

                  </div>
            </section>
      );
}