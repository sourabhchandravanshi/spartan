import React from 'react';
import { motion } from 'framer-motion';
import SafeIcon from '../common/SafeIcon';
import * as FiIcons from 'react-icons/fi';
import CountUp from './common/CountUp';

const UpcomingRaces = () => {
  const { FiArrowRight, FiMapPin, FiTrendingUp } = FiIcons;

  const races = [
    {
      date: '2026-07-04',
      title: 'BEAST OPENER',
      location: 'DEATH VALLEY',
      elevation: 2400,
      image: 'https://cdn.midjourney.com/dd2b9765-6c5b-4922-8c9e-2f2546c87003/0_2.png?w=800&q=80'
    },
    {
      date: '2026-07-11',
      title: 'SUMMIT SPRINT',
      location: 'MONT TREMBLANT',
      elevation: 1200,
      image: 'https://cdn.midjourney.com/148df933-1941-4e2d-b4c0-102bb224f50e/0_3.png?w=800&q=80'
    },
    {
      date: '2026-08-15',
      title: 'IRON PEAK',
      location: 'OLYMPIC PARK',
      elevation: 3100,
      image: 'https://cdn.midjourney.com/284eb122-4a56-42a9-ba46-c7624edca6a7/0_0.png?w=800&q=80'
    }
  ];

  return (
    <section id="races" className="bg-neutral-950 py-24 border-b border-white/10 scroll-mt-20">
      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-0.5 bg-red-600"></div>
              <span className="text-red-600 font-bold tracking-[0.2em] text-sm uppercase">02 Calendar</span>
            </div>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-white uppercase tracking-tighter leading-none">
              Upcoming<span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500">Races</span>
            </h2>
          </div>
          <div className="flex flex-col items-end text-right">
            <p className="text-gray-400 text-sm md:text-base mb-6 font-medium max-w-sm">
              The 2026 season is open. Secure your entry for the ultimate test of endurance.
            </p>
            <button className="group border border-white/20 hover:bg-white hover:text-black text-white px-8 py-3 rounded-full text-xs font-bold tracking-[0.15em] uppercase transition-all duration-300 flex items-center gap-2">
              Full Schedule <SafeIcon icon={FiArrowRight} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Races List */}
        <div className="flex flex-col">
          {races.map((race, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative border-t border-white/10 py-12 md:py-16 hover:bg-white/5 transition-colors duration-500 px-6"
            >
              <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative z-20">
                
                {/* Date */}
                <div className="w-full md:w-1/5 text-center md:text-left">
                  <span className="font-mono text-xl md:text-2xl text-gray-500 tracking-widest group-hover:text-white transition-colors duration-300">
                    {race.date}
                  </span>
                </div>

                {/* Race Details */}
                <div className="w-full md:w-2/5 text-center md:text-left">
                  <h3 className="text-4xl md:text-5xl font-black italic uppercase text-white mb-3 tracking-tighter group-hover:text-red-600 transition-colors duration-300">
                    {race.title}
                  </h3>
                  <div className="flex items-center justify-center md:justify-start gap-6 text-xs md:text-sm font-bold tracking-[0.15em] text-gray-400 uppercase">
                    <div className="flex items-center gap-2">
                      <SafeIcon icon={FiMapPin} className="text-red-600" />
                      {race.location}
                    </div>
                    <div className="flex items-center gap-2">
                      <SafeIcon icon={FiTrendingUp} className="text-red-600" />
                      ELV: <CountUp to={race.elevation} duration={1.5} />M
                    </div>
                  </div>
                </div>

                {/* Image Preview (Visible on large screens, scaled on hover) */}
                <div className="w-full md:w-auto flex justify-center md:justify-end">
                  <div className="relative w-full md:w-[478px] h-[278px] overflow-hidden rounded-sm border border-white/10 group-hover:border-red-600/50 transition-colors duration-500">
                    <div className="absolute inset-0 bg-red-900/10 group-hover:opacity-0 transition-opacity duration-300 z-10 mix-blend-multiply" />
                    <img 
                      src={race.image} 
                      alt={race.title} 
                      className="w-full h-full object-cover transform scale-100 group-hover:scale-110 transition-transform duration-700 ease-out grayscale group-hover:grayscale-0" 
                    />
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
          {/* Bottom Border */}
          <div className="border-t border-white/10" />
        </div>

      </div>
    </section>
  );
};

export default UpcomingRaces;