import React from 'react';
import SmoothScroll from './components/layout/SmoothScroll';
import CustomCursor from './animations/CustomCursor';
import Preloader from './components/ui/Preloader';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import { AnimationProvider } from './context/AnimationContext';

function App() {
  return (
    <AnimationProvider>
      <Preloader />
      <SmoothScroll>
        <CustomCursor />
        <Navbar />
        
        <div className="relative min-h-screen w-full bg-background overflow-hidden selection:bg-primary/30 selection:text-accent">
          {/* Premium Background Mesh Glows */}
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
            <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-primary/10 blur-[120px]" />
            <div className="absolute bottom-[20%] right-[-10%] w-[45vw] h-[45vw] rounded-full bg-accent/5 blur-[100px]" />
          </div>

          {/* Structural Layout Loop */}
          <Hero />
        </div>
      </SmoothScroll>
    </AnimationProvider>
  );
}

export default App;