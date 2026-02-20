import React from 'react';
import { motion } from 'framer-motion';
import Showroom3D from './Showroom3D';

const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-dark-bg">
      {/* 3D Background */}
      <Showroom3D />

      {/* Content Overlay */}
      <div className="relative z-10 container mx-auto px-6 pointer-events-none">
        <div className="max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-6xl md:text-8xl font-bold leading-tight mb-6 tracking-tight"
          >
            FUTURE OF <br />
            <span className="text-gradient drop-shadow-lg">DRIVING</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl font-light"
          >
            Experience the next generation of automotive excellence. 
            Browse our exclusive collection of luxury and performance vehicles 
            with immersive 3D previews.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex flex-wrap gap-4 pointer-events-auto"
          >
            <a href="#showroom" className="btn-primary flex items-center justify-center">
              Explore Showroom
            </a>
            <a href="#contact" className="px-8 py-3 rounded-full border border-white/20 hover:bg-white/10 transition-all font-semibold backdrop-blur-sm hover:border-neon-green/50 flex items-center justify-center">
              Book Test Drive
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
      >
        <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-neon-green to-transparent"></div>
      </motion.div>
    </section>
  );
};

export default Hero;
