import React from 'react';
import { Phone, Mail, MessageSquare } from 'lucide-react';
import { CLUB_INFO } from '../data/clubData';
import { Language } from '../types';

interface FloatingActionsProps {
  language: Language;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ language }) => {
  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3 pointer-events-auto">
      
      {/* Quick Email Inquiry Button */}
      <a
        href={`mailto:${CLUB_INFO.email}`}
        className="group flex items-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white/20 text-[#D4AF37] font-bold rounded-full shadow-2xl shadow-black/80 backdrop-blur-xl border border-white/20 hover:scale-105 transition-all"
        title="Email Concierge"
      >
        <Mail className="w-4 h-4 text-[#D4AF37]" />
        <span className="hidden sm:inline-block text-xs font-semibold text-white">
          {CLUB_INFO.email}
        </span>
      </a>

      {/* Quick Direct Call Button */}
      <a
        href={`tel:${CLUB_INFO.phone}`}
        className="group flex items-center gap-2 px-4 py-2.5 bg-[#D4AF37] hover:brightness-110 text-black font-bold rounded-full shadow-2xl shadow-[#D4AF37]/30 border border-white/25 hover:scale-105 transition-all"
        title={language === 'ar' ? 'اتصال للاستفسار' : 'Call Inquiries'}
      >
        <Phone className="w-4 h-4 text-black" />
        <span className="text-xs font-bold font-mono">
          {CLUB_INFO.phoneDisplay}
        </span>
      </a>

    </div>
  );
};

