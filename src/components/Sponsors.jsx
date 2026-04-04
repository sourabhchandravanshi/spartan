import React from 'react';
import SafeIcon from '../common/SafeIcon';
import * as FiIcons from 'react-icons/fi';

const Sponsors = () => {
    const { FiHexagon, FiBox, FiTriangle, FiCircle, FiSlack } = FiIcons;
    // Using icons as placeholders for logos to ensure no broken images
    const sponsors = [
        { name: "PowerFuel", icon: FiHexagon },
        { name: "GearPro", icon: FiBox },
        { name: "Summit", icon: FiTriangle },
        { name: "Hydrate", icon: FiCircle },
        { name: "TechRun", icon: FiSlack },
    ];

  return (
    <section className="py-16 bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <span className="text-gray-500 text-sm font-bold uppercase tracking-[0.2em] mb-8 block">Official Partners</span>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {sponsors.map((s, i) => (
                <div key={i} className="flex items-center gap-2 group cursor-pointer hover:opacity-100 transition-opacity">
                    <SafeIcon icon={s.icon} className="text-3xl md:text-4xl text-white group-hover:text-red-600 transition-colors" />
                    <span className="text-xl font-bold font-mono tracking-tighter">{s.name}</span>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Sponsors;