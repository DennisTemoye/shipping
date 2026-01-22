'use client';

import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin, Send } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-zinc-950 pt-24 pb-12 border-t border-zinc-100 dark:border-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="space-y-6">
            <span className="text-3xl font-bold text-black dark:text-white tracking-tighter">uthao</span>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed max-w-xs">
              Streamlining global logistics with cutting-edge technology and reliable shipping solutions. Ready to move your business forward.
            </p>
            <div className="flex items-center gap-4">
              <Link href="#" className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:bg-[#FF4500] hover:text-white transition-all">
                <Linkedin className="w-4 h-4" />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:bg-[#FF4500] hover:text-white transition-all">
                <Twitter className="w-4 h-4" />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:bg-[#FF4500] hover:text-white transition-all">
                <Instagram className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-black dark:text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'Services', 'Resources', 'About Us', 'Careers'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-zinc-500 dark:text-zinc-400 text-sm hover:text-[#FF4500] dark:hover:text-orange-500 transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-black dark:text-white font-bold mb-6">Our Services</h4>
            <ul className="space-y-4">
              {['Ocean Cargo', 'Air Freight', 'Warehouse', 'Customs Clearance', 'Local Delivery'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-zinc-500 dark:text-zinc-400 text-sm hover:text-[#FF4500] dark:hover:text-orange-500 transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-black dark:text-white font-bold mb-6">Newsletter</h4>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-6 leading-relaxed">
              Subscribe to get latest updates and shipping news.
            </p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Your email address"
                className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-full py-3 px-6 text-sm focus:outline-none focus:border-orange-500 transition-colors"
              />
              <button className="absolute right-1.5 top-1.5 bg-[#FF4500] text-white p-2 rounded-full hover:scale-105 transition-transform shadow-lg shadow-orange-500/20">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-zinc-100 dark:border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-zinc-400 text-xs">
            © 2026 Uthao Logistics. All rights reserved by AntiGravity.
          </p>
          <div className="flex items-center gap-8">
            <Link href="#" className="text-zinc-400 text-xs hover:text-black dark:hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-zinc-400 text-xs hover:text-black dark:hover:text-white transition-colors">Terms of Service</Link>
            <Link href="#" className="text-zinc-400 text-xs hover:text-black dark:hover:text-white transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
