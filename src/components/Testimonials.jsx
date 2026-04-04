import React from 'react';
import { motion } from 'framer-motion';
import SafeIcon from '../common/SafeIcon';
import * as FiIcons from 'react-icons/fi';

const Testimonials = () => {
  const { FiMessageSquare, FiStar } = FiIcons;

  const testimonials = [
    {
      name: 'Alex Ryker',
      role: 'Elite Runner',
      quote: "The hardest thing I've ever done, and the most rewarding. The community support is unreal.",
      image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=1780&auto=format&fit=crop"
    },
    {
      name: 'Sarah Connor',
      role: 'First Timer',
      quote: "I was terrified to sign up, but crossing that finish line changed my life. I'm stronger than I thought.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=crop"
    },
    {
      name: 'Marcus Chen',
      role: 'Beast Finisher',
      quote: "Organization is top notch. The obstacles are safe but challenging. Can't wait for next year.",
      image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=1887&auto=format&fit=crop"
    }
  ];

  return (
    <section className="py-24 bg-neutral-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
           <div className="type-section-label justify-center mb-4">
              <div className="w-8 h-0.5 bg-red-600"></div>
              <span>08 Social Proof</span>
            </div>
           <h2 className="type-main-heading text-4xl md:text-6xl! lg:text-7xl! leading-none">
             Athlete Stories
           </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="bg-neutral-900/40 p-8 rounded-2xl border border-white/5 relative flex flex-col"
            >
              <SafeIcon icon={FiMessageSquare} className="absolute top-6 right-6 text-white/10 text-4xl" />
              
              <div className="flex-grow mb-8">
                <div className="type-star-rating mb-4 text-sm">
                   {[...Array(5)].map((_, i) => (
                      <SafeIcon key={i} icon={FiStar} className="fill-current" />
                   ))}
                </div>
                <p className="type-testimonial-text text-base md:text-lg">"{t.quote}"</p>
              </div>

              <div className="flex items-center gap-4 border-t border-white/10 pt-6">
                <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover border border-white/20" />
                <div>
                  <h4 className="type-author-name uppercase">{t.name}</h4>
                  <span className="text-[10px] text-red-500 font-bold tracking-[0.15em] uppercase">{t.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;