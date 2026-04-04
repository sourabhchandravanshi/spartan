import React from 'react';
import { motion } from 'framer-motion';
import SafeIcon from '../common/SafeIcon';
import * as FiIcons from 'react-icons/fi';
import CountUp from './common/CountUp';

const JoinTheElite = () => {
  const { FiArrowRight, FiStar } = FiIcons;

  const content = [
    {
      id: 1,
      quote: "Victory isn't just about speed—it's about enduring the impossible. The Legion's exclusive training framework brings elite athletes together to push beyond failure.",
      author: "Ashley Cooper",
      role: "Elite Spartan",
      stat: 85,
      statLabel: "EFFICIENCYBOOST",
      pill: "85% Growth",
      image: "https://cdn.midjourney.com/4e51269a-fda0-4304-af47-dde9c1253077/0_2.png?w=800&q=80",
      delay: 0
    },
    {
      id: 2,
      quote: "Surrounding yourself with the right squad changes everything. The performance ROI we've seen since joining the Legion program is unprecedented in the field.",
      author: "James Wilson",
      role: "Ultra Finisher",
      stat: 95,
      statLabel: "CLIENTRETENTION",
      pill: "95% Speed",
      image: "https://cdn.midjourney.com/9e287538-f791-40cb-9ff6-d2999a34f141/0_3.png?w=800&q=80",
      delay: 0.2
    }
  ];

  return (
    <section id="community" className="bg-neutral-950 py-24 border-b border-white/10 text-white scroll-mt-20">
      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start md:items-end mb-20 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-0.5 bg-red-600"></div>
              <span className="text-red-600 font-bold tracking-[0.2em] text-sm uppercase">05 Legion</span>
            </div>
            <h2 className="text-6xl md:text-8xl font-black text-white uppercase tracking-tighter leading-none">
              JOINTHEELITE
            </h2>
          </div>
          <div className="flex flex-col items-start lg:items-end text-left lg:text-right max-w-md">
            <p className="text-gray-400 text-sm md:text-base mb-8 font-medium leading-relaxed">
              Connect with athletes who refuse to compromise. Forge your new reality through collective suffering and triumph.
            </p>
            <button className="group border border-white/20 hover:bg-white hover:text-black text-white px-8 py-3 rounded-full text-xs font-bold tracking-[0.15em] uppercase transition-all duration-300 flex items-center gap-2">
              Community Hub <SafeIcon icon={FiArrowRight} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Content Rows */}
        <div className="flex flex-col">
          {content.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: item.delay }}
              className={`flex flex-col lg:flex-row gap-12 lg:gap-20 py-16 ${idx !== content.length - 1 ? 'border-b border-white/10' : ''}`}
            >
              
              {/* Left: Text Content */}
              <div className="flex-1 flex flex-col justify-center">
                <p className="text-[18px] text-white/70 leading-[1.6] max-w-[520px] mb-8">
                  "{item.quote}"
                </p>
                
                <div className="flex flex-wrap items-end justify-between gap-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full overflow-hidden border border-white/20">
                      {/* Placeholder avatar based on name initials if no image provided */}
                      <div className="w-full h-full bg-neutral-800 flex items-center justify-center text-sm font-bold text-gray-400">
                        {item.author.split(' ').map(n => n[0]).join('')}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-[16px] font-semibold text-white uppercase tracking-wide">{item.author}</h4>
                      <div className="flex text-red-600 text-xs mt-1">
                        {[...Array(5)].map((_, i) => (
                          <SafeIcon key={i} icon={FiStar} className="fill-current" />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-4xl md:text-5xl font-black text-white tracking-tighter">
                      <CountUp to={item.stat} duration={2} suffix="%" />
                    </div>
                    <div className="text-[10px] text-gray-500 font-bold tracking-[0.2em] uppercase">{item.statLabel}</div>
                  </div>
                </div>
              </div>

              {/* Right: Image */}
              <div className="flex-1 relative group">
                <div className="relative w-full aspect-[16/9] overflow-hidden border border-white/10 shadow-2xl">
                  <div className="absolute inset-0 bg-red-900/10 group-hover:opacity-0 transition-opacity duration-500 z-10 mix-blend-multiply" />
                  <img src={item.image} alt="Legion Visual" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  
                  {/* Floating Pill Badge */}
                  <div className="absolute bottom-6 right-6 bg-white text-black px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg z-20">
                    {item.pill}
                  </div>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default JoinTheElite;