import Link from 'next/link';
import Image from 'next/image';

export default function FeaturedProjects() {
      const projects = [
            { title: "The Manhattan Loft", category: "Residential", img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1000&auto=format&fit=crop" },
            { title: "Lumina Offices", category: "Commercial", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000&auto=format&fit=crop" },
            { title: "Cozy Corner Cafe", category: "Hospitality", img: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1000&auto=format&fit=crop" },
      ];

      return (
            <section className="py-24 px-4 md:px-8 bg-white relative z-10">
                  <div className="max-w-[1200px] mx-auto">
                        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                              <div>
                                    <h2 className="text-4xl font-bold tracking-tight text-gray-900 mb-4">Recent Projects</h2>
                                    <p className="text-gray-500 text-lg">A glimpse into the spaces we've transformed.</p>
                              </div>
                              <Link href="/portfolio" className="text-black font-bold border-b-2 border-black pb-1 hover:text-gray-600 transition-colors mt-4 md:mt-0">
                                    View Full Portfolio
                              </Link>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                              {projects.map((project, i) => (
                                    <Link href="/portfolio" key={i} className="group relative rounded-[2rem] overflow-hidden aspect-[4/5] block">
                                          <Image src={project.img} alt={project.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80"></div>
                                          <div className="absolute bottom-6 left-6 right-6">
                                                <p className="text-sm font-bold text-[#E6D6FF] uppercase tracking-wider mb-1">{project.category}</p>
                                                <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                                          </div>
                                    </Link>
                              ))}
                        </div>
                  </div>
            </section>
      );
}