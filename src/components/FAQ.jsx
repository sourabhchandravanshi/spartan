import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SafeIcon from '../common/SafeIcon';
import * as FiIcons from 'react-icons/fi';

const AccordionItem = ({ question, answer, isOpen, onClick }) => {
  const { FiPlus, FiMinus } = FiIcons;
  
  return (
    <div className="border-b border-white/10">
      <button 
        onClick={onClick}
        className="w-full py-6 flex items-center justify-between text-left focus:outline-none group"
      >
        <span className="text-lg font-bold text-gray-200 group-hover:text-white transition-colors uppercase italic">{question}</span>
        <span className="text-red-600">
          <SafeIcon icon={isOpen ? FiMinus : FiPlus} className="text-xl" />
        </span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-gray-400 leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    { q: "How do I register for the event?", a: "Registration is available online through our secure portal. Click any 'Register Now' button on this page to select your race category and wave time." },
    { q: "What should I bring on race day?", a: "Bring a valid ID, your registration confirmation, a change of clothes, a towel, and cash for parking/food. We recommend trail running shoes and moisture-wicking clothing." },
    { q: "Is there a bag check available?", a: "Yes, secure bag check is available for all participants for a small fee (or free for VIP registrants). We recommend leaving valuables at home/in the car." },
    { q: "What is the refund policy?", a: "Registrations are non-refundable but can be transferred to another event or another person for a fee up to 14 days before the event." },
    { q: "Can spectators attend?", a: "Absolutely! Spectator passes are available online or at the gate. There are designated viewing areas for key obstacles and the finish line." }
  ];

  return (
    <section id="faq" className="py-24 bg-neutral-900">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-4xl font-black uppercase italic mb-12 text-center">Common <span className="text-red-600">Questions</span></h2>
        <div>
          {faqs.map((faq, idx) => (
            <AccordionItem 
              key={idx}
              question={faq.q}
              answer={faq.a}
              isOpen={openIndex === idx}
              onClick={() => setOpenIndex(idx === openIndex ? -1 : idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;