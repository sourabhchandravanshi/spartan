import React from 'react';
import { motion } from 'framer-motion';
import SafeIcon from '../common/SafeIcon';
import * as FiIcons from 'react-icons/fi';
import CountUp from './common/CountUp';

const RaceFormats = () => {
  const { FiPlus } = FiIcons;

  const cards = [
    {
      type: 'format',
      title: '5K',
      subtitle: '20 OBSTACLES',
      image: 'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/c543a9e1-f226-4ced-80b0-feb8445a75b9_1600w.jpg',
      isRed: true,
      colSpan: 1
    },
    {
      type: 'obstacle',
      label: 'STRENGTH',
      title: 'ATLAS CARRY',
      image: 'https://cdn.midjourney.com/b26f1d05-33fe-486f-9a7b-6d2d28cefe53/0_1.png?w=800&q=80',
      isRed: false,
      colSpan: 1
    },
    {
      type: 'obstacle',
      label: 'AGILITY',
      title: 'A-FRAME CARGO',
      image: 'https://cdn.midjourney.com/795ba0d4-4a31-484c-841b-5ebbc7a05e72/0_3.png?w=800&q=80',
      isRed: false,
      colSpan: 1
    }
  ];

  return (
    <section id="training" className="bg-neutral-950 py-24 border-b border-white/10 scroll-mt-20">
      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-0.5 bg-red-600"></div>
              <span className="text-red-600 font-bold tracking-[0.2em] text-sm uppercase">03 Categories</span>
            </div>
            <h2 className="text-6xl md:text-8xl font-black text-white uppercase tracking-tighter leading-none">
              RACEFORMATS
            </h2>
          </div>

          {/* Stats Display */}
          <div className="flex gap-8 md:gap-16 text-right pb-2">
            <div>
              <div className="text-[10px] md:text-xs font-bold text-gray-500 tracking-[0.2em] uppercase mb-1">Distance</div>
              <div className="text-2xl md:text-4xl font-black text-white italic tracking-tighter">
                <CountUp to={5} duration={1.5} /> <span className="text-lg md:text-xl font-normal text-gray-400 not-italic">KM</span>
              </div>
            </div>
            <div className="w-px bg-white/10"></div>
            <div>
              <div className="text-[10px] md:text-xs font-bold text-gray-500 tracking-[0.2em] uppercase mb-1">Obstacles</div>
              <div className="text-2xl md:text-4xl font-black text-white italic tracking-tighter">
                <CountUp to={20} duration={1.8} />
              </div>
            </div>
            <div className="w-px bg-white/10"></div>
            <div>
              <div className="text-[10px] md:text-xs font-bold text-gray-500 tracking-[0.2em] uppercase mb-1">Avg Time</div>
              <div className="text-2xl md:text-4xl font-black text-white italic tracking-tighter flex items-baseline justify-end gap-1">
                <span><CountUp to={1} duration={1} />H</span>
                <span><CountUp to={32} duration={2} />M</span>
                <span><CountUp to={12} duration={2.2} />S</span>
              </div>
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative h-[400px] md:h-[500px] overflow-hidden bg-neutral-900 cursor-pointer"
            >
              {/* Image Layer */}
              <div className="absolute inset-0">
                <img 
                  src={card.image} 
                  alt={card.title} 
                  className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${card.isRed ? 'grayscale contrast-125' : 'brightness-75'}`} 
                />
                
                {/* Red Overlay for first card */}
                {card.isRed && (
                  <div className="absolute inset-0 bg-red-700/80 mix-blend-multiply z-10" />
                )}
                
                {/* Dark Gradient for others */}
                {!card.isRed && (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-10" />
                )}
              </div>

              {/* Content */}
              <div className="absolute inset-0 z-20 p-8 flex flex-col justify-end">
                <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  {card.isRed ? (
                    <>
                      <h3 className="text-7xl font-black italic text-white leading-none tracking-tighter mb-1">
                        {card.title}
                      </h3>
                      <p className="text-2xl font-bold italic text-white tracking-wide">
                        {card.subtitle}
                      </p>
                    </>
                  ) : (
                    <>
                      <span className="block text-xs font-bold text-gray-400 tracking-[0.2em] uppercase mb-2">
                        {card.label}
                      </span>
                      <h3 className="text-4xl font-black italic text-white uppercase tracking-tighter">
                        {card.title}
                      </h3>
                    </>
                  )}
                </div>

                {/* Plus Button */}
                <div className="absolute bottom-8 right-8">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${card.isRed ? 'bg-white text-black hover:bg-black hover:text-white' : 'bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-red-600 hover:border-red-600'}`}>
                    <SafeIcon icon={FiPlus} className="text-xl" />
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

export default RaceFormats;