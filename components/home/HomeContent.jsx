"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useState, useRef } from 'react';

export default function HomeContent() {
      const [activeTab, setActiveTab] = useState('3D View');
      const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
      const containerRef = useRef(null);

      const tabImages = {
            '3D View': 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2000&auto=format&fit=crop',
            'Visualize': 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2000&auto=format&fit=crop',
            'Present': 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop',
            'Specify': 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2000&auto=format&fit=crop'
      };

      const handleMouseMove = (e) => {
            if (!containerRef.current) return;
            const { left, top, width, height } = containerRef.current.getBoundingClientRect();
            const x = (e.clientX - left - width / 2) / (width / 2);
            const y = (e.clientY - top - height / 2) / (height / 2);
            setMousePosition({ x: x * 20, y: y * 20 });
      };

      const handleMouseLeave = () => {
            setMousePosition({ x: 0, y: 0 });
      };

      return (
            // 👇 Changed background to White Cream (#F8F9FA)
            <section className="relative w-full min-h-screen flex flex-col items-center pt-24 pb-20 px-4 md:px-8 bg-[#F8F9FA] overflow-hidden">

                  {/* 👇 Grid Background (Adjusted opacity for cream background) */}
                  <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:40px_40px]"></div>

                  {/* TOP TEXT */}
                  <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto mb-16 pointer-events-none">
                        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-gray-900 mb-6 leading-[1.1]">
                              Interior Design,<br />All In One Place.
                        </h1>
                        <p className="text-lg md:text-xl text-gray-600 mb-8 font-medium">
                              Do it all, much faster, with S.S Interiors.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center gap-4 pointer-events-auto">
                              <Link href="/portfolio" className="bg-black text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-gray-800 transition-colors shadow-lg">
                                    View Our Portfolio
                              </Link>
                              <Link href="/contact" className="bg-white border border-gray-200 text-gray-900 px-8 py-3.5 rounded-xl font-semibold hover:bg-gray-50 transition-colors shadow-sm">
                                    Book a Demo
                              </Link>
                        </div>
                  </div>

                  {/* INTERACTIVE WINDOW */}
                  <div className="relative z-10 w-full max-w-[1100px] mx-auto pb-10">
                        <div
                              ref={containerRef}
                              onMouseMove={handleMouseMove}
                              onMouseLeave={handleMouseLeave}
                              className="relative w-full aspect-[16/9] md:aspect-[2.1/1] rounded-[2rem] overflow-hidden shadow-2xl border-[6px] border-white bg-gray-100 cursor-crosshair group"
                        >
                              <div
                                    className="absolute inset-0 transition-transform duration-200 ease-out will-change-transform"
                                    style={{ transform: `scale(1.1) translate(${mousePosition.x}px, ${mousePosition.y}px)` }}
                              >
                                    <Image
                                          src={tabImages[activeTab]}
                                          alt="Interior Design Render"
                                          fill
                                          className="object-cover"
                                          priority
                                          draggable={false}
                                    />
                              </div>

                              <div className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-xl rounded-2xl p-1.5 flex flex-col gap-1 shadow-lg z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <button className="p-2.5 hover:bg-white rounded-xl text-gray-700 active:scale-95 transition-all">
                                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6" /></svg>
                                    </button>
                                    <button className="p-2.5 hover:bg-white rounded-xl text-gray-700 active:scale-95 transition-all">
                                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                                    </button>
                              </div>
                        </div>

                        {/* FLOATING TABS */}
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white border border-gray-200 px-2 py-2 rounded-2xl shadow-xl flex items-center gap-1 z-30">
                              {['3D View', 'Visualize', 'Present', 'Specify'].map((tab) => (
                                    <button
                                          key={tab}
                                          onClick={() => setActiveTab(tab)}
                                          className={`text-sm font-medium px-4 py-2 rounded-xl transition-all ${activeTab === tab
                                                ? 'bg-black text-white shadow-md transform scale-105'
                                                : 'text-gray-500 hover:text-black hover:bg-gray-100'
                                                }`}
                                    >
                                          {tab === '3D View' && <span className="w-2 h-2 rounded-full bg-green-400 inline-block mr-2 animate-pulse"></span>}
                                          {tab}
                                    </button>
                              ))}
                        </div>
                  </div>
            </section>
      );
}