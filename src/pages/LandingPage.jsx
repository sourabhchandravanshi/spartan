import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import StatusPanel from '../components/StatusPanel';
import NightRaceSection from '../components/NightRaceSection';
import MarqueeSection from '../components/MarqueeSection';
import UpcomingRaces from '../components/UpcomingRaces';
import RaceFormats from '../components/RaceFormats';
import CourseMaps from '../components/CourseMaps';
import JoinTheElite from '../components/JoinTheElite';
import SecureAccess from '../components/SecureAccess';
import CommandCenter from '../components/CommandCenter';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-neutral-950 text-white selection:bg-red-600 selection:text-white">
      <Navbar />
      <Hero />
      <StatusPanel />
      <NightRaceSection />
      <MarqueeSection />
      <UpcomingRaces />
      <MarqueeSection />
      <RaceFormats />
      <MarqueeSection />
      <CourseMaps />
      <JoinTheElite />
      <SecureAccess />
      <MarqueeSection text="JULY 2026 • AUGUST 2026 • JULY 2026 • AUGUST 2026 • " />
      <CommandCenter />
    </div>
  );
};

export default LandingPage;