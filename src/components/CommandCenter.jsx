import React from 'react';
import { motion } from 'framer-motion';
import SafeIcon from '../common/SafeIcon';
import * as FiIcons from 'react-icons/fi';

// Premium Physics Configuration
const transition = { 
  duration: 0.8, 
  ease: [0.22, 1, 0.36, 1] 
};

const stagger = 0.1;

const LinkItem = ({ text, delay }) => {
  const { FiArrowUpRight } = FiIcons;
  
  return (
    <motion.a
      href="#"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ ...transition, delay }}
      className="group flex items-center gap-4 text-white hover:text-red-600 transition-colors duration-500 cursor-pointer block w-fit"
    >
      <span className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none will-change-transform">
        {text}
      </span>
      <motion.span 
        className="text-4xl md:text-5xl"
        initial={{ scale: 1, x: 0, y: 0 }}
        whileHover={{ x: 8, y: -8, scale: 1.1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <SafeIcon icon={FiArrowUpRight} />
      </motion.span>
    </motion.a>
  );
};

const SocialButton = ({ platform, handle, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ ...transition, delay }}
      whileHover={{ scale: 1.02, y: -4 }}
      className="flex items-center justify-between bg-neutral-900/50 border border-white/10 rounded-lg p-4 hover:border-white/30 transition-colors duration-500 cursor-pointer group shadow-lg hover:shadow-xl"
    >
      <div className="flex items-center gap-4">
        <div className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-600 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
        </div>
        <span className="font-bold uppercase tracking-widest text-sm text-white group-hover:text-red-500 transition-colors duration-300">
          {platform}
        </span>
      </div>
      <span className="text-gray-500 text-sm font-mono group-hover:text-white transition-colors duration-300">
        {handle}
      </span>
    </motion.div>
  );
};

const CommandCenter = () => {
  return (
    <section className="bg-black py-32 border-t border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-20 lg:gap-0 mb-32">
          
          {/* Left: Navigation Links */}
          <div className="flex flex-col gap-6">
            <LinkItem text="RACES" delay={0} />
            <LinkItem text="PROTOCOL" delay={stagger} />
            <LinkItem text="LEGION" delay={stagger * 2} />
          </div>

          {/* Right: Command Center Panel */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...transition, delay: 0.3 }}
            whileHover={{ y: -5 }}
            className="w-full lg:w-[420px]"
          >
            <div className="border border-white/10 bg-[#0A0A0A] p-8 rounded-sm relative overflow-hidden shadow-2xl hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-shadow duration-700">
              {/* Subtle Grid Background */}
              <div 
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  backgroundImage: 'radial-gradient(#333 1px, transparent 1px)',
                  backgroundSize: '20px 20px'
                }}
              />
              
              <motion.h3 
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ ...transition, delay: 0.4 }}
                className="text-[10px] font-bold text-gray-500 tracking-[0.25em] uppercase mb-8 relative z-10"
              >
                Command Center
              </motion.h3>

              <div className="flex flex-col gap-4 mb-8 relative z-10">
                <SocialButton platform="Instagram" handle="@spartan.global" delay={0.5} />
                <SocialButton platform="Strava" handle="Spartan Elite" delay={0.6} />
              </div>

              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ ...transition, delay: 0.7 }}
                className="text-gray-500 text-sm leading-relaxed relative z-10"
              >
                Real-time race tracking, biomechanic insights, and community heatmaps. Forge your discipline.
              </motion.p>
            </div>
          </motion.div>

        </div>

        {/* Footer Bottom / Trademark */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ ...transition, delay: 0.8 }}
          className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-end md:items-center gap-6"
        >
            <div className="text-gray-600 text-[10px] font-mono uppercase tracking-widest flex flex-col gap-2">
                <p>&copy; 2026 SPARTAN ENDURANCE. ALL RIGHTS RESERVED.</p>
                <div className="flex gap-4">
                    <a href="#" className="hover:text-white transition-colors duration-300">PRIVACY</a>
                    <a href="#" className="hover:text-white transition-colors duration-300">TERMS</a>
                    <a href="#" className="hover:text-white transition-colors duration-300">COOKIES</a>
                </div>
            </div>
            
            <div className="flex items-center gap-2 text-gray-600 text-[10px] font-mono uppercase tracking-widest">
                <span>DESIGNED BY</span>
                <span className="text-white font-bold flex items-center gap-1">
                    webs make <span className="text-[8px] align-top">&trade;</span>
                </span>
            </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CommandCenter;