import Image from 'next/image';

export default function AboutSection() {
      return (
            <section className="py-24 px-4 md:px-12 lg:px-20 bg-white relative z-10">
                  {/* 
        Layout: Text on Left, Image on Right. 
        md:flex-row-reverse puts the second child (Image) on the right side.
        items-center keeps them perfectly aligned vertically.
      */}
                  <div className="max-w-[1100px] mx-auto flex flex-col md:flex-row-reverse items-center gap-12 md:gap-20">

                        {/* RIGHT SIDE: Image */}
                        {/* Reduced max-width to shrink it and prevent it from being tall */}
                        <div className="w-full md:w-1/2 flex justify-center md:justify-end">
                              <div className="relative w-full max-w-[450px] aspect-[4/3] rounded-2xl overflow-hidden shadow-sm">
                                    <Image
                                          src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop"
                                          alt="S.S Interiors Founder"
                                          fill
                                          className="object-cover"
                                    />
                              </div>
                        </div>

                        {/* LEFT SIDE: Text & Signature */}
                        <div className="w-full md:w-1/2 flex flex-col justify-center">

                              <p className="text-xl md:text-[22px] text-gray-900 leading-relaxed mb-6">
                                    S.S Interiors is on a mission to help homeowners and businesses fall in love with their spaces again.
                              </p>

                              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                                    We do this by first deeply understanding how you live and work. Then, we use that insight to craft bespoke, functional environments that perfectly match your lifestyle.
                              </p>

                              <p className="text-lg text-gray-600 leading-relaxed mb-10">
                                    The results are incredible – clients working with our studio are experiencing completely transformed spaces that elevate their everyday lives.
                              </p>

                              {/* Signature Area */}
                              <div>
                                    <h3 className="text-5xl text-gray-800 mb-2 italic" style={{ fontFamily: 'Brush Script MT, cursive' }}>
                                          S.S
                                    </h3>
                                    <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold">
                                          Founder & Lead Designer @ S.S Interiors
                                    </p>
                              </div>

                        </div>

                  </div>
            </section>
      );
}