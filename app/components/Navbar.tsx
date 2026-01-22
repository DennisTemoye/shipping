import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 max-w-7xl mx-auto w-full">
      {/* Logo */}
      <div className="flex items-center gap-2">
         {/* Simple text logo to match "ythao" */}
        <span className="text-3xl font-bold text-white tracking-tighter">uthao</span>
      </div>
      
      {/* Center Nav - Glassmorphism (Desktop) */}
      <div className="hidden lg:flex items-center gap-6 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/10 shadow-lg">
        <Link href="/" className="text-sm font-medium text-white hover:text-orange-500 transition-colors">
          Home
        </Link>
        <Link href="#" className="text-sm font-medium text-white/90 hover:text-white transition-colors flex items-center gap-1 group">
          Services <ChevronDown className="w-3 h-3 group-hover:rotate-180 transition-transform" />
        </Link>
        <Link href="#" className="text-sm font-medium text-white/90 hover:text-white transition-colors flex items-center gap-1 group">
          Resources <ChevronDown className="w-3 h-3 group-hover:rotate-180 transition-transform" />
        </Link>
        <Link href="#" className="text-sm font-medium text-white/90 hover:text-white transition-colors">
          About
        </Link>
        <Link href="#" className="text-sm font-medium text-white/90 hover:text-white transition-colors">
          Career
        </Link>
      </div>

      {/* Right side (Desktop & Mobile) */}
      <div className="flex items-center gap-4">
        <button className="hidden sm:flex bg-[#FF4500] hover:bg-[#FF4500]/90 text-white px-5 py-2.5 rounded-full font-medium text-sm transition-all items-center gap-2 cursor-pointer shadow-lg hover:shadow-orange-500/20">
          Contact Us
          <span className="bg-white/20 rounded-full p-1 w-5 h-5 flex items-center justify-center">
            <ArrowRight className="w-3 h-3" />
          </span>
        </button>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-white p-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-24 left-6 right-6 bg-black/90 backdrop-blur-2xl rounded-3xl p-8 border border-white/10 flex flex-col gap-6 lg:hidden z-50 shadow-2xl"
          >
            {['Home', 'Services', 'Resources', 'About', 'Career'].map((item) => (
              <Link 
                key={item} 
                href="#" 
                className="text-2xl font-medium text-white hover:text-orange-500 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </Link>
            ))}
            <button className="bg-[#FF4500] text-white px-5 py-4 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-2 mt-4">
              Contact Us
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
