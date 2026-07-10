import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Sparkles, BookOpen, Clock, Target, Shield } from 'lucide-react';

export default function WhyChooseUs() {
  return (
    <section id="bento-why" className="w-full py-24 bg-[#030712] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-mono tracking-widest text-blue-500 uppercase px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
            ELITE PEDAGOGY
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white font-sans tracking-tight">
            Engineered for Top 100 Ranks.
          </h2>
          <p className="text-gray-400 font-sans text-sm md:text-base font-light">
            We don't just teach. We decode exam physics, optimize mental conditioning, and curate individual student trajectories.
          </p>
        </div>

        {/* Dynamic Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[220px]">
          
          {/* Card 1: Large Feature (Double row & Double column on medium screens) */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="md:col-span-2 md:row-span-2 rounded-3xl bg-white/[0.02] border border-white/10 p-8 flex flex-col justify-between relative overflow-hidden group shadow-2xl"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute right-[-10%] bottom-[-10%] w-64 h-64 rounded-full bg-blue-500/5 blur-[60px] pointer-events-none" />
            
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
              <Brain className="w-6 h-6" />
            </div>
            
            <div className="space-y-3 max-w-xl">
              <span className="text-[10px] font-mono tracking-widest text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2.5 py-1 rounded-full uppercase">
                AI Diagnostics
              </span>
              <h3 className="text-2xl font-bold text-white font-sans">Adaptive Testing & Real-time Weakness Mapping</h3>
              <p className="text-gray-400 text-sm font-sans font-light leading-relaxed">
                Our proprietary learning analytics engine catches conceptual blindspots down to the exact sub-topic subcategory, altering mock test difficulties to systematically repair weak areas.
              </p>
            </div>
          </motion.div>

          {/* Card 2: Medium Vertical (Single column, double row) */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="md:row-span-2 rounded-3xl bg-white/[0.02] border border-white/10 p-8 flex flex-col justify-between relative overflow-hidden group shadow-2xl"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
              <Target className="w-6 h-6" />
            </div>
            
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white font-sans">1:1 Elite Mentorship Vault</h3>
              <p className="text-gray-400 text-xs font-sans font-light leading-relaxed">
                Direct, unrestricted access to ex-IITians and senior medical scholars for real-time doubt clearing, customized daily micro-schedules, and strategic performance calibrations.
              </p>
              <div className="pt-2 border-t border-white/5 flex flex-col gap-2">
                <div className="flex justify-between text-[11px] text-gray-500 font-mono"><span>RESPONSE TIME</span> <span className="text-cyan-400">&lt; 12 MINS</span></div>
                <div className="flex justify-between text-[11px] text-gray-500 font-mono"><span>WEEKLY SYNC-UPS</span> <span className="text-cyan-400">2 MANDATORY</span></div>
              </div>
            </div>
          </motion.div>

          {/* Card 3: Standard Box (Single col, single row) */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="rounded-3xl bg-white/[0.02] border border-white/10 p-6 flex flex-col justify-between relative overflow-hidden group shadow-2xl"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="flex justify-between items-center">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <BookOpen className="w-5 h-5" />
              </div>
            </div>
            <div>
              <h4 className="text-lg font-bold text-white font-sans">Premium Modules</h4>
              <p className="text-gray-400 text-xs font-sans font-light mt-1">Curated reference material with absolute clarity on advanced applications.</p>
            </div>
          </motion.div>

          {/* Card 4: Standard Box (Single col, single row) */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="rounded-3xl bg-white/[0.02] border border-white/10 p-6 flex flex-col justify-between relative overflow-hidden group shadow-2xl"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white font-sans">24/7 Digital Library</h4>
              <p className="text-gray-400 text-xs font-sans font-light mt-1">Archived interactive visual solutions for every critical engineering problem sheet.</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}