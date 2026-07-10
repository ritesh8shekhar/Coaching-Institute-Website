import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Award, Users, ShieldCheck } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full flex flex-col justify-center items-center px-6 md:px-12 pt-36 pb-20 overflow-hidden bg-[#030712]">
      {/* Precision Tech Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:45px_45px] pointer-events-none z-0" />
      
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
        
        {/* LEFT COLUMN: Clean High-Converting Typography Zone */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-8 text-left">
          
          {/* Institutional Verification Tag */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/10 text-blue-400 text-xs font-mono tracking-widest uppercase shadow-2xl select-none"
          >
            <ShieldCheck className="w-4 h-4 text-blue-400" />
            India's Premier Engineering & Medical Academy
          </motion.div>

          {/* Staggered Title Engine with strict line heights */}
          <div className="space-y-6 w-full">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
              className="font-sans text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.1]"
            >
              Build Your Future <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400">
                With India's Most
              </span> <br />
              Trusted Institute.
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="max-w-xl text-gray-400 font-sans text-sm md:text-base leading-relaxed font-light pt-2"
            >
              Empowering JEE, NEET, and Olympiad aspirants with high-definition digital classrooms, personalized 1:1 elite mentorship, and rigorous testing frameworks designed by legendary faculties.
            </motion.p>
          </div>

          {/* Interactive Action Hub (Buttons Matrix) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4"
          >
            <button className="group relative overflow-hidden px-7 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-xs font-sans font-bold tracking-widest text-white shadow-xl shadow-blue-600/20 hover:shadow-blue-600/40 transition-all duration-500 flex items-center justify-center gap-2">
              APPLY FOR ADMISSION <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </button>

            <button className="group px-7 py-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 text-xs font-sans font-bold tracking-widest text-white transition-all duration-300 flex items-center justify-center gap-2 backdrop-blur-sm">
              BOOK FREE DEMO
            </button>

            <button className="group flex items-center justify-center gap-3 text-xs font-sans font-bold tracking-widest text-gray-400 hover:text-white transition-colors duration-300 py-3 px-2">
              <span className="w-9 h-9 rounded-full bg-white/5 border border-white/10 group-hover:bg-blue-600/20 group-hover:border-blue-500/40 flex items-center justify-center transition-all duration-300 shadow-inner">
                <Play className="w-3.5 h-3.5 fill-current text-white ml-0.5" />
              </span>
              CAMPUS TOUR
            </button>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: Glassmorphic Core Metrics Matrix */}
        <div className="lg:col-span-5 relative w-full flex items-center justify-center mt-12 lg:mt-0">
          <div className="absolute w-[80%] h-[80%] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none z-0" />

          <div className="relative z-10 w-full grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg">
            
            {/* Card 1: Ranks */}
            <motion.div 
              whileHover={{ y: -6, scale: 1.02 }}
              className="p-6 rounded-2xl bg-white/[0.02] backdrop-blur-xl border border-white/10 flex flex-col justify-between h-44 shadow-2xl relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight">AIR 1, 4, 9</h3>
                <p className="text-[10px] text-gray-400 tracking-wider uppercase font-medium mt-1">Consistent Top 10 Ranks</p>
              </div>
            </motion.div>

            {/* Card 2: Faculty */}
            <motion.div 
              whileHover={{ y: -6, scale: 1.02 }}
              className="p-6 rounded-2xl bg-white/[0.02] backdrop-blur-xl border border-white/10 flex flex-col justify-between h-44 shadow-2xl relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight">25+ Yrs</h3>
                <p className="text-[10px] text-gray-400 tracking-wider uppercase font-medium mt-1">Average Faculty Experience</p>
              </div>
            </motion.div>

            {/* Card 3: Selections */}
            <motion.div 
              whileHover={{ y: -6, scale: 1.02 }}
              className="p-6 rounded-2xl bg-white/[0.02] backdrop-blur-xl border border-white/10 flex flex-col justify-between h-44 shadow-2xl relative overflow-hidden group sm:col-span-2"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="flex justify-between items-start">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <Award className="w-5 h-5" />
                </div>
                <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full tracking-widest">
                  VERIFIED AUDIT
                </span>
              </div>
              <div>
                <h3 className="text-3xl md:text-4xl font-black text-white tracking-tight">12,450+ Selections</h3>
                <p className="text-[10px] text-gray-400 tracking-wider uppercase font-medium mt-1">IIT JEE & NEET Success Stories</p>
              </div>
            </motion.div>

          </div>
        </div>

      </div>
    </section>
  );
}