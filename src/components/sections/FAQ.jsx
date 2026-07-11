import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const faqData = [
  {
    question: "What is the student-to-mentor ratio in the elite batches?",
    answer: "To maintain absolute premium quality, every micro-batch is capped at a strict student-to-mentor ratio. This guarantees that your dedicated ex-IITian or senior medical scholar reviews your tracking matrix every 48 hours."
  },
  {
    question: "Can a student shift between JEE and NEET tracks midway?",
    answer: "Yes. During Phase 01 (Foundation Blueprint), the conceptual core overlap is managed symmetrically. Track migration is permitted after a thorough review by our academic board within the first 45 days."
  },
  {
    question: "How are national-level mock test analytics shared with parents?",
    answer: "Every Sunday after the Computer Based Test (CBT) concludes, an automated deep-learning report is dispatched to the parent portal. It includes sub-topic error analysis, speed-to-accuracy ratios, and predictive rank metrics."
  },
  {
    question: "Is there a hybrid model option available if a student falls sick?",
    answer: "Absolutely. Every high-definition digital lecture is archived instantly into our secure cloud vault with 4K multi-angle visual capture, ensuring zero academic gap if a student faces medical emergencies."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="faq" className="w-full py-24 bg-[#030712] relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-xs font-mono tracking-widest text-amber-400 uppercase px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20">
            RESOLVING DOUBTS
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white font-sans tracking-tight">
            Frequently Asked Queries.
          </h2>
          <p className="text-gray-400 font-sans text-sm md:text-base font-light">
            Got questions before onboarding? We believe in absolute functional transparency. Here is everything you need to know.
          </p>
        </div>

        {/* Accordion Stack */}
        <div className="space-y-4">
          {faqData.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx} 
                className="rounded-2xl bg-white/[0.02] border border-white/10 overflow-hidden transition-colors duration-300 hover:border-white/20"
              >
                {/* Trigger Button */}
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-6 text-left flex justify-between items-center gap-4 text-white font-sans font-bold text-sm md:text-base selection:bg-transparent"
                >
                  <span>{item.question}</span>
                  <motion.span 
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="text-gray-400 text-xl font-light font-mono shrink-0 select-none"
                  >
                    +
                  </motion.span>
                </button>

                {/* Animated Collapsible Answer */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="px-6 pb-6 pt-0 text-gray-400 text-xs md:text-sm font-sans font-light leading-relaxed border-t border-white/5 bg-white/[0.01]">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}