import React from 'react';
import SafeIcon from '../common/SafeIcon';
import * as FiIcons from 'react-icons/fi';

const Footer = () => {
  const { FiInstagram, FiFacebook, FiTwitter, FiYoutube } = FiIcons;

  return (
    <footer className="bg-neutral-950 border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-3xl font-black uppercase italic text-white mb-6">Spartan<span className="text-red-600">Race</span></h2>
            <p className="text-gray-400 max-w-sm mb-6">
              The world's leading obstacle race company. We are a community of millions of athletes dedicated to pushing limits and breaking barriers.
            </p>
            <div className="flex gap-4">
              {[FiInstagram, FiFacebook, FiTwitter, FiYoutube].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-red-600 transition-colors">
                  <SafeIcon icon={Icon} />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6">Event</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-red-500 transition-colors">Races</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">Schedule</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">Results</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">Photos</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6">Support</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-red-500 transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">Volunteers</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">Press</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>&copy; 2024 Spartan Race Inc. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;