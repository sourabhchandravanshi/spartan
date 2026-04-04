import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SafeIcon from '../common/SafeIcon';
import * as FiIcons from 'react-icons/fi';

const CourseMaps = () => {
  const { FiArrowRight, FiMapPin } = FiIcons;
  const [activePoint, setActivePoint] = useState(1);
  
  const points = [
    { id: 1, x: '25%', y: '78%', label: 'START / FINISH', type: 'start' },
    { id: 2, x: '55%', y: '88%', label: '3KM • AID STATION', type: 'aid' },
    { id: 3, x: '80%', y: '78%', label: 'FINISH', type: 'finish' }
  ];

  return (
    <section id="course-maps" className="bg-neutral-950 py-24 border-b border-white/10 scroll-mt-20">
      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-end mb-12 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-0.5 bg-red-600"></div>
              <span className="text-red-600 font-bold tracking-[0.2em] text-sm uppercase">04 Global</span>
            </div>
            <h2 className="text-6xl md:text-8xl font-black text-white uppercase tracking-tighter leading-none">
              COURSEMAPS
            </h2>
          </div>
          <div className="flex flex-col items-end text-right">
            <p className="text-gray-400 text-sm md:text-base mb-6 font-medium max-w-sm">
              Tremblant. Death Valley. Montreal. Terrain that demands respect.
            </p>
            <button className="group border border-white/20 hover:bg-white hover:text-black text-white px-8 py-3 rounded-full text-xs font-bold tracking-[0.15em] uppercase transition-all duration-300 flex items-center gap-2">
              All Locations <SafeIcon icon={FiArrowRight} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Map Visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative w-full"
        >
          {/* Main Container with Hover Effects */}
          <div className="
            relative w-full aspect-[16/9] md:aspect-[21/9] 
            rounded-none border border-white/10 overflow-hidden 
            shadow-[0_25px_80px_rgba(0,0,0,0.6)]
            group
            transition-all duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)]
            hover:shadow-[0_35px_120px_rgba(255,80,0,0.25)]
            hover:-translate-y-1.5 hover:scale-[1.02] hover:border-white/30
          ">
            
            {/* Layer 1: Bottom Image (Full Color & Cinematic) */}
            <img 
              src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/6842d21d-42e4-4021-a18d-a739a9909ede_3840w.png" 
              alt="Course Map Color" 
              className="absolute inset-0 w-full h-full object-cover z-0 filter contrast-[1.15] brightness-100 saturate-[1.15]" 
            />

            {/* Layer 2: Top Image (Grayscale & Muted) - Fades out on hover */}
            <div className="absolute inset-0 z-10 transition-opacity duration-[900ms] ease-out group-hover:opacity-0">
              <img 
                src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/6842d21d-42e4-4021-a18d-a739a9909ede_3840w.png" 
                alt="Course Map Grayscale" 
                className="w-full h-full object-cover filter grayscale contrast-[1.1] brightness-85" 
              />
              {/* Dark Overlay Gradient (Only on Grayscale layer) */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20" />
            </div>

            {/* Interactive Points Layer (Stays on top) */}
            <div className="absolute inset-0 z-20 pointer-events-none">
              {points.map((point) => (
                <div 
                  key={point.id}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer transition-all duration-300 hover:scale-125"
                  style={{ left: point.x, top: point.y }}
                  onMouseEnter={() => setActivePoint(point.id)}
                >
                  {/* Point Glow Effect (Enhanced on Hover) */}
                  <div className={`
                    absolute inset-0 rounded-full blur-md transition-all duration-500
                    ${point.type === 'start' ? 'bg-red-600' : 'bg-white'} 
                    opacity-0 group-hover:opacity-60 scale-0 group-hover:scale-150
                  `}></div>

                  {/* Ping Animation */}
                  <div className={`
                    absolute inset-0 rounded-full animate-ping opacity-75
                    ${point.type === 'start' ? 'bg-red-600' : 'bg-white'}
                  `}></div>
                  
                  {/* Dot */}
                  <div className={`
                    relative w-4 h-4 rounded-full border-2 shadow-lg
                    ${point.type === 'start' ? 'bg-neutral-900 border-red-600' : 'bg-neutral-900 border-white'}
                  `}>
                    <div className={`
                      absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full
                      ${point.type === 'start' ? 'bg-red-600' : 'bg-white'}
                    `}></div>
                  </div>

                  {/* Tooltip */}
                  <div className={`
                    absolute bottom-full left-1/2 -translate-x-1/2 mb-4 whitespace-nowrap
                    transition-all duration-300 
                    ${activePoint === point.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}
                  `}
                  >
                    <div className="bg-black/90 backdrop-blur-md text-white text-[10px] font-bold tracking-[0.2em] py-2 px-4 rounded border border-white/20 uppercase shadow-2xl">
                      {point.label}
                      {/* Arrow */}
                      <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-[1px] border-4 border-transparent border-t-black/90"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Subtle Overlay Gradient for Depth (Always present but subtle) */}
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/40 via-transparent to-transparent pointer-events-none z-10" />
            
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default CourseMaps;