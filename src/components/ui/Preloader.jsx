import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAnimation } from '../../context/AnimationContext';

export default function Preloader() {
  const [count, setCount] = useState(0);
  const { isLoaded, completeLoading } = useAnimation();

  useEffect(() => {
    let currentCount = 0;
    const interval = setInterval(() => {
      currentCount += Math.floor(Math.random() * 4) + 1;
      if (currentCount >= 100) {
        currentCount = 100;
        clearInterval(interval);
        setTimeout(() => {
          completeLoading();
        }, 600);
      }
      setCount(currentCount);
    }, 35);

    return () => clearInterval(interval);
  }, [completeLoading]);

  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          className="fixed inset-0 w-full h-full bg-[#050816] z-[9999] flex flex-col items-center justify-between p-12 overflow-hidden"
          exit={{ 
            clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)",
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
          }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.08)_0%,transparent_70%)] pointer-events-none" />

          <div className="w-full flex justify-between items-center relative z-10">
            <span className="font-display font-bold tracking-wider text-sm text-gray-400">ELITE ACADEMY</span>
            <span className="text-xs text-accent tracking-widest font-mono">INIT_SEQUENCE_2026</span>
          </div>

          <div className="flex flex-col items-center relative z-10">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-display text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-300 to-gray-500"
            >
              NEXUS
            </motion.h2>
            <p className="text-xs text-gray-500 font-sans tracking-widest mt-2 uppercase">Architecting Academic Superstars</p>
          </div>

          <div className="w-full flex justify-between items-end relative z-10 border-t border-white/5 pt-6">
            <div className="max-w-xs">
              <p className="text-xs text-gray-400 font-sans leading-relaxed">
                Loading deep-learning visual assets, physics layout configurations, and curriculum tables.
              </p>
            </div>
            <h1 className="font-display text-7xl md:text-9xl font-light tracking-tighter text-white tabular-nums select-none">
              {count.toString().padStart(3, '0')}<span className="text-xl md:text-3xl text-accent font-sans">%</span>
            </h1>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}