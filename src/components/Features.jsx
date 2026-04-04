import React from 'react';
import SafeIcon from '../common/SafeIcon';
import * as FiIcons from 'react-icons/fi';

const Features = () => {
  const { FiClock, FiAward, FiMap, FiCamera } = FiIcons;

  const features = [
    { icon: FiMap, title: 'Pro Course Design', desc: 'Engineered by military experts to test every muscle.' },
    { icon: FiClock, title: 'Precision Timing', desc: 'Chip-timed results with live tracking for friends.' },
    { icon: FiAward, title: 'Finisher Gear', desc: 'Earn the medal, the shirt, and the bragging rights.' },
    { icon: FiCamera, title: 'Action Photos', desc: 'Free professional photography at key obstacles.' },
  ];

  return (
    <section className="py-24 bg-neutral-900 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="group p-6 bg-neutral-950 border border-white/5 rounded-xl hover:border-red-600/50 transition-colors duration-300">
              <div className="w-14 h-14 bg-neutral-900 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <SafeIcon icon={feature.icon} className="text-red-600 text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-white uppercase italic mb-3">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;