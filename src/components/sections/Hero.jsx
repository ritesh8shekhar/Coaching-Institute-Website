import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Award, Users, ShieldCheck } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full flex flex-col justify-center items-center px-6 md:px-12 pt-32 pb-16 overflow-hidden">
      {/* Background Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* LEFT COLUMN: Deep Headline & Conversion CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-8 text-left">
          
          {/* Elite Institutional Tag */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-accent text-xs font-sans font-medium tracking-widest uppercase shadow-inner"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-accent" />
            India's Premier Engineering & Medical Academy
          </motion.div>

          {/* Huge Staggered Typography Reveal */}
          <div className="space-y-4">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
              className="font-display text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.05]"
            >
              Build Your Future <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-success">
                With India's Most
              </span> <br />
              Trusted Institute.
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="max-w-xl text-gray-400 font-sans text-base md:text-lg leading-relaxed font-light"
            >
              Empelling JEE, NEET, and Olympiad aspirants with high-definition digital classrooms, personalized 1:1 elite mentorship, and rigorous testing frameworks designed by legendary faculties.
            </motion.p>
          </div>

          {/* Luxury CTA Interaction Matrix */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
          >
            <button className="group relative overflow-hidden px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-accent text-xs font-sans font-bold tracking-widest text-white shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all duration-500 flex items-center justify-center gap-2">
              APPLY FOR ADMISSION <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </button>

            <button className="group px-8 py-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 text-xs font-sans font-bold tracking-widest text-white transition-all duration-300 flex items-center justify-center gap-2 backdrop-blur-sm">
              BOOK FREE DEMO
            </button>

            <button className="group flex items-center justify-center gap-3 text-xs font-sans font-bold tracking-widest text-gray-400 hover:text-white transition-colors duration-300 py-3 px-2">
              <span className="w-9 h-9 rounded-full bg-white/5 border border-white/10 group-hover:bg-primary/20 group-hover:border-primary/40 flex items-center justify-center transition-all duration-300 shadow-inner">
                <Play className="w-3.5 h-3.5 fill-current text-white ml-0.5" />
              </span>
              CAMPUS TOUR
            </button>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: Interactive Glass Metrics Showcase */}
        <div className="lg:col-span-5 relative w-full flex items-center justify-center">
          
          {/* Center Ambient Backlight Aura */}
          <div className="absolute w-[80%] h-[80%] bg-primary/10 rounded-full blur-[80px] pointer-events-none z-0 animate-pulse" />

          {/* Interactive Metric Cards Framework */}
          <div className="relative z-10 w-full grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg">
            
            {/* Card 1: Ranks */}
            <motion.div 
              whileHover={{ y: -6, scale: 1.02 }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="p-6 rounded-luxury-sm bg-surface/40 backdrop-blur-xl border border-white/5 flex flex-col justify-between h-44 shadow-2xl relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-3xl font-black text-white tracking-tight">AIR 1, 4, 9</h3>
                <p className="text-xs text-gray-500 tracking-wider uppercase font-sans mt-1">Consistent Top 10 Ranks</p>
              </div>
            </motion.div>

            {/* Card 2: Faculty */}
            <motion.div 
              whileHover={{ y: -6, scale: 1.02 }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="p-6 rounded-luxury-sm bg-surface/40 backdrop-blur-xl border border-white/5 flex flex-col justify-between h-44 shadow-2xl relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-3xl font-black text-white tracking-tight">25+ Yrs</h3>
                <p className="text-xs text-gray-500 tracking-wider uppercase font-sans mt-1">Average Faculty Experience</p>
              </div>
            </motion.div>

            {/* Card 3: Selections */}
            <motion.div 
              whileHover={{ y: -6, scale: 1.02 }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="p-6 rounded-luxury-sm bg-surface/40 backdrop-blur-xl border border-white/5 flex flex-col justify-between h-44 shadow-2xl relative overflow-hidden group sm:col-span-2"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-success/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="flex justify-between items-start">
                <div className="w-10 h-10 rounded-xl bg-success/10 border border-success/20 flex items-center justify-center text-success">
                  <Award className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono text-success bg-success/10 border border-success/20 px-2.5 py-1 rounded-full tracking-widest">
                  VERIFIED AUDIT
                </span>
              </div>
              <div>
                <h3 className="font-display text-4xl font-black text-white tracking-tight">12,450+ Selections</h3>
                <p className="text-xs text-gray-500 tracking-wider uppercase font-sans mt-1">IIT JEE & NEET Success Stories since inception</p>
              </div>
            </motion.div>

          </div>
        </div>

      </div>
    </section>
  );
}