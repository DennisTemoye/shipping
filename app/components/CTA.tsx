'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

export default function CTA() {
  return (
    <section className="px-4 py-12 bg-white dark:bg-zinc-950">
        <div className="relative max-w-7xl mx-auto h-[500px] rounded-[48px] overflow-hidden group">
             <Image 
                src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2069&auto=format&fit=crop"
                fill
                alt="Shipping Container Background"
                className="object-cover transition-transform duration-[2s] group-hover:scale-105"
            />
            {/* Soft Overlay */}
            <div className="absolute inset-0 bg-black/40" />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/20 to-transparent" />

            <div className="relative h-full flex flex-col justify-center px-10 md:px-20 max-w-3xl">
                <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl lg:text-6xl font-medium text-white mb-10 leading-[1.1] tracking-tight"
                >
                    Tailored solutions for your business requirements
                </motion.h2>

                <div className="flex items-center">
                    <button className="bg-[#FF4500] hover:bg-[#FF4500]/90 text-white px-8 py-3.5 rounded-full font-bold text-sm transition-all flex items-center gap-3 cursor-pointer shadow-2xl hover:scale-105">
                        Ship now
                        <span className="bg-white/20 rounded-full p-1 w-6 h-6 flex items-center justify-center">
                            <ArrowRight className="w-4 h-4" />
                        </span>
                    </button>
                </div>
            </div>

            {/* Vertical branding simulation */}
            <div className="absolute bottom-10 right-10 text-white/50 flex flex-col items-end hidden md:flex">
                <span className="text-[120px] font-bold tracking-tighter leading-none select-none">uthao</span>
            </div>
        </div>
    </section>
  );
}
