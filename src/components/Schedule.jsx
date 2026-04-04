import React from 'react';
import { motion } from 'framer-motion';

const Schedule = () => {
  const events = [
    { time: '06:00 AM', title: 'Registration Opens', desc: 'Packet pickup and bag check.' },
    { time: '07:30 AM', title: 'Elite Wave Start', desc: 'Pro athletes begin the course.' },
    { time: '08:00 AM', title: 'Open Waves Begin', desc: 'Groups depart every 15 minutes.' },
    { time: '12:00 PM', title: 'Kids Race', desc: '1k obstacle course for ages 4-13.' },
    { time: '04:00 PM', title: 'Awards Ceremony', desc: 'Podium prizes for top finishers.' },
    { time: '05:00 PM', title: 'After-Party', desc: 'Music, food, and beer tent.' },
  ];

  return (
    <section id="schedule" className="py-24 bg-neutral-950 relative">
       <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-red-900/10 to-transparent pointer-events-none" />
       
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-black uppercase italic mb-12 text-center">Event <span className="text-red-600">Schedule</span></h2>

        <div className="relative border-l-2 border-white/10 ml-4 md:ml-0 space-y-12">
          {events.map((event, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative pl-12 md:pl-0"
            >
              {/* Timeline Dot */}
              <div className="absolute left-[-9px] top-1 w-4 h-4 rounded-full bg-red-600 border-4 border-neutral-950 shadow-[0_0_10px_rgba(220,38,38,0.5)] md:left-1/2 md:-translate-x-1/2" />
              
              <div className={`md:flex items-center justify-between w-full ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                 <div className="md:w-5/12 mb-2 md:mb-0" /> {/* Spacer */}
                 
                 <div className={`md:w-5/12 ${idx % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <span className="text-red-500 font-bold text-sm tracking-wider block mb-1">{event.time}</span>
                    <h3 className="text-xl font-bold text-white uppercase italic mb-2">{event.title}</h3>
                    <p className="text-gray-400 text-sm">{event.desc}</p>
                 </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
            <a href="#register" className="inline-block px-10 py-4 bg-white text-black font-black uppercase text-lg tracking-wider hover:bg-gray-200 transition-colors skew-x-[-10deg]">
                <span className="block skew-x-[10deg]">Book Your Spot</span>
            </a>
        </div>
      </div>
    </section>
  );
};

export default Schedule;