import React from 'react';
import { 
  Sparkles, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ShieldCheck, 
  Crown 
} from 'lucide-react';
import { CLUB_INFO } from '../data/clubData';
import { Language } from '../types';

interface FooterProps {
  language: Language;
}

export const Footer: React.FC<FooterProps> = ({ language }) => {
  return (
    <footer className="bg-[#050505] text-white/70 border-t border-white/10 pt-16 pb-12 relative overflow-hidden">
      
      {/* Subtle Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/20 p-[2px] backdrop-blur-xl">
                <div className="w-full h-full bg-[#050505]/80 rounded-[14px] flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-[#D4AF37]" />
                </div>
              </div>
              <span className="font-['Cinzel',serif] text-xl font-black text-white tracking-widest">
                AURA MIAMI
              </span>
            </div>

            <p className="text-xs sm:text-sm text-white/60 leading-relaxed">
              {language === 'ar' 
                ? 'ديسكو ونايت كلوب أورا ميامي - عنوان السهرات الفاخرة، الموسيقى العالمية، وأرقى خدمة VIP في قلب ساوث بيتش ميامي، فلوريدا.'
                : 'AURA Nightclub & Lounge Miami — The pinnacle of luxury nightlife, world-class DJs, and lavish VIP hospitality on South Beach Ocean Drive.'
              }
            </p>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/5 border border-white/15 text-[#D4AF37] rounded-full text-xs font-semibold backdrop-blur-md">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{CLUB_INFO.ageLimit} • {language === 'ar' ? 'أزواج ومجموعات VIP' : 'Couples & Mixed Groups'}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4 flex items-center gap-1.5">
              <Crown className="w-4 h-4 text-[#D4AF37]" />
              <span>{language === 'ar' ? 'روابط سريعة' : 'Quick Navigation'}</span>
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <a href="#events" className="hover:text-[#D4AF37] transition-colors">
                  {language === 'ar' ? 'جدول الفعاليات الأسبوعية' : 'Weekly Events Schedule'}
                </a>
              </li>
              <li>
                <a href="#vip-zones" className="hover:text-[#D4AF37] transition-colors">
                  {language === 'ar' ? 'أجنحة وطاولات VIP' : 'VIP Seating & Lounges'}
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#D4AF37] transition-colors">
                  {language === 'ar' ? 'قائمة المشروبات والشيشة' : 'Drinks, Bites & Shisha Menu'}
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-[#D4AF37] transition-colors">
                  {language === 'ar' ? 'الأجواء والمسرح ومعرض الصور' : 'Visuals & Photo Gallery'}
                </a>
              </li>
              <li>
                <a href="#location" className="hover:text-[#D4AF37] transition-colors">
                  {language === 'ar' ? 'الموقع وبيانات التواصل' : 'Location & Contacts'}
                </a>
              </li>
            </ul>
          </div>

          {/* Opening & Hours */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#D4AF37]" />
              <span>{language === 'ar' ? 'أوقات العمل' : 'Opening Hours'}</span>
            </h4>
            <div className="space-y-3 text-xs sm:text-sm">
              <div>
                <span className="block text-white font-semibold">{language === 'ar' ? 'يومياً (7 أيام بالأسبوع):' : 'Every Day (7 Nights):'}</span>
                <span className="text-[#D4AF37] font-bold font-mono">10:00 PM – 05:00 AM</span>
              </div>
              <div>
                <span className="block text-white font-semibold">{language === 'ar' ? 'كود الملابس:' : 'Dress Code:'}</span>
                <span className="text-white/50 text-xs">
                  {language === 'ar' ? CLUB_INFO.dressCodeAr : CLUB_INFO.dressCodeEn}
                </span>
              </div>
              <div>
                <span className="block text-white font-semibold">{language === 'ar' ? 'صف السيارات:' : 'Valet Service:'}</span>
                <span className="text-white/50 text-xs">{language === 'ar' ? 'خدمة فندقية متاحة 24/7' : '24/7 Valet Parking'}</span>
              </div>
            </div>
          </div>

          {/* Location & Virtual Contacts Link */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#D4AF37]" />
              <span>{language === 'ar' ? 'بيانات التواصل الافتراضية' : 'Virtual Contacts'}</span>
            </h4>
            <div className="space-y-3 text-xs sm:text-sm">
              <p className="text-white/70">
                {language === 'ar' ? CLUB_INFO.locationAr : CLUB_INFO.locationEn}
              </p>

              <div className="text-white/80 pt-1 space-y-1.5">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                  <span className="font-mono text-[#D4AF37] font-bold">{CLUB_INFO.phoneDisplay}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                  <span className="text-xs text-white/70 truncate">{CLUB_INFO.email}</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <div>
            © {new Date().getFullYear()} {language === 'ar' ? 'أورا نايت كلوب ميامي AURA MIAMI. جميع الحقوق محفوظة.' : 'AURA Nightclub & Lounge Miami. All Rights Reserved.'}
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[11px] text-white/40">
              {language === 'ar' ? CLUB_INFO.isVirtualNoticeAr : CLUB_INFO.isVirtualNoticeEn}
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};

