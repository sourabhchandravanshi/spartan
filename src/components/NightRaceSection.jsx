import React from 'react';
import { motion } from 'framer-motion';
import SafeIcon from '../common/SafeIcon';
import * as FiIcons from 'react-icons/fi';

const NightRaceSection = () => {
  const { FiArrowRight, FiMusic } = FiIcons;

  return (
    <section className="bg-neutral-950 py-24 border-b border-white/10">
      <div className="max-w-[1400px] mx-auto px-6">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <div className="type-section-label mb-4">
              <div className="w-8 h-0.5 bg-red-600"></div>
              <span>01 Featured Event</span>
            </div>
            <h2 className="type-main-heading">
              Night<br className="md:hidden" /><span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400">Spartan</span>
            </h2>
          </div>
          <div className="flex flex-col items-end text-right">
            <p className="type-testimonial-text text-right mb-6">
              Obstacles, mud, and endurance — powered by music and lights under the night sky.
            </p>
            <button className="group border border-white/20 hover:bg-white hover:text-black text-white px-6 py-3 rounded-full text-xs font-bold tracking-[0.15em] uppercase transition-all duration-300 flex items-center gap-2">
              View Event Details <SafeIcon icon={FiArrowRight} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Vertical Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 h-[500px] lg:h-auto relative group overflow-hidden rounded-sm border border-white/10"
          >
            <div className="absolute inset-0 bg-red-900/20 z-10 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-0" />
            <img 
              src="https://cdn.midjourney.com/f2614459-13da-42fd-89d4-011b62220a5d/0_1.png?w=800&q=80" 
              alt="Obstacle Training" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent z-20" />
            <div className="absolute bottom-0 left-0 p-8 z-30 w-full">
              <h3 className="text-3xl font-bold text-white mb-2 uppercase italic">Obstacle Training</h3>
              <p className="text-gray-400 text-sm font-medium tracking-wide">
                Strength • Carries • Climbs • Grip
              </p>
            </div>
          </motion.div>

          {/* Right Column */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Top Right: Horizontal Image Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="h-[300px] relative group overflow-hidden rounded-sm border border-white/10"
            >
              <div className="absolute top-6 right-6 z-30 bg-white/10 backdrop-blur-md rounded-full p-3 text-white border border-white/20">
                <SafeIcon icon={FiMusic} className="text-xl" />
              </div>
              <img 
                src="https://cdn.midjourney.com/21b652fa-cfd7-4cc9-a5a5-ac8725af453d/0_3.png?w=800&q=80" 
                alt="Night Run" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/50 to-transparent" />
            </motion.div>

            {/* Bottom Right: Info Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-[#111] p-8 md:p-12 flex flex-col justify-center flex-grow rounded-sm border border-white/10"
            >
              <p className="type-testimonial-text mb-8 font-light">
                This is not a traditional marathon. It's a <span className="text-red-600 font-bold">Spartan night race</span> built around extreme obstacles, strength challenges, and mental resilience.
              </p>
              <div className="flex flex-wrap gap-3 mb-10">
                {['Obstacles', 'Night Lights', 'Live Music', 'Mont-Tremblant'].map((tag, i) => (
                  <span key={i} className="px-4 py-1.5 rounded-full border border-white/10 text-[10px] uppercase tracking-widest text-gray-400 hover:border-white/30 transition-colors cursor-default">
                    {tag}
                  </span>
                ))}
              </div>
              <div>
                <button className="bg-[#CE0E2D] hover:bg-red-700 text-white px-8 py-4 rounded-full text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300 shadow-[0_0_20px_rgba(206,14,45,0.3)] hover:shadow-[0_0_30px_rgba(206,14,45,0.5)] flex items-center gap-2 inline-flex">
                  Get Tickets <SafeIcon icon={FiArrowRight} />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NightRaceSection;