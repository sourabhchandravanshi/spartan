import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 100]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section className="relative h-screen min-h-screen w-full overflow-hidden bg-[#1a0505] flex items-center justify-center">
      
      {/* Background Image Layer */}
      <motion.div style={{ y: y1 }} className="absolute inset-0 z-0">
        <img 
          src="https://cdn.midjourney.com/9542fac3-8634-4e2d-aa8f-851160415266/0_3.png?w=800&q=80" 
          alt="Spartan Endurance" 
          className="w-full h-full object-cover scale-105 opacity-80" 
        />
        {/* Cinematic Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#2a0a0a]/90 via-[#4a1010]/40 to-[#2a0a0a]/90 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]/60" />
        
        {/* Subtle Red Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-red-600/20 blur-[150px] rounded-full mix-blend-screen pointer-events-none" />
      </motion.div>

      {/* Massive Background Typography */}
      <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none overflow-hidden select-none">
        <motion.h1 
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="text-[28vw] leading-none font-black text-transparent bg-clip-text bg-gradient-to-b from-white/10 to-transparent mix-blend-overlay tracking-tighter"
        >
          ENDURE
        </motion.h1>
      </div>

      {/* Main Content Layer */}
      <motion.div 
        style={{ opacity }}
        className="relative z-20 w-full max-w-[1200px] mx-auto px-6 flex flex-col items-center text-center mt-20 md:mt-0"
      >
        {/* Pill Badge */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8 md:mb-12 inline-flex items-center"
        >
          <div className="px-5 py-2 rounded-full border border-white/10 bg-[#1a0505]/60 backdrop-blur-md shadow-xl">
            <span className="text-[10px] md:text-[11px] font-bold tracking-[0.2em] text-white uppercase opacity-90">
              Spartan Protocol V2.0 Live
            </span>
          </div>
        </motion.div>

        {/* Note: The main visual impact comes from the background "ENDURE" text. We keep the foreground clean to match the reference image. */}
        <div className="h-[10vw] md:h-[15vw]" /> {/* Spacer to position content below the visual center of "ENDURE" */}

        {/* Subtext */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-2xl text-gray-200 font-light tracking-wide max-w-2xl leading-relaxed drop-shadow-md"
        >
          Forge your legacy. The ultimate test of physical and<br className="hidden md:block" /> mental endurance starts here.
        </motion.p>
      </motion.div>

    </section>
  );
};

export default Hero;