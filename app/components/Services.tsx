'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Image from 'next/image';

const services = [
    {
        id: "01",
        title: "Ocean cargo",
        image: "https://images.unsplash.com/photo-1688786063751-a91b041b7821?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: "02",
        title: "Air cargo",
        image: "https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: "03",
        title: "Container cargo",
        image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: "04",
        title: "Rail transport",
        image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?q=80&w=2168&auto=format&fit=crop"
    }
];

export default function Services() {
  return (
    <section className="py-24 bg-[#0A0A0A] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-sm font-medium text-white/70 mb-6 backdrop-blur-sm border border-white/5">
                Services
            </span>
            <h2 className="text-4xl md:text-5xl font-medium text-white max-w-2xl mx-auto leading-tight tracking-tight">
                Tailored solutions for your business requirements
            </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {services.map((service, index) => (
                <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group relative h-[450px] rounded-[32px] overflow-hidden flex flex-col justify-end p-8 border border-white/10 hover:border-white/20 transition-all cursor-pointer"
                >
                    <Image 
                        src={service.image} 
                        fill 
                        alt={service.title} 
                        className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
                    
                    <div className="relative z-10">
                        <span className="block text-white/50 text-xs font-mono mb-2">/{service.id}</span>
                        <h3 className="text-2xl font-medium text-white group-hover:translate-x-1 transition-transform">{service.title}</h3>
                    </div>
                </motion.div>
            ))}
        </div>

        {/* Custom Slider Indicator and Buttons */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-8">
             <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
                <ArrowLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4 bg-white/5 px-6 py-3 rounded-full border border-white/10">
                <span className="text-orange-500 font-mono text-sm border-b-2 border-orange-500 pb-1">01</span>
                <div className="w-24 h-[2px] bg-white/10 relative">
                     <div className="absolute left-0 top-0 h-full w-1/3 bg-orange-500" />
                </div>
                <span className="text-white/40 font-mono text-sm">02</span>
                <span className="text-white/40 font-mono text-sm">03</span>
            </div>

            <button className="w-12 h-12 rounded-full bg-[#FF4500] flex items-center justify-center text-white shadow-lg shadow-orange-500/20 hover:scale-110 transition-transform">
                <ArrowRight className="w-5 h-5" />
            </button>
        </div>
      </div>
    </section>
  );
}
