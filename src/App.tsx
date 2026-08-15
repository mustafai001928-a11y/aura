import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { EventsSchedule } from './components/EventsSchedule';
import { VipZonesSection } from './components/VipZonesSection';
import { MenuSection } from './components/MenuSection';
import { ClubExperience } from './components/ClubExperience';
import { LocationSection } from './components/LocationSection';
import { ReviewsAndFaq } from './components/ReviewsAndFaq';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { Language } from './types';

export default function App() {
  const [language, setLanguage] = useState<Language>('ar');

  return (
    <div className={`min-h-screen bg-[#050505] text-white selection:bg-[#D4AF37]/30 selection:text-[#FFF6D1] relative overflow-hidden ${
      language === 'ar' ? 'font-[\'Cairo\',sans-serif]' : 'font-[\'Outfit\',sans-serif]'
    }`}>
      
      {/* Global Ambient Glow Orbs for Frosted Glass Refraction */}
      <div className="fixed top-[-100px] left-[-100px] w-[500px] h-[500px] bg-[#D4AF37] opacity-15 rounded-full blur-[140px] pointer-events-none z-0 animate-float-glow" />
      <div className="fixed bottom-[-150px] right-[-50px] w-[600px] h-[600px] bg-[#722F37] opacity-20 rounded-full blur-[160px] pointer-events-none z-0" />
      <div className="fixed top-1/2 right-1/4 w-[400px] h-[400px] bg-[#D4AF37] opacity-10 rounded-full blur-[150px] pointer-events-none z-0" />
      
      {/* Top Fixed Header */}
      <Navbar
        language={language}
        setLanguage={setLanguage}
      />

      {/* Main Sections */}
      <main className="relative z-10">
        {/* Hero Section with Live Club Atmosphere & Virtual Contacts */}
        <Hero
          language={language}
        />

        {/* Weekly Events & Party Lineup */}
        <EventsSchedule
          language={language}
        />

        {/* VIP Seating & Private Lounges */}
        <VipZonesSection
          language={language}
        />

        {/* Mastercrafted Drinks, Platters & Artisan Shisha Menu */}
        <MenuSection
          language={language}
        />

        {/* Acoustic Sound, Laser Visuals & Atmosphere Gallery */}
        <ClubExperience
          language={language}
        />

        {/* Interactive Location, Google Maps & Directions */}
        <LocationSection
          language={language}
        />

        {/* Guest Reviews & Club Policy FAQs */}
        <ReviewsAndFaq
          language={language}
        />
      </main>

      {/* Footer */}
      <Footer
        language={language}
      />

      {/* Floating Action Concierge Bar with Virtual Phone & Email */}
      <FloatingActions
        language={language}
      />

    </div>
  );
}

