import React from 'react';
import { motion } from 'framer-motion';
import CountUp from './common/CountUp';

const StatusPanel = () => {
  return (
    <section className="bg-neutral-950 border-b border-white/10 relative z-30">
      <div className="grid grid-cols-1 md:grid-cols-12 min-h-[240px]">
        
        {/* Block 1: Weeks of Prep */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="md:col-span-3 border-b md:border-b-0 md:border-r border-white/10 p-8 flex flex-col items-center justify-center bg-neutral-950"
        >
          <span className="text-6xl md:text-7xl font-medium text-white tracking-tighter mb-2">
            <CountUp to={12} duration={2} />
          </span>
          <span className="text-[10px] md:text-xs font-bold text-[#8a8a8a] tracking-[0.3em] uppercase">
            Weeks of Prep
          </span>
        </motion.div>

        {/* Block 2: System Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="md:col-span-3 border-b md:border-b-0 md:border-r border-white/10 p-8 flex flex-col items-center justify-center bg-neutral-950"
        >
          <span className="text-[10px] md:text-xs font-bold text-[#555] tracking-[0.3em] uppercase mb-3">System Status</span>
          <div className="flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-600 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-600"></span>
            </span>
            <span className="text-xl font-bold text-white tracking-wider uppercase">Protocol Live</span>
          </div>
        </motion.div>

        {/* Block 3: Neural Endurance */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="md:col-span-6 relative p-8 md:p-16 flex flex-col justify-center overflow-hidden group"
        >
          {/* Background Image with Gradient Overlay */}
          <div className="absolute inset-0 z-0">
            <img 
              src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/99089245-a2a7-4c8d-8c8b-4f6f66c39b93_1600w.webp" 
              alt="Neural Endurance Background" 
              className="w-full h-full object-cover opacity-60 mix-blend-overlay transition-transform duration-[2s] ease-out group-hover:scale-105" 
            />
            <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-red-950/80 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent" />
          </div>

          <div className="relative z-10 max-w-xl">
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-3xl md:text-4xl font-medium text-white mb-4 tracking-tight"
            >
              NEURAL ENDURANCE
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-gray-400 text-sm md:text-base font-light leading-relaxed max-w-md"
            >
              Optimizing the cognitive threshold between physical failure and ultimate victory through sensory deprivation.
            </motion.p>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default StatusPanel;