import React from 'react';
import { motion } from 'framer-motion';
import SafeIcon from '../common/SafeIcon';
import * as FiIcons from 'react-icons/fi';

const Overview = () => {
  const { FiTarget, FiTrendingUp, FiUsers } = FiIcons;

  const stats = [
    { label: 'Distance', value: '50K+', icon: FiTrendingUp },
    { label: 'Obstacles', value: '60+', icon: FiTarget },
    { label: 'Athletes', value: '5,000+', icon: FiUsers },
  ];

  return (
    <section id="overview" className="py-24 bg-neutral-950 relative overflow-hidden">
      {/* Texture overlay */}
      <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-black uppercase italic mb-6">
            Push Your <span className="text-red-600">Limits</span>
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed mb-6">
            The Spartan Endurance Race isn't just a run; it's a transformational experience. Whether you're a seasoned competitor or seeking your next challenge, this event brings athletes together to face the elements, conquer obstacles, and discover their true potential.
          </p>
          <p className="text-gray-400 text-lg leading-relaxed mb-8">
            Built on rugged terrain with military-grade obstacles, only the strongest will survive the course.
          </p>

          <div className="grid grid-cols-3 gap-6">
            {stats.map((stat, idx) => (
              <div key={idx} className="bg-neutral-900/50 border border-white/5 p-4 text-center rounded">
                <SafeIcon icon={stat.icon} className="text-red-500 text-2xl mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-gray-500 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-red-600/20 blur-3xl rounded-full -z-10" />
          <img 
            src="https://images.unsplash.com/photo-1571008887538-b36bb32f4571?q=80&w=2070&auto=format&fit=crop" 
            alt="Runner in Mud" 
            className="rounded-lg shadow-2xl border border-white/10 grayscale hover:grayscale-0 transition-all duration-500"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Overview;