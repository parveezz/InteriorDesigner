"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
      const [isOpen, setIsOpen] = useState(false);
      const [isServicesOpen, setIsServicesOpen] = useState(false);
      const pathname = usePathname();

      const isActive = (path) => pathname === path;

      return (
            <div className="w-full bg-[#E6D6FF] pt-4 md:pt-6 px-2 md:px-8 relative z-50">

                  <nav className="bg-white w-full max-w-[1440px] mx-auto rounded-full md:rounded-[2rem] px-4 md:px-6 py-3 md:py-4 flex items-center justify-between shadow-md relative">

                        {/* LEFT SIDE: Logo & Links */}
                        <div className="flex items-center gap-8">

                              {/* 👇 THE UPDATED SIGNATURE LOGO */}
                              <Link href="/" className="flex items-center gap-3" onClick={() => setIsOpen(false)}>
                                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-black md:w-8 md:h-8">
                                          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                                          <polyline points="9 22 9 12 15 12 15 22" />
                                    </svg>
                                    <div className="flex flex-col justify-center">
                                          <span
                                                className="text-[34px] md:text-[40px] text-[#1C2536] leading-[0.8] pb-1"
                                                style={{ fontFamily: 'var(--font-great-vibes)' }}
                                          >
                                                S.S
                                          </span>
                                          <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-gray-600 mt-1">
                                                Interiors
                                          </span>
                                    </div>
                              </Link>

                              {/* Desktop Navigation Links */}
                              <div className="hidden lg:flex items-center gap-7 text-[15px] font-medium text-gray-700">
                                    <Link
                                          href="/"
                                          className={`transition-colors ${isActive('/') ? 'text-black underline decoration-[#E6D6FF] decoration-4 underline-offset-8' : 'hover:text-black'}`}
                                    >
                                          Home
                                    </Link>

                                    <Link
                                          href="/portfolio"
                                          className={`transition-colors ${isActive('/portfolio') ? 'text-black underline decoration-[#E6D6FF] decoration-4 underline-offset-8' : 'hover:text-black'}`}
                                    >
                                          Portfolio
                                    </Link>

                                    {/* Desktop Services Dropdown */}
                                    <div className="relative group">
                                          <button className={`flex items-center gap-1.5 transition-colors py-2 ${pathname.startsWith('/services') ? 'text-black underline decoration-[#E6D6FF] decoration-4 underline-offset-8' : 'hover:text-black'}`}>
                                                Services
                                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:rotate-180 transition-transform duration-300">
                                                      <path d="m6 9 6 6 6-6" />
                                                </svg>
                                          </button>
                                          <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-2xl shadow-lg border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 flex flex-col py-2">
                                                <Link href="/services/residential" className="px-5 py-2.5 text-sm text-gray-600 hover:bg-gray-50 hover:text-black transition-colors">Residential Design</Link>
                                                <Link href="/services/commercial" className="px-5 py-2.5 text-sm text-gray-600 hover:bg-gray-50 hover:text-black transition-colors">Commercial Spaces</Link>
                                                <Link href="/services/3d-rendering" className="px-5 py-2.5 text-sm text-gray-600 hover:bg-gray-50 hover:text-black transition-colors">3D Rendering</Link>
                                                <Link href="/services/consultation" className="px-5 py-2.5 text-sm text-gray-600 hover:bg-gray-50 hover:text-black transition-colors">Consultation</Link>
                                          </div>
                                    </div>

                                    <Link
                                          href="/testimonials"
                                          className={`transition-colors ${isActive('/testimonials') ? 'text-black underline decoration-[#E6D6FF] decoration-4 underline-offset-8' : 'hover:text-black'}`}
                                    >
                                          Testimonials
                                    </Link>

                                    <Link
                                          href="/about"
                                          className={`transition-colors ${isActive('/about') ? 'text-black underline decoration-[#E6D6FF] decoration-4 underline-offset-8' : 'hover:text-black'}`}
                                    >
                                          About
                                    </Link>

                                    <Link
                                          href="/contact"
                                          className={`transition-colors ${isActive('/contact') ? 'text-black underline decoration-[#E6D6FF] decoration-4 underline-offset-8' : 'hover:text-black'}`}
                                    >
                                          Contact
                                    </Link>
                              </div>
                        </div>

                        {/* RIGHT SIDE: Phone, CTA & Mobile Menu Button */}
                        <div className="flex items-center gap-4 md:gap-5">
                              <a href="tel:+1234567890" className="hidden xl:flex items-center gap-2 font-bold text-[15px] text-black hover:text-gray-600 transition-colors">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                    </svg>
                                    Call Now
                              </a>

                              <Link href="/book" className="hidden md:block bg-black text-white px-6 py-2.5 rounded-full font-medium text-sm hover:bg-gray-800 transition-colors shadow-md whitespace-nowrap">
                                    BOOK CONSULTATION
                              </Link>

                              {/* Hamburger Button */}
                              <button
                                    onClick={() => setIsOpen(!isOpen)}
                                    className="lg:hidden p-2 text-black hover:bg-gray-100 rounded-xl transition-colors"
                              >
                                    {isOpen ? (
                                          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                                <line x1="6" y1="6" x2="18" y2="18"></line>
                                          </svg>
                                    ) : (
                                          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                <line x1="4" y1="12" x2="20" y2="12"></line>
                                                <line x1="4" y1="6" x2="20" y2="6"></line>
                                                <line x1="4" y1="18" x2="20" y2="18"></line>
                                          </svg>
                                    )}
                              </button>
                        </div>

                        {/* MOBILE MENU DROPDOWN */}
                        {isOpen && (
                              <div className="absolute top-full left-0 right-0 mt-4 bg-white rounded-3xl shadow-xl border border-gray-100 p-6 flex flex-col gap-4 lg:hidden z-50 animate-in fade-in slide-in-from-top-4 duration-200">
                                    <Link href="/" onClick={() => setIsOpen(false)} className={`font-medium px-4 py-2 rounded-xl transition-colors ${isActive('/') ? 'bg-gray-100 text-black' : 'text-gray-800 hover:bg-gray-50'}`}>Home</Link>
                                    <Link href="/portfolio" onClick={() => setIsOpen(false)} className={`font-medium px-4 py-2 rounded-xl transition-colors ${isActive('/portfolio') ? 'bg-gray-100 text-black' : 'text-gray-800 hover:bg-gray-50'}`}>Portfolio</Link>

                                    <div className="flex flex-col">
                                          <button
                                                onClick={() => setIsServicesOpen(!isServicesOpen)}
                                                className={`flex items-center justify-between font-medium px-4 py-2 rounded-xl transition-colors w-full text-left ${pathname.startsWith('/services') ? 'bg-gray-100 text-black' : 'text-gray-800 hover:bg-gray-50'}`}
                                          >
                                                Services
                                                <svg
                                                      width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                                                      className={`transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`}
                                                >
                                                      <path d="m6 9 6 6 6-6" />
                                                </svg>
                                          </button>

                                          {isServicesOpen && (
                                                <div className="pl-4 flex flex-col gap-2 border-l-2 border-[#E6D6FF] mt-2 ml-4 animate-in slide-in-from-top-2 duration-200">
                                                      <Link href="/services/residential" onClick={() => setIsOpen(false)} className="text-sm text-gray-500 hover:text-black py-1">Residential Design</Link>
                                                      <Link href="/services/commercial" onClick={() => setIsOpen(false)} className="text-sm text-gray-500 hover:text-black py-1">Commercial Spaces</Link>
                                                      <Link href="/services/3d-rendering" onClick={() => setIsOpen(false)} className="text-sm text-gray-500 hover:text-black py-1">3D Rendering</Link>
                                                      <Link href="/services/consultation" onClick={() => setIsOpen(false)} className="text-sm text-gray-500 hover:text-black py-1">Consultation</Link>
                                                </div>
                                          )}
                                    </div>

                                    <Link href="/testimonials" onClick={() => setIsOpen(false)} className={`font-medium px-4 py-2 rounded-xl transition-colors ${isActive('/testimonials') ? 'bg-gray-100 text-black' : 'text-gray-800 hover:bg-gray-50'}`}>Testimonials</Link>
                                    <Link href="/about" onClick={() => setIsOpen(false)} className={`font-medium px-4 py-2 rounded-xl transition-colors ${isActive('/about') ? 'bg-gray-100 text-black' : 'text-gray-800 hover:bg-gray-50'}`}>About</Link>
                                    <Link href="/contact" onClick={() => setIsOpen(false)} className={`font-medium px-4 py-2 rounded-xl transition-colors ${isActive('/contact') ? 'bg-gray-100 text-black' : 'text-gray-800 hover:bg-gray-50'}`}>Contact</Link>

                                    <Link href="/book" onClick={() => setIsOpen(false)} className="mt-2 w-full text-center bg-black text-white px-6 py-3 rounded-xl font-medium hover:bg-gray-800 transition-colors">
                                          BOOK CONSULTATION
                                    </Link>
                              </div>
                        )}

                  </nav>
            </div>
      );
}