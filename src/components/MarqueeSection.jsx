import React from 'react';
import { motion } from 'framer-motion';

const MarqueeSection = ({ text }) => {
  const defaultText = "UNBREAKABLE DISCIPLINE • FORGE YOUR LEGACY • ELITE ENDURANCE • NO SURRENDER • ";
  const displayText = text || defaultText;
  
  // Duplicate the text enough times to ensure it covers screens and allows for smooth looping 
  const content = Array(12).fill(displayText).join("");

  return (
    <section className="bg-[#CE0E2D] py-4 overflow-hidden border-y border-white/10 relative z-20">
      <div className="relative flex overflow-hidden whitespace-nowrap">
        <motion.div 
          className="flex whitespace-nowrap" 
          animate={{ x: "-50%" }} 
          transition={{ 
            repeat: Infinity, 
            ease: "linear", 
            duration: 60, // Slow duration for readability
          }}
        >
          <span className="text-2xl md:text-3xl font-black italic uppercase text-black tracking-widest px-4">
            {content}
          </span>
          <span className="text-2xl md:text-3xl font-black italic uppercase text-black tracking-widest px-4">
            {content}
          </span>
        </motion.div>
      </div>
    </section>
  );
};

export default MarqueeSection;