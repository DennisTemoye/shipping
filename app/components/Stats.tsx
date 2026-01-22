'use client'; 

import { Truck, Star, Smile, Store } from 'lucide-react';
import { motion } from 'framer-motion';

const stats = [
    {
        icon: Truck,
        value: "32k",
        label: "Deliveries",
    },
    {
        icon: Star,
        value: "2.8k",
        label: "Reviews",
    },
    {
        icon: Smile,
        value: "1245",
        label: "Happy Clients",
    },
    {
        icon: Store,
        value: "5875",
        label: "Total Store",
    }
];

export default function Stats() {
  return (
    <section className="py-24 bg-white dark:bg-black overflow-hidden font-sans">
        <div className="max-w-7xl mx-auto px-6 text-center">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="mb-20"
            >
                <span className="inline-block px-4 py-1.5 rounded-full bg-gray-100 dark:bg-zinc-800 text-sm font-medium text-gray-600 dark:text-gray-300 mb-6">
                    Stats
                </span>
                <h2 className="text-4xl md:text-5xl font-normal text-black dark:text-white max-w-2xl mx-auto leading-tight tracking-tight">
                    Tailored solutions for your business requirements
                </h2>
            </motion.div>

            <div className="relative">
                {/* Connecting Line */}
                <div className="hidden md:block absolute top-[2.5rem] left-[12%] right-[12%] h-[1px] bg-gray-200 dark:bg-zinc-800" />
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">
                    {stats.map((stat, index) => (
                        <motion.div 
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="relative flex flex-col items-center"
                        >
                            <div className="relative z-10 w-20 h-20 rounded-full bg-[#FF4500] flex items-center justify-center mb-6 shadow-xl shadow-orange-500/20 text-white transition-transform hover:scale-105 duration-300">
                                <stat.icon className="w-9 h-9" strokeWidth={1.5} />
                            </div>
                            <h3 className="text-5xl font-normal text-black dark:text-white mb-2 tracking-tight">
                                {stat.value}
                            </h3>
                            <p className="text-gray-500 dark:text-gray-400 font-medium">
                                {stat.label}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    </section>
  );
}
