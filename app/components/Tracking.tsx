'use client';

import { motion } from 'framer-motion';
import { ArrowLeftRight } from 'lucide-react';
import Image from 'next/image';

export default function Tracking() {
  return (
    <section className="py-24 bg-white dark:bg-zinc-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-medium text-black dark:text-white mb-6 tracking-tight">
            All set for seamless <br /> transportation
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-xl mx-auto text-sm leading-relaxed">
            We make logistic shipping much and straightforward. Combining good service and technology make everything efficient.
          </p>
        </div>

        {/* Route Visualization */}
        <div className="relative flex flex-col items-center mb-24">
          <div className="relative w-full max-w-2xl px-12">
            {/* Dashed Arc */}
            <svg className="w-full h-32 text-zinc-200 dark:text-zinc-800" viewBox="0 0 400 100" fill="none" preserveAspectRatio="none">
              <path d="M10,90 Q200,-50 390,90" stroke="currentColor" strokeWidth="2" strokeDasharray="6 6" fill="none" />
            </svg>
            
            {/* From/To Labels */}
            <div className="absolute top-24 left-0 text-center">
              <span className="bg-black text-white text-[10px] px-3 py-1 rounded-full uppercase font-bold mb-2 inline-block">From</span>
              <p className="text-xl font-medium text-black dark:text-white">Hongkong</p>
            </div>
            
            <div className="absolute top-24 right-0 text-center">
              <span className="bg-black text-white text-[10px] px-3 py-1 rounded-full uppercase font-bold mb-2 inline-block">To</span>
              <p className="text-xl font-medium text-black dark:text-white">Los Angeles</p>
            </div>

            {/* Center Icon */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-[#FF4500] rounded-full flex items-center justify-center text-white shadow-xl shadow-orange-500/30">
              <ArrowLeftRight className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Shipment Card Section */}
        <div className="relative bg-[#F9C149] rounded-[40px] overflow-hidden flex flex-col md:flex-row items-stretch min-h-[500px]">
             {/* Left content: Tracking Info */}
            <div className="flex-1 p-8 md:p-14 text-black">
                <h3 className="text-2xl font-bold mb-12">Shipment No 88-729534</h3>
                
                <div className="relative pl-12 space-y-12">
                     {/* Vertical dashed line */}
                    <div className="absolute left-[1.1rem] top-2 bottom-2 w-px border-l-2 border-dashed border-black/20" />

                    {/* Step 3 */}
                    <div className="relative">
                        <div className="absolute -left-12 w-9 h-9 bg-[#FF4500] rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg">3</div>
                        <h4 className="font-bold text-lg mb-1">Arrived at Port of Los Angeles</h4>
                        <p className="text-black/60 text-sm mb-1">Los Angeles, CA, USA</p>
                        <p className="text-black/60 text-xs">Shipment waiting for dispatched</p>
                    </div>

                    {/* Step 2 */}
                    <div className="relative">
                        <div className="absolute -left-12 w-9 h-9 bg-white/50 rounded-full flex items-center justify-center text-black/40 font-bold text-sm">2</div>
                        <h4 className="font-bold text-lg mb-1 opacity-60">Reached to Port Jabel Ali</h4>
                        <p className="text-black/60 text-sm mb-1">Dubai, United Arab Emirates</p>
                        <p className="text-black/60 text-xs text-green-700/60 font-medium">Port clearance completed</p>
                    </div>

                     {/* Step 1 */}
                     <div className="relative">
                        <div className="absolute -left-12 w-9 h-9 bg-white/50 rounded-full flex items-center justify-center text-black/40 font-bold text-sm">1</div>
                        <h4 className="font-bold text-lg mb-1 opacity-60">Depart from Tsim Sha Tsui</h4>
                        <p className="text-black/60 text-sm mb-1">Harbour Building, 38 Pier Road, HK</p>
                        <p className="text-black/60 text-xs">9114901075742164800018</p>
                    </div>
                </div>
            </div>

            {/* Right content: Container Image */}
            <div className="flex-1 relative min-h-[300px] md:min-h-auto overflow-hidden">
                <Image 
                    src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070&auto=format&fit=crop"
                    fill
                    className="object-cover object-center scale-110 -rotate-3 hover:rotate-0 transition-transform duration-700"
                    alt="Shipping Container"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#F9C149] via-transparent to-transparent md:block hidden" />
                
                {/* Simulated Floating Text on Container */}
                <div className="absolute bottom-12 right-12 text-white/40 font-bold text-4xl select-none hidden lg:block">uthao</div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/10 font-bold text-8xl select-none rotate-12 hidden lg:block">88-729534</div>
            </div>
        </div>
      </div>
    </section>
  );
}
