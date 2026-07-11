import React from 'react';
import { motion } from 'framer-motion';

const timelineData = [
  {
    phase: "PHASE 01",
    title: "Core Foundation Blueprint",
    duration: "Months 1 - 4",
    description: "Deep dive into vector calculus, Newtonian mechanics, chemical bonding, and fundamental cell structures. We focus on building base intuition over rote formulas.",
    accent: "from-blue-500 to-cyan-400"
  },
  {
    phase: "PHASE 02",
    title: "Advanced Synergistic Sprints",
    duration: "Months 5 - 9",
    description: "Transitioning into high-level electrodynamics, organic synthesis mechanisms, and complex algebra models. Introduction to weekly real-time CBT mock tests.",
    accent: "from-cyan-400 to-emerald-400"
  },
  {
    phase: "PHASE 03",
    title: "National Mock Rank Calibrations",
    duration: "Months 10 - 12",
    description: "Complete syllabus lock. 100% focus shifts to daily past-year analysis papers, predictive test models, and personalized 1:1 error matrix fixing with mentors.",
    accent: "from-amber-400 to-orange-500"
  }
];

export default function Timeline() {
  return (
    <section id="timeline" className="w-full py-24 bg-[#030712] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-xs font-mono tracking-widest text-blue-400 uppercase px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
            THE STRATEGIC ROADMAP
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white font-sans tracking-tight">
            Your Structured Path to AIR 1.
          </h2>
          <p className="text-gray-400 font-sans text-sm md:text-base font-light">
            No guessing games, no random schedules. We manage every hour of the academic calendar with predictable milestone tracking.
          </p>
        </div>

        {/* Timeline Engine Layout */}
        <div className="relative max-w-4xl mx-auto">
          {/* Central Vertical Connector Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-white/10 transform md:-translate-x-1/2 z-0" />

          {/* Timeline Node Repeater */}
          <div className="space-y-16">
            {timelineData.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div key={idx} className={`relative flex flex-col md:flex-row items-start md:items-center w-full ${isEven ? 'md:flex-row-reverse' : ''}`}>
                  
                  {/* Central Node Dot Indicator */}
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-[#030712] border-2 border-white transform -translate-x-[5px] md:-translate-x-1/2 z-20 shadow-[0_0_10px_rgba(255,255,255,0.5)] group-hover:scale-125 transition-transform duration-300" />

                  {/* Spacer Column for Desktop Balanced Grid */}
                  <div className="w-full md:w-1/2 hidden md:block" />

                  {/* Interactive Content Card */}
                  <motion.div 
                    whileHover={{ scale: 1.01, y: -2 }}
                    className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8 z-10"
                  >
                    <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-colors duration-300 relative overflow-hidden group shadow-xl">
                      <div className={`absolute inset-0 bg-gradient-to-br ${item.accent} opacity-0 group-hover:opacity-[0.02] transition-opacity duration-500`} />
                      
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                        <span className={`text-[10px] font-mono tracking-widest font-bold bg-clip-text text-transparent bg-gradient-to-r ${item.accent}`}>
                          {item.phase}
                        </span>
                        <span className="text-xs text-gray-500 font-mono tracking-wider">{item.duration}</span>
                      </div>
                      
                      <h3 className="text-xl font-bold text-white font-sans tracking-tight mb-2">
                        {item.title}
                      </h3>
                      
                      <p className="text-gray-400 text-xs font-sans font-light leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}