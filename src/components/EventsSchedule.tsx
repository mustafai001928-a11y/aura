import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  Sparkles, 
  Music, 
  UserCheck, 
  Tag, 
  Flame, 
  Phone, 
  Filter,
  Info 
} from 'lucide-react';
import { UPCOMING_EVENTS, CLUB_INFO } from '../data/clubData';
import { Language, EventItem } from '../types';

interface EventsScheduleProps {
  language: Language;
}

export const EventsSchedule: React.FC<EventsScheduleProps> = ({ language }) => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'weekend' | 'oriental' | 'house'>('all');

  const filteredEvents = UPCOMING_EVENTS.filter((ev) => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'weekend') return ev.id.includes('thu') || ev.id.includes('fri') || ev.id.includes('sat');
    if (selectedFilter === 'oriental') return ev.id.includes('oriental') || ev.id.includes('thu');
    if (selectedFilter === 'house') return ev.id.includes('afro') || ev.id.includes('disco');
    return true;
  });

  return (
    <section id="events" className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Subtle Background Glows */}
      <div className="absolute top-1/2 left-0 w-[450px] h-[450px] bg-[#D4AF37] opacity-10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-[450px] h-[450px] bg-[#722F37] opacity-15 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/15 backdrop-blur-xl text-[#D4AF37] text-xs font-bold uppercase tracking-widest mb-4">
            <Flame className="w-4 h-4 text-[#D4AF37]" />
            <span>{language === 'ar' ? 'جدول الفعاليات والحفلات' : 'Weekly Party Lineup'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white mb-4">
            {language === 'ar' ? 'أقوى سهرات ميامي الحية' : 'Miami’s Electrifying Night Lineup'}
          </h2>
          <p className="text-white/70 text-sm sm:text-base leading-relaxed">
            {language === 'ar' 
              ? 'سهرات أسطورية في قلب ساوث بيتش ميامي تجمع بين ألمع نجوم الغناء وأشهر فناني الـ DJ العالميين مع عروض ضوئية ساحرة.'
              : 'Legendary nights in South Beach Miami featuring elite vocalists, international DJs, mesmerizing laser choreographies, and vibrant VIP vibes.'
            }
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            <button
              onClick={() => setSelectedFilter('all')}
              className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-2xl transition-all cursor-pointer ${
                selectedFilter === 'all'
                  ? 'bg-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/30 scale-105'
                  : 'bg-white/5 text-white/70 hover:text-white hover:bg-white/10 border border-white/10 backdrop-blur-md'
              }`}
            >
              {language === 'ar' ? 'جميع الحفلات' : 'All Events'}
            </button>
            <button
              onClick={() => setSelectedFilter('weekend')}
              className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-2xl transition-all cursor-pointer ${
                selectedFilter === 'weekend'
                  ? 'bg-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/30 scale-105'
                  : 'bg-white/5 text-white/70 hover:text-white hover:bg-white/10 border border-white/10 backdrop-blur-md'
              }`}
            >
              {language === 'ar' ? 'عطلة نهاية الأسبوع (الخميس والجمعة)' : 'Weekend (Thu - Sat)'}
            </button>
            <button
              onClick={() => setSelectedFilter('oriental')}
              className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-2xl transition-all cursor-pointer ${
                selectedFilter === 'oriental'
                  ? 'bg-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/30 scale-105'
                  : 'bg-white/5 text-white/70 hover:text-white hover:bg-white/10 border border-white/10 backdrop-blur-md'
              }`}
            >
              {language === 'ar' ? 'ليالي شرقية وطرب' : 'Oriental Gala & Stars'}
            </button>
            <button
              onClick={() => setSelectedFilter('house')}
              className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-2xl transition-all cursor-pointer ${
                selectedFilter === 'house'
                  ? 'bg-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/30 scale-105'
                  : 'bg-white/5 text-white/70 hover:text-white hover:bg-white/10 border border-white/10 backdrop-blur-md'
              }`}
            >
              {language === 'ar' ? 'هاوس، تكنو وديسكو ريترو' : 'House, Techno & Disco'}
            </button>
          </div>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredEvents.map((ev) => (
            <div
              key={ev.id}
              className={`group relative rounded-3xl overflow-hidden backdrop-blur-2xl border transition-all duration-300 flex flex-col justify-between ${
                ev.featured 
                  ? 'border-[#D4AF37]/50 bg-white/10 shadow-2xl shadow-black/80 ring-1 ring-[#D4AF37]/30' 
                  : 'border-white/15 bg-white/5 hover:bg-white/10 hover:border-white/30 shadow-xl'
              }`}
            >
              {/* Event Image Banner */}
              <div className="relative h-56 sm:h-60 overflow-hidden bg-[#050505]">
                <img
                  src={ev.image}
                  alt={language === 'ar' ? ev.titleAr : ev.titleEn}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-90"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent" />
                
                {/* Tag Badge */}
                <div className="absolute top-3 right-3 z-10">
                  <span className="px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider bg-[#050505]/80 text-[#D4AF37] border border-[#D4AF37]/40 rounded-full backdrop-blur-xl shadow-lg">
                    {language === 'ar' ? ev.tagAr : ev.tagEn}
                  </span>
                </div>

                {/* Day Badge */}
                <div className="absolute bottom-3 left-3 z-10">
                  <div className="flex items-center gap-1.5 px-3 py-1 bg-[#050505]/80 rounded-xl border border-white/20 text-xs font-bold text-white backdrop-blur-md">
                    <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>{language === 'ar' ? ev.dayAr : ev.dayEn}</span>
                  </div>
                </div>
              </div>

              {/* Event Content */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-[#D4AF37] font-semibold mb-2 font-mono">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {ev.timeStr}
                    </span>
                    <span>
                      {language === 'ar' ? 'الدخول من:' : 'Entry:'} ${ev.entryPriceUsd} USD
                    </span>
                  </div>

                  <h3 className="text-xl font-black text-white mb-2 group-hover:text-[#D4AF37] transition-colors leading-snug tracking-tight">
                    {language === 'ar' ? ev.titleAr : ev.titleEn}
                  </h3>

                  <div className="flex items-center gap-1.5 text-xs text-white/70 font-medium mb-3">
                    <Music className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                    <span className="truncate">{language === 'ar' ? ev.djOrArtistAr : ev.djOrArtistEn}</span>
                  </div>

                  <p className="text-xs sm:text-sm text-white/60 line-clamp-2 leading-relaxed mb-6">
                    {language === 'ar' ? ev.descriptionAr : ev.descriptionEn}
                  </p>
                </div>

                {/* Contact Inquiry Info Bar (No booking button) */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  <span className="text-[11px] uppercase tracking-wider text-white/50 font-medium flex items-center gap-1">
                    <Info className="w-3 h-3 text-[#D4AF37]" />
                    {language === 'ar' ? 'الدخول 21+ بالهوية' : 'Age 21+ with ID'}
                  </span>
                  
                  <a
                    href="#location"
                    className="px-3.5 py-2 bg-white/10 hover:bg-[#D4AF37] text-white hover:text-black font-bold uppercase tracking-wider text-xs rounded-xl border border-white/20 hover:border-[#D4AF37] transition-all flex items-center gap-1.5"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#D4AF37] group-hover:text-black" />
                    <span>{language === 'ar' ? 'استفسار وتواصل' : 'Inquire'}</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
