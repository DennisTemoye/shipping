'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';
import Navbar from './Navbar';
import { motion } from 'framer-motion';
import VideoModal from './VideoModal';

export default function Hero() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <div className="relative w-full h-[95vh] min-h-[700px] p-4 bg-white dark:bg-black">
        {/* Main Hero Container with rounded corners */}
        <div className="relative w-full h-full rounded-[40px] overflow-hidden shadow-2xl">
            {/* Background Image */}
            <Image 
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop"
                fill
                alt="Shipping Container"
                className="object-cover"
                priority
            />
            {/* Overlay Gradient - adjusted to match the likely design's legibility */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/30" />
            
            {/* Navigation */}
            <Navbar />

            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-16 max-w-7xl mx-auto mt-16">
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-2xl"
                >
                    <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-medium text-white leading-[1.05] tracking-tight mb-10">
                        Ready to <br/> streamline your <br/> shipping game?
                    </h1>
                    
                    <button className="group border border-white/40 text-white px-8 py-3.5 rounded-full hover:bg-white hover:text-black transition-all font-medium backdrop-blur-sm flex items-center gap-2">
                        Lean More
                        <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                    </button>
                </motion.div>
            </div>

            {/* Feature Card / Video Trigger */}
            <motion.div 
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                className="absolute bottom-8 right-8 md:bottom-12 md:right-12 bg-[#8B4513]/40 backdrop-blur-xl border border-white/10 rounded-2xl p-2 pr-4 flex items-center gap-6 max-w-sm shadow-2xl"
            >
                 <div className="flex flex-col text-white pl-4 min-w-[100px]">
                    <span className="text-xs text-white/70 mb-1 font-mono">01<span className="text-white/40">/03</span></span>
                    <span className="text-xl font-medium leading-tight">See how we<br/>work.</span>
                </div>
                <div 
                    onClick={() => setIsVideoOpen(true)}
                    className="relative w-36 h-24 rounded-lg overflow-hidden shadow-lg group cursor-pointer border border-white/10"
                >
                    <Image 
                        src="https://images.unsplash.com/photo-1566576912906-600aceeb7aef?q=80&w=1000&auto=format&fit=crop" 
                        fill
                        alt="Video Thumbnail"
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors">
                        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center pl-1 shadow-lg transition-transform group-hover:scale-110">
                            <Play className="w-4 h-4 text-black fill-black" />
                        </div>
                    </div>
                </div>
            </motion.div>
        
            {/* Branding on Container (Vertical text on the right) */}
            <div className="absolute top-1/2 -right-4 md:-right-8 transform -translate-y-1/2 rotate-90 select-none hidden lg:block">
                <span className="text-[120px] font-bold text-white/10 uppercase tracking-[20px]">uthao</span>
            </div>
            
            <div className="absolute bottom-20 right-40 opacity-20 rotate-90 hidden xl:block">
                <span className="text-4xl font-mono text-white tracking-[10px]">5302987</span>
            </div>
        </div>

        <VideoModal 
            isOpen={isVideoOpen} 
            onClose={() => setIsVideoOpen(false)} 
            videoUrl="https://www.youtube.com/embed/Yysw5uq2ELQ"
        />
    </div>
  );
}
