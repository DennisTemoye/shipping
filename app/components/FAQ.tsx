'use client';

import { motion } from 'framer-motion';

const faqs = [
    {
        id: "1",
        question: "Do you handle international shipments?",
        answer: "Yes, we offer international shipping to a wide range of countries. Please check our shipping policy or contact customer support for specific destination availability."
    },
    {
        id: "2",
        status: "inactive",
        question: "What types of shipping services do you offer?",
        answer: "We provide several shipping options including standard, expedited, and express services. The available options may vary depending on your location and the items ordered."
    },
    {
        id: "3",
        status: "inactive",
        question: "Can I track my shipment?",
        answer: "Absolutely. Once your order is shipped, you will receive a tracking number via email. You can use this to monitor your shipment's progress in real time."
    },
    {
        id: "4",
        status: "inactive",
        question: "How long does delivery take?",
        answer: "Delivery times vary depending on the shipping method and destination. Typically, international orders arrive within 5 to 15 business days. Express options may offer faster delivery."
    }
];

export default function FAQ() {
  return (
    <section className="py-24 bg-white dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
            <span className="inline-block px-4 py-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-6 uppercase tracking-wider">
                FAQs
            </span>
            <h2 className="text-4xl md:text-5xl font-medium text-black dark:text-white max-w-2xl mx-auto leading-tight tracking-tight">
                Questions?<br/>Glad you asked
            </h2>
        </div>

        <div className="max-w-4xl mx-auto space-y-12">
            {faqs.map((faq, index) => (
                <motion.div
                    key={faq.id}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex flex-col md:flex-row gap-8 md:gap-16 items-start border-b border-zinc-100 dark:border-zinc-900 pb-12 last:border-0"
                >
                    <div className="flex items-center gap-6 md:w-1/3 shrink-0">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${faq.id === "1" ? 'bg-[#FF4500] text-white shadow-lg' : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-400'}`}>
                            {faq.id}
                        </div>
                        <h4 className="text-lg font-bold text-black dark:text-white leading-snug">
                            {faq.question}
                        </h4>
                    </div>
                    
                    <div className="md:w-2/3">
                        <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">
                            {faq.answer}
                        </p>
                    </div>
                </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
}
