import React from 'react';
import { motion } from 'framer-motion';
import SafeIcon from '../common/SafeIcon';
import * as FiIcons from 'react-icons/fi';
import CountUp from './common/CountUp';

// Premium Easing
const transition = { 
  duration: 0.8, 
  ease: [0.22, 1, 0.36, 1] 
};

const TicketCard = ({ title, sub, price, features, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ ...transition, delay }}
      className="group relative bg-[#0F0F0F] rounded-none p-8 md:p-10 border border-white/10 hover:border-red-600/30 transition-all duration-700 hover:-translate-y-2 hover:shadow-[0_30px_80px_rgba(0,0,0,0.6)] flex flex-col h-[560px] overflow-hidden"
    >
      {/* Perforation Pattern - Top */}
      <div 
        className="absolute top-0 inset-x-0 h-4 z-20"
        style={{
          backgroundImage: 'radial-gradient(circle at 50% 0, #0A0A0A 6px, transparent 6.5px)',
          backgroundSize: '20px 20px',
          backgroundPosition: 'top center',
          backgroundRepeat: 'repeat-x'
        }}
      />
      
      {/* Perforation Pattern - Bottom */}
      <div 
        className="absolute bottom-0 inset-x-0 h-4 z-20"
        style={{
          backgroundImage: 'radial-gradient(circle at 50% 100%, #0A0A0A 6px, transparent 6.5px)',
          backgroundSize: '20px 20px',
          backgroundPosition: 'bottom center',
          backgroundRepeat: 'repeat-x'
        }}
      />

      <div className="mb-8 text-center relative z-10 pt-4">
        <h3 className="text-4xl md:text-5xl font-black italic text-white tracking-tighter mb-4 uppercase leading-none">
          {title}
        </h3>
        <p className="text-white/70 text-xs md:text-sm leading-relaxed max-w-[220px] mx-auto font-medium">
          {sub}
        </p>
      </div>

      <div className="w-full h-px bg-white/10 mb-8"></div>

      <ul className="space-y-5 mb-10 flex-grow relative z-10 pl-2">
        {features.map((feat, i) => (
          <li key={i} className="flex items-center gap-3 text-white/70">
            <div className="w-1.5 h-1.5 rotate-45 bg-red-600 shrink-0 shadow-[0_0_8px_rgba(220,38,38,0.5)]" />
            <span className="text-[13px] md:text-[14px] font-medium tracking-wide uppercase">{feat}</span>
          </li>
        ))}
      </ul>

      <div className="w-full h-px bg-white/10 mb-8"></div>

      <div className="text-center mt-auto relative z-10 pb-2">
        <motion.div 
          className="text-5xl md:text-6xl font-black text-white tracking-tighter group-hover:scale-105 transition-transform duration-500 will-change-transform"
        >
          $<CountUp to={price} duration={1.2} />
        </motion.div>
      </div>

      {/* Subtle Glow on Hover */}
      <div className="absolute inset-0 bg-red-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none mix-blend-screen" />
    </motion.div>
  );
};

const BookingPanel = ({ delay }) => {
  const { FiArrowRight } = FiIcons;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ ...transition, delay }}
      className="flex flex-col h-[560px] rounded-none overflow-hidden bg-[#0F0F0F] border border-white/10 shadow-2xl group relative"
    >
      {/* Cinematic Image Top (Takes more space now) */}
      <div className="h-[55%] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] to-transparent z-10 opacity-90" />
        <img 
          src="https://cdn.midjourney.com/0e245ffa-8c07-4437-8d7a-abbd1a012617/0_0.png?w=800&q=80" 
          alt="Race Finish" 
          className="w-full h-full object-cover transition-all duration-[800ms] ease-out group-hover:scale-105 filter contrast-125 saturate-[0.85] group-hover:saturate-100" 
        />
        
        {/* Floating Badge */}
        <div className="absolute top-6 left-6 z-20 bg-red-600 text-white text-[10px] font-bold px-3 py-1 uppercase tracking-widest">
            Selling Fast
        </div>
      </div>

      {/* Content Bottom */}
      <div className="flex-1 p-8 md:p-12 flex flex-col relative z-20">
        <h3 className="text-4xl md:text-5xl font-black uppercase italic text-white leading-[0.9] tracking-tighter mb-6">
          BOOK YOUR<br />TICKETS
        </h3>
        <p className="text-white/70 text-sm md:text-base leading-relaxed mb-10 max-w-sm">
          Select your quantity and secure your wave time. Spots are strictly limited per heat to ensure course quality.
        </p>
        
        <div className="mt-auto">
          <button className="w-full bg-white hover:bg-neutral-200 text-black h-16 rounded-none text-sm md:text-base font-bold uppercase tracking-[0.15em] transition-all duration-300 transform active:scale-[0.98] hover:shadow-[0_0_40px_rgba(255,255,255,0.1)] flex items-center justify-center gap-3 group-hover:gap-4">
            Secure Entry <SafeIcon icon={FiArrowRight} />
          </button>
          
          <div className="flex justify-between items-center mt-6 border-t border-white/10 pt-4">
             <p className="text-[10px] text-gray-500 uppercase tracking-wider">
                Instant Confirmation
             </p>
             <div className="flex gap-2">
                <div className="w-6 h-4 bg-white/10 rounded-sm"></div>
                <div className="w-6 h-4 bg-white/10 rounded-sm"></div>
                <div className="w-6 h-4 bg-white/10 rounded-sm"></div>
             </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const SecureAccess = () => {
  const { FiArrowRight } = FiIcons;

  return (
    <section id="tickets" className="bg-[#0A0A0A] py-20 md:py-32 lg:py-[140px] relative z-20 overflow-hidden scroll-mt-20">
      <div className="max-w-[1320px] mx-auto px-6">
        
        {/* Header */}
        <div className="mb-20 md:mb-24">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-0.5 bg-red-600"></div>
            <span className="text-red-600 font-medium tracking-[0.2em] text-xs uppercase">06 — Admission</span>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-end gap-8">
            <h2 className="text-[12vw] md:text-[8vw] lg:text-[120px] font-black text-white uppercase tracking-tighter leading-[0.9]">
              SECUREACCESS
            </h2>
            <div className="hidden md:flex flex-col items-end text-right mb-4">
              <p className="text-white/60 text-sm font-medium mb-6">Limited availability for Sprint, Beast, and Ultra categories.</p>
              <button className="border border-white/20 hover:bg-white hover:text-black hover:border-white text-white px-6 py-3 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase transition-all duration-300 flex items-center gap-3">
                Ticket Options <SafeIcon icon={FiArrowRight} />
              </button>
            </div>
          </div>
        </div>

        {/* Main Grid Layout - 60% / 40% Split */}
        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-16 items-stretch">
            
            {/* Left Column: Pricing Cards (Nested Grid) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 h-full">
                <TicketCard 
                    title="SPRINT" 
                    sub="Entry level access for night race participants:" 
                    price="89" 
                    features={["5K Course Access", "20 Obstacles", "“Flash” Start Wave", "Finisher Medal"]} 
                    delay={0} 
                />
                <TicketCard 
                    title="BEAST" 
                    sub="Elite level access for endurance athletes:" 
                    price="129" 
                    features={["21K Half Marathon", "30 Obstacles", "Elite Timing Chip", "VIP Bag Check"]} 
                    delay={0.12} 
                />
            </div>

            {/* Right Column: Booking Panel */}
            <div className="h-full">
                <BookingPanel delay={0.24} />
            </div>

        </div>

      </div>
    </section>
  );
};

export default SecureAccess;