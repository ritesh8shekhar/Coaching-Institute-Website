import React from 'react';
import { motion } from 'framer-motion';

const facultyData = [
  {
    name: "Prof. Rakesh Sharma",
    role: "Head of Physics Matrix",
    credentials: "Ex-IIT Kharagpur (B.Tech)",
    milestone: "Trained 4+ AIR 1 Ranks",
    accent: "from-blue-500 to-cyan-400",
    emoji: "👨‍🏫"
  },
  {
    name: "Dr. Ananya Verma",
    role: "Chief Dean of Bio Sciences",
    credentials: "AIIMS New Delhi (MD Gold Medalist)",
    milestone: "20+ Years Medical Pedagogy",
    accent: "from-cyan-400 to-emerald-400",
    emoji: "👩‍⚕️"
  },
  {
    name: "Prof. Vikram Malhotra",
    role: "Senior HOD Organic Chemistry",
    credentials: "Ph.D. Organic Synthesis (IISc)",
    milestone: "Author of 3 National Journals",
    accent: "from-amber-400 to-orange-500",
    emoji: "🔬"
  }
];

export default function Faculty() {
  return (
    <section id="faculty" className="w-full py-24 bg-[#030712] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-xs font-mono tracking-widest text-emerald-400 uppercase px-3 py-1 rounded-full bg-emerald-400/10 border border-emerald-400/20">
            INTELLECTUAL CAPITAL
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white font-sans tracking-tight">
            Learn From Legendary Thinkers.
          </h2>
          <p className="text-gray-400 font-sans text-sm md:text-base font-light">
            We don't recruit teachers. We house absolute subject masters who have authored national-level frameworks and carved top single-digit ranks.
          </p>
        </div>

        {/* Faculty Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {facultyData.map((prof, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-3xl bg-white/[0.02] border border-white/10 p-8 flex flex-col items-center text-center relative overflow-hidden group shadow-2xl"
            >
              {/* Dynamic Color Blur Aura behind each face */}
              <div className={`absolute -top-12 w-32 h-32 rounded-full bg-gradient-to-br ${prof.accent} opacity-5 group-hover:opacity-20 blur-2xl transition-all duration-500`} />
              
              {/* Premium Avatar Placeholder using Avatar Token Emojis */}
              <div className="w-24 h-24 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-4xl mb-6 shadow-inner relative group-hover:scale-105 transition-transform duration-500">
                {prof.emoji}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-tr ${prof.accent} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
              </div>

              {/* Title Identity Stack */}
              <div className="space-y-2">
                <span className={`text-[10px] font-mono tracking-widest font-bold px-2.5 py-1 rounded-full bg-white/5 border border-white/10 uppercase`}>
                  {prof.credentials}
                </span>
                <h3 className="text-2xl font-bold text-white font-sans mt-3">{prof.name}</h3>
                <p className="text-gray-400 text-xs font-sans tracking-wide font-medium">{prof.role}</p>
              </div>

              {/* Divider Line */}
              <div className="w-12 h-[1px] bg-white/15 my-6" />

              {/* Pedagogy Track Record Label */}
              <p className={`text-xs font-sans font-semibold bg-clip-text text-transparent bg-gradient-to-r ${prof.accent} tracking-wider uppercase`}>
                {prof.milestone}
              </p>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}