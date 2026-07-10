import React from 'react';

const statsData = [
  { value: "15,000+", label: "TOTAL SELECTIONS", color: "from-blue-500 to-cyan-400" },
  { value: "180+", label: "FACULTY EXPERTS", color: "from-cyan-400 to-emerald-400" },
  { value: "99.4%", label: "SUCCESS RATIO", color: "from-emerald-400 to-blue-500" },
  { value: "42", label: "ALL INDIA RANKS", color: "from-amber-400 to-orange-500" }
];

export default function LiveStats() {
  return (
    <section id="livestats" className="w-full py-24 relative overflow-hidden bg-[#030712]">
      {/* Absolute Neon Divider Line */}
      <div className="absolute top-0 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {statsData.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center text-center space-y-3 group">
              <h2 className="text-4xl md:text-6xl font-black tracking-tight text-white tabular-nums">
                <span className={`bg-clip-text text-transparent bg-gradient-to-r ${stat.color}`}>
                  {stat.value}
                </span>
              </h2>
              <p className="text-[10px] md:text-xs font-sans font-bold tracking-widest text-gray-500 group-hover:text-gray-300 transition-colors duration-300 uppercase">
                {stat.label}
              </p>
              <div className={`w-8 h-[2px] bg-gradient-to-r ${stat.color} rounded-full transform scale-x-70 group-hover:scale-x-125 transition-transform duration-500`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}