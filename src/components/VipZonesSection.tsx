import React from 'react';
import { 
  Crown, 
  Users, 
  Sparkles, 
  CheckCircle2, 
  ShieldCheck, 
  Flame,
  Wine,
  Phone
} from 'lucide-react';
import { VIP_ZONES, CLUB_INFO } from '../data/clubData';
import { Language, VipZone } from '../types';

interface VipZonesSectionProps {
  language: Language;
}

export const VipZonesSection: React.FC<VipZonesSectionProps> = ({ language }) => {
  return (
    <section id="vip-zones" className="py-24 bg-[#050505] relative border-t border-white/10 overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-[#722F37] opacity-15 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[450px] h-[450px] bg-[#D4AF37] opacity-10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/15 backdrop-blur-xl text-[#D4AF37] text-xs font-bold uppercase tracking-widest mb-4">
            <Crown className="w-4 h-4 text-[#D4AF37]" />
            <span>{language === 'ar' ? 'أجنحة وطاولات كبار الشخصيات' : 'VIP Lounges & Seating Zones'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white mb-4">
            {language === 'ar' ? 'أجنحة السهر الملكية في ميامي بيتش' : 'Luxury VIP Lounges in Miami Beach'}
          </h2>
          <p className="text-white/70 text-sm sm:text-base leading-relaxed">
            {language === 'ar' 
              ? 'صممت أجنحة أورا ميامي لتوفر أعلى مستويات الخصوصية والراحة مع خدمة مضيف خاص، إطلالة مباشرة على المسرح، واستعراض الزجاجات المضيئة.'
              : 'Our bespoke VIP areas provide ultimate privacy, personal butler service, panoramic stage views, and unforgettable bottle sparkler rituals.'
            }
          </p>
        </div>

        {/* Zones Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {VIP_ZONES.map((zone) => (
            <div
              key={zone.id}
              className={`rounded-3xl overflow-hidden backdrop-blur-2xl border transition-all duration-300 flex flex-col justify-between ${
                zone.popular 
                  ? 'border-[#D4AF37]/50 bg-white/10 shadow-2xl shadow-black/80 ring-1 ring-[#D4AF37]/30' 
                  : 'border-white/15 bg-white/5 hover:bg-white/10 hover:border-white/30 shadow-xl'
              }`}
            >
              {/* Image & Badges */}
              <div className="relative h-64 sm:h-72 overflow-hidden bg-[#050505]">
                <img
                  src={zone.image}
                  alt={language === 'ar' ? zone.nameAr : zone.nameEn}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-90"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent" />
                
                {/* Top Badges */}
                <div className="absolute top-4 right-4 flex items-center gap-2">
                  {zone.badge && (
                    <span className="px-3.5 py-1 text-xs font-black uppercase tracking-wider bg-[#D4AF37] text-black rounded-full shadow-xl">
                      {zone.badge}
                    </span>
                  )}
                </div>

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-[#050505]/80 backdrop-blur-xl rounded-xl border border-white/20 text-xs font-semibold text-white">
                    <Users className="w-4 h-4 text-[#D4AF37]" />
                    <span>{zone.capacity}</span>
                  </div>

                  <div className="px-3 py-1.5 bg-[#D4AF37] text-black rounded-xl text-xs font-black shadow-xl">
                    {language === 'ar' ? 'الحد الأدنى للاستهلاك:' : 'Min Spend:'} ${zone.minSpendUsd.toLocaleString()} USD
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-black text-white mb-2 tracking-tight">
                    {language === 'ar' ? zone.nameAr : zone.nameEn}
                  </h3>
                  
                  <p className="text-sm text-white/70 mb-6 leading-relaxed">
                    {language === 'ar' ? zone.descriptionAr : zone.descriptionEn}
                  </p>

                  {/* Features List */}
                  <div className="space-y-2.5 mb-8">
                    {(language === 'ar' ? zone.featuresAr : zone.featuresEn).map((feat, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/80">
                        <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Inquiry Info (No booking buttons) */}
                <div className="pt-5 border-t border-white/10 flex items-center justify-between gap-4">
                  <div className="text-xs text-white/60 font-medium">
                    {language === 'ar' ? 'خدمة ضيافة فندقية 5 نجوم' : '5-Star Luxury VIP Hospitality'}
                  </div>

                  <a
                    href="#location"
                    className="px-5 py-2.5 bg-white/10 hover:bg-[#D4AF37] text-white hover:text-black font-bold uppercase tracking-wider text-xs rounded-xl border border-white/20 hover:border-[#D4AF37] transition-all flex items-center gap-2"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{language === 'ar' ? 'للاستفسار والتواصل' : 'Contact Inquiries'}</span>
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

