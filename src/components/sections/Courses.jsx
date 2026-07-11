import React, { useState } from 'react';
import { motion } from 'framer-motion';

const coursesData = [
  {
    id: 'jee',
    title: 'NEXUS IIT-JEE Advanced',
    tag: 'INTEGRATED 2-YEAR BATCH',
    description: 'Rigorous physics, calculus, and organic synthesis modeling built for absolute concept mastery in JEE Main & Advanced.',
    features: ['Live Legendary Faculty Classes', 'Daily Advanced Problem Sheets (DPS)', 'Weekly Computer Based Tests (CBT)', 'Personal Rank Booster Modules'],
    gradient: 'from-blue-500 to-cyan-400',
    price: 'Phase I Open'
  },
  {
    id: 'neet',
    title: 'PULSE NEET (Medical)',
    tag: 'PRE-MEDICAL ELITE TRACK',
    description: 'High-definition 3D anatomy projections, exhaustive NCERT breakdown, and speed-accuracy optimization sprints.',
    features: ['NCERT Absolute Line-by-Line Mastery', 'Real-time OMR Simulation Sprints', 'Custom Botany & Zoology Map Vaults', '24/7 Dedicated Doubt Rooms'],
    gradient: 'from-cyan-400 to-emerald-400',
    price: 'Phase I Open'
  },
  {
    id: 'foundation',
    title: 'GENESIS Olympiad Base',
    tag: 'EARLY ADVANTAGE (CLASS 8-10)',
    description: 'Advanced logical reasoning, mathematical foundations, and early exposure to logical problem solving frameworks.',
    features: ['NTSE & Olympiad Structured Path', 'Advanced Conceptual Physics Intro', 'Critical Thinking & IQ Sprints', 'Mental Conditioning Frameworks'],
    gradient: 'from-amber-400 to-orange-500',
    price: 'Admissions Live'
  }
];

export default function Courses() {
  const [activeTab, setActiveTab] = useState('all');

  const filteredCourses = activeTab === 'all' 
    ? coursesData 
    : coursesData.filter(course => course.id === activeTab);

  return (
    <section id="courses" className="w-full py-24 bg-[#030712] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="text-left space-y-4 max-w-2xl">
            <span className="text-xs font-mono tracking-widest text-cyan-400 uppercase px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20">
              ACADEMIC ECOSYSTEM
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-white font-sans tracking-tight">
              Our High-Performance Programs.
            </h2>
            <p className="text-gray-400 font-sans text-sm md:text-base font-light">
              Select your trajectory. Every batch is calibrated scientifically to guarantee rapid mental evolution and structural concept clarity.
            </p>
          </div>

          {/* Luxury Tab Switcher */}
          <div className="flex bg-white/[0.02] border border-white/10 p-1.5 rounded-2xl self-start md:self-auto shadow-inner">
            {['all', 'jee', 'neet', 'foundation'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-xl text-xs font-sans font-bold tracking-wider uppercase transition-all duration-300 ${
                  activeTab === tab 
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {tab === 'all' ? 'Show All' : tab}
              </button>
            ))}
          </div>
        </div>

        {/* Courses Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <motion.div
              layout
              key={course.title}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-3xl bg-white/[0.02] border border-white/10 p-8 flex flex-col justify-between h-[520px] relative overflow-hidden group shadow-2xl"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${course.gradient} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500`} />
              
              <div>
                {/* Header Info */}
                <div className="flex flex-col space-y-2">
                  <span className={`text-[10px] font-mono tracking-widest font-bold bg-clip-text text-transparent bg-gradient-to-r ${course.gradient} uppercase`}>
                    {course.tag}
                  </span>
                  <h3 className="text-2xl font-black text-white font-sans tracking-tight">{course.title}</h3>
                </div>

                {/* Description */}
                <p className="text-gray-400 text-xs font-sans font-light leading-relaxed mt-4">
                  {course.description}
                </p>

                {/* Features Checklist */}
                <ul className="mt-6 space-y-3">
                  {course.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2.5 text-xs text-gray-300 font-sans font-light">
                      <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${course.gradient}`} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Transaction Actions Area */}
              <div className="pt-6 border-t border-white/5 flex flex-col space-y-4">
                <div className="flex justify-between items-baseline">
                  <span className="text-xs text-gray-500 font-mono">ADMISSION STATUS</span>
                  <span className="text-sm font-sans font-bold text-white tracking-wider">{course.price}</span>
                </div>
                
                <button className={`w-full py-3.5 rounded-xl bg-white/5 border border-white/15 hover:border-white/30 text-xs font-sans font-bold tracking-widest text-white transition-all duration-300 uppercase relative group/btn overflow-hidden`}>
                  <span className="relative z-10 flex items-center justify-center gap-1.5">
                    Explore Syllabus Matrix ➔
                  </span>
                  <div className={`absolute inset-0 bg-gradient-to-r ${course.gradient} opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500 z-0`} />
                </button>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}