import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MessageSquare, ArrowUpRight } from 'lucide-react';

export default function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const controlNavbar = () => {
      // Always show the navbar when sitting perfectly at the top of the page
      if (window.scrollY < 50) {
        setIsVisible(true);
        setLastScrollY(window.scrollY);
        return;
      }

      // If scrolling down, hide navbar. If scrolling up, show navbar.
      if (window.scrollY > lastScrollY) {
        setIsVisible(false); // Scrolling Down
      } else {
        setIsVisible(true); // Scrolling Up
      }
      
      setLastScrollY(window.scrollY);
    };

    window.addEventListener('scroll', controlNavbar);
    return () => window.removeEventListener('scroll', controlNavbar);
  }, [lastScrollY]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.nav
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed top-0 left-0 w-full h-20 bg-background/40 backdrop-blur-md border-b border-white/5 z-50 flex items-center justify-between px-6 md:px-12"
        >
          {/* Luxury Minimalist Brand Emblem */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-accent flex items-center justify-center font-display font-black text-white shadow-lg shadow-primary/20 text-sm">
              N
            </div>
            <span className="font-display font-bold tracking-wider text-sm hidden sm:block bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
              NEXUS ACADEMY
            </span>
          </div>

          {/* Core Institutional Navigation Tree */}
          <div className="hidden md:flex items-center gap-8 text-xs font-sans tracking-widest text-gray-400">
            {['COURSES', 'BENTO WHY', 'FACULTY', 'TIMELINE', 'FAQ'].map((link) => (
              <a 
                key={link} 
                href={`#${link.toLowerCase()}`} 
                className="hover:text-white transition-colors duration-300 relative group py-2"
              >
                {link}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-accent transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Tactical Micro-CTA Button Suite */}
          <div className="flex items-center gap-3">
            {/* Quick WhatsApp Link */}
            <a 
              href="https://wa.me/919999999999" 
              target="_blank" 
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-success hover:bg-white/10 hover:border-success/30 transition-all duration-300"
            >
              <MessageSquare className="w-4 h-4" />
            </a>

            {/* Quick Hotline Trigger */}
            <a 
              href="tel:+919999999999"
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-accent hover:bg-white/10 hover:border-accent/30 transition-all duration-300"
            >
              <Phone className="w-4 h-4" />
            </a>

            {/* Premium Interactive Admission CTA */}
            <button className="relative group overflow-hidden px-5 py-2.5 rounded-xl bg-primary text-xs font-sans font-semibold tracking-widest text-white shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-500">
              <span className="relative z-10 flex items-center gap-1">
                ADMISSION 2026 <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0" />
            </button>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}