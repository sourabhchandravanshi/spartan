import React from 'react';
import { motion } from 'framer-motion';
import SafeIcon from '../common/SafeIcon';
import * as FiIcons from 'react-icons/fi';

const RaceCategories = () => {
  const { FiZap, FiShield, FiAlertTriangle } = FiIcons;

  const categories = [
    {
      title: 'Sprint',
      distance: '5K',
      obstacles: '20 Obstacles',
      desc: 'The perfect distance for first-timers and speed demons alike.',
      color: 'from-red-500 to-orange-500',
      icon: FiZap
    },
    {
      title: 'Super',
      distance: '10K',
      obstacles: '25 Obstacles',
      desc: 'A middle distance that tests your endurance and mental grit.',
      color: 'from-blue-600 to-cyan-500',
      icon: FiShield
    },
    {
      title: 'Beast',
      distance: '21K',
      obstacles: '30 Obstacles',
      desc: 'The ultimate half-marathon test. No comfort zones allowed.',
      color: 'from-green-600 to-emerald-500',
      icon: FiAlertTriangle
    },
    {
      title: 'Ultra',
      distance: '50K',
      obstacles: '60 Obstacles',
      desc: 'For the insane. A true test of spirit against the impossible.',
      color: 'from-purple-600 to-pink-500',
      icon: FiAlertTriangle
    }
  ];

  return (
    <section id="races" className="py-24 bg-neutral-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black uppercase italic mb-4">Choose Your <span className="text-red-600">Battle</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Find the race type that fits your level. From short explosive sprints to grueling ultra marathons.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className="group bg-neutral-950 border border-white/5 rounded-xl overflow-hidden relative"
            >
              <div className={`h-2 w-full bg-gradient-to-r ${cat.color}`} />
              <div className="p-8 relative z-10">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${cat.color} flex items-center justify-center mb-6 text-white text-xl shadow-lg`}>
                  <SafeIcon icon={cat.icon} />
                </div>
                <h3 className="text-2xl font-black uppercase italic mb-2">{cat.title}</h3>
                <div className="flex gap-3 text-sm font-bold text-gray-300 mb-4 uppercase tracking-wider">
                  <span>{cat.distance}</span>
                  <span className="w-1 h-1 bg-gray-500 rounded-full self-center" />
                  <span>{cat.obstacles}</span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {cat.desc}
                </p>
                <button className="w-full py-3 border border-white/20 hover:bg-white/10 text-white font-bold uppercase text-xs tracking-widest transition-colors rounded">
                  View Details
                </button>
              </div>
              
              {/* Hover Glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RaceCategories;