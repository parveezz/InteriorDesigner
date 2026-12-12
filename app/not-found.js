import Link from 'next/link';
import React from 'react';

export default function NotFound() {
      return (
            // Main container with the light brinjal background
            <div className="min-h-screen bg-[#E6D6FF] flex flex-col items-center justify-center px-4 relative overflow-hidden">

                  {/* Decorative background shapes (optional, gives it a premium design feel) */}
                  <div className="absolute top-10 left-10 w-32 h-32 bg-white opacity-20 rounded-full blur-2xl"></div>
                  <div className="absolute bottom-10 right-10 w-48 h-48 bg-white opacity-20 rounded-full blur-2xl"></div>

                  {/* The White Floating Card */}
                  <div className="bg-white w-full max-w-2xl mx-auto rounded-[2rem] p-10 md:p-16 flex flex-col items-center text-center shadow-lg relative z-10">

                        {/* A modern chair/furniture icon to match the interior design theme */}
                        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-black mb-6">
                              <path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3" />
                              <path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H7v-2a2 2 0 0 0-4 0Z" />
                              <path d="M5 18v2" />
                              <path d="M19 18v2" />
                        </svg>

                        {/* Huge 404 */}
                        <h1 className="text-7xl md:text-9xl font-extrabold text-black tracking-tighter mb-4">
                              404
                        </h1>

                        {/* Message */}
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                              Room Not Found
                        </h2>
                        <p className="text-gray-600 text-lg mb-10 max-w-md">
                              Looks like the space you are trying to design doesn't exist. Let's get you back to the drawing board.
                        </p>

                        {/* Button back to home */}
                        <Link
                              href="/"
                              className="bg-black text-white px-8 py-4 rounded-full font-medium text-lg hover:bg-gray-800 hover:scale-105 transition-all shadow-md flex items-center gap-2"
                        >
                              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="m15 18-6-6 6-6" />
                              </svg>
                              Back to Homepage
                        </Link>

                  </div>
            </div>
      );
}