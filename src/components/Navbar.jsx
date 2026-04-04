import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SafeIcon from '../common/SafeIcon';
import * as FiIcons from 'react-icons/fi';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { FiMenu, FiX, FiArrowRight } = FiIcons;

  // New Nav Items with target IDs
  const navLinks = [
    { name: 'RACES', href: '#races' },
    { name: 'COURSE MAPS', href: '#course-maps' },
    { name: 'TRAINING', href: '#training' },
    { name: 'COMMUNITY', href: '#community' },
    { name: 'TICKETS', href: '#tickets' },
  ];

  // Scroll Listener
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Custom Smooth Scroll Function
  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    
    // Handle "Join Now" or other external/special links if needed
    if (href === '#register') {
      const ticketSection = document.getElementById('tickets');
      if (ticketSection) {
         scrollToElement('tickets');
      }
      return;
    }

    const targetId = href.replace('#', '');
    scrollToElement(targetId);
  };

  const scrollToElement = (id) => {
    const target = document.getElementById(id);
    if (!target) return;

    const targetPosition = target.getBoundingClientRect().top + window.scrollY - 100; // -100px offset for header
    const startPosition = window.scrollY;
    const distance = targetPosition - startPosition;
    const duration = 800; // 0.8s
    let start = null;

    // Custom Easing: cubic-bezier(0.22, 1, 0.36, 1)
    // Bezier curve approximation for easeOutQuint/Expo
    const ease = (t) => {
      return 1 - Math.pow(1 - t, 4); 
    };

    const animation = (currentTime) => {
      if (start === null) start = currentTime;
      const timeElapsed = currentTime - start;
      const progress = Math.min(timeElapsed / duration, 1);
      
      window.scrollTo(0, startPosition + distance * ease(progress));

      if (timeElapsed < duration) {
        requestAnimationFrame(animation);
      }
    };

    requestAnimationFrame(animation);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] border-b ${
        isScrolled
          ? 'bg-[#0f0f0f]/85 shadow-[0_10px_30px_rgba(0,0,0,0.4)] py-4 border-white/5'
          : 'bg-[#141414]/10 py-6 border-white/10'
      }`}
      style={{ backdropFilter: 'blur(12px)' }}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex justify-between items-center relative">
        
        {/* Left: Logo */}
        <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="flex flex-col leading-none group z-50">
          <span className="text-2xl md:text-3xl font-black tracking-tighter text-white">SPARTAN</span>
          <span className="text-[10px] md:text-xs font-medium tracking-[0.3em] text-gray-400 uppercase group-hover:text-red-500 transition-colors">
            Endurance
          </span>
        </a>

        {/* Center: Navigation Links (Desktop) */}
        <div className="hidden md:flex items-center gap-10 absolute left-1/2 -translate-x-1/2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="relative text-[11px] font-bold tracking-[0.15em] text-white/90 hover:text-white transition-colors duration-300 uppercase group"
            >
              {link.name}
              {/* Underline Animation */}
              <span className="absolute left-0 -bottom-1 w-full h-[1px] bg-red-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left"></span>
            </a>
          ))}
        </div>

        {/* Right: CTA Button */}
        <div className="hidden md:flex z-50">
          <a
            href="#tickets"
            onClick={(e) => handleNavClick(e, '#tickets')}
            className="group bg-[#CE0E2D] hover:bg-red-700 text-white px-8 py-3 rounded-full text-[11px] font-bold tracking-[0.15em] uppercase transition-all duration-300 shadow-[0_0_20px_rgba(206,14,45,0.4)] hover:shadow-[0_0_30px_rgba(206,14,45,0.6)] hover:scale-105 flex items-center gap-2"
          >
            Join Now
            <SafeIcon icon={FiArrowRight} className="text-sm group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-2xl text-white z-50 hover:text-red-500 transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <SafeIcon icon={isMobileMenuOpen ? FiX : FiMenu} />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed inset-0 bg-neutral-950/98 backdrop-blur-xl z-40 flex flex-col items-center justify-center p-6"
          >
            <div className="flex flex-col gap-10 text-center">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-4xl font-black text-white hover:text-red-600 uppercase tracking-tighter transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#tickets"
                onClick={(e) => handleNavClick(e, '#tickets')}
                className="mt-6 bg-[#CE0E2D] text-white px-10 py-4 rounded-full text-sm font-bold tracking-widest uppercase shadow-[0_10px_30px_rgba(206,14,45,0.4)]"
              >
                Join Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;