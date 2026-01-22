'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Image from 'next/image';

const partners = [
    { name: "FedEx", logo: "https://upload.wikimedia.org/wikipedia/commons/b/b9/FedEx_Corporation_-_Logo.svg" },
    { name: "USPS", logo: "https://upload.wikimedia.org/wikipedia/commons/3/3f/USPS_logo_2021.svg" },
    { name: "TNT", logo: "https://upload.wikimedia.org/wikipedia/commons/b/b8/TNT_Logo.svg" },
    { name: "Bring", logo: "https://upload.wikimedia.org/wikipedia/commons/8/8c/Bring_Norway_Logo.svg" },
    { name: "Singapore Post", logo: "https://upload.wikimedia.org/wikipedia/en/3/30/Singapore_Post_logo.svg" }
];

const personas = [
    { id: 1, x: '20%', y: '40%', size: 50, img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop' },
    { id: 2, x: '75%', y: '35%', size: 40, img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&auto=format&fit=crop' },
    { id: 3, x: '15%', y: '65%', size: 45, img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop' },
    { id: 4, x: '82%', y: '68%', size: 55, img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop' },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white dark:bg-zinc-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-6">
                Testimonial
            </span>
            <h2 className="text-4xl md:text-5xl font-medium text-black dark:text-white max-w-2xl mx-auto leading-tight tracking-tight">
                Customer testimonials for logistics services
            </h2>
        </div>

        {/* Interactive Testimonial Area */}
        <div className="relative min-h-[600px] flex items-center justify-center mb-24">
            {/* World Map Placeholder/SVG */}
            <div className="absolute inset-0 opacity-[0.05] dark:opacity-[0.1] select-none pointer-events-none">
                <Image 
                    src="https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg" 
                    alt="World Map" 
                    fill 
                    className="object-contain filter grayscale"
                />
            </div>

            {/* Floating Avatars */}
            {personas.map((p) => (
                <motion.div
                    key={p.id}
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: p.id * 0.1 }}
                    style={{ left: p.x, top: p.y, width: p.size, height: p.size }}
                    className="absolute rounded-full overflow-hidden border-2 border-white dark:border-zinc-800 shadow-xl hidden md:block"
                >
                    <Image src={p.img} fill alt="User" className="object-cover" />
                </motion.div>
            ))}

            {/* Central Testimonial Card */}
            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative z-10 max-w-xl w-full"
            >
                <div className="bg-white dark:bg-zinc-900 rounded-[32px] p-8 md:p-12 shadow-2xl shadow-black/5 border border-zinc-100 dark:border-zinc-800 text-center">
                    <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-8 border-4 border-zinc-50 dark:border-zinc-800 shadow-lg">
                        <Image 
                            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop" 
                            width={200} 
                            height={200} 
                            alt="Lead User" 
                            className="object-cover"
                        />
                    </div>
                    
                    <p className="text-zinc-700 dark:text-zinc-300 text-lg md:text-xl leading-relaxed mb-8 italic">
                        "We count on Uthao for warehousing and freight forwarding. Their attention to detail and professionalism ensure our goods arrive safely and on schedule—every time."
                    </p>

                    <div className="mb-8">
                        <h4 className="text-xl font-bold text-black dark:text-white">Jane Cooper</h4>
                        <p className="text-zinc-500 text-sm">GlobalRetail Inc.</p>
                    </div>

                    <div className="flex items-center justify-center gap-4">
                        <button className="w-12 h-12 rounded-full border border-orange-500/30 flex items-center justify-center text-orange-500 hover:bg-orange-50 transition-colors">
                            <ArrowLeft className="w-5 h-5" />
                        </button>
                        <button className="w-12 h-12 rounded-full bg-[#FF4500] flex items-center justify-center text-white shadow-lg shadow-orange-500/20 hover:scale-105 transition-transform">
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </motion.div>
        </div>

        {/* Partners */}
        <div className="pt-16 border-t border-zinc-100 dark:border-zinc-900 text-center">
            <p className="text-zinc-400 dark:text-zinc-500 text-sm font-medium mb-12 uppercase tracking-widest">Partners of world leading companies</p>
            <div className="flex flex-wrap items-center justify-center gap-12 md:gap-20 opacity-40 dark:opacity-20 grayscale hover:grayscale-0 transition-all duration-500">
                {partners.map((partner) => (
                    <div key={partner.name} className="h-8 md:h-10 relative w-32 md:w-40">
                         <img 
                            src={partner.logo} 
                            alt={partner.name} 
                            className="h-full w-full object-contain dark:invert"
                         />
                    </div>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
}
