import React from 'react';
import SmoothScroll from './components/layout/SmoothScroll';
import CustomCursor from './animations/CustomCursor';
import Preloader from './components/ui/Preloader';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import LiveStats from './components/sections/LiveStats';
import WhyChooseUs from './components/sections/WhyChooseUs';
import Courses from './components/sections/Courses';
import Faculty from './components/sections/Faculty';
import Timeline from './components/sections/Timeline';
import FAQ from './components/sections/FAQ';
import { AnimationProvider } from './context/AnimationContext';

function App() {
  return (
    <AnimationProvider>
      <Preloader />
      <SmoothScroll>
        <CustomCursor />
        <Navbar />
        
        <div className="relative min-h-screen w-full bg-[#030712] overflow-hidden selection:bg-blue-500/30 selection:text-cyan-400">
          {/* Global Premium Background Mesh Glows */}
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
            <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-blue-600/10 blur-[140px]" />
            <div className="absolute bottom-[20%] right-[-10%] w-[45vw] h-[45vw] rounded-full bg-cyan-500/5 blur-[120px]" />
          </div>

          {/* Core Institutional Framework */}
          <Hero />
          <LiveStats />
          <WhyChooseUs />
          <Courses />
          <Faculty />
          <Timeline />
          <FAQ />
        </div>
      </SmoothScroll>
    </AnimationProvider>
  );
}

export default App;