import React, { useState } from 'react';
import { 
  MapPin, 
  Navigation, 
  Phone, 
  Mail, 
  Clock, 
  Car, 
  ShieldCheck, 
  ExternalLink, 
  Copy, 
  Check, 
  Sparkles,
  Share2
} from 'lucide-react';
import { CLUB_INFO } from '../data/clubData';
import { Language } from '../types';

interface LocationSectionProps {
  language: Language;
}

export const LocationSection: React.FC<LocationSectionProps> = ({ language }) => {
  const [copied, setCopied] = useState(false);

  const copyAddress = () => {
    navigator.clipboard.writeText(
      language === 'ar' ? CLUB_INFO.locationAr : CLUB_INFO.locationEn
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const wazeUrl = `https://waze.com/ul?ll=${CLUB_INFO.lat},${CLUB_INFO.lng}&navigate=yes`;
  const appleMapsUrl = `https://maps.apple.com/?q=AURA+Nightclub+Miami&ll=${CLUB_INFO.lat},${CLUB_INFO.lng}`;
  const uberUrl = `https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff[latitude]=${CLUB_INFO.lat}&dropoff[longitude]=${CLUB_INFO.lng}&dropoff[nickname]=AURA%20Miami`;

  return (
    <section id="location" className="py-24 bg-[#050505] relative border-t border-white/10 overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/3 right-1/4 w-[450px] h-[450px] bg-[#D4AF37] opacity-10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[450px] h-[450px] bg-[#722F37] opacity-15 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/15 backdrop-blur-xl text-[#D4AF37] text-xs font-bold uppercase tracking-widest mb-4">
            <MapPin className="w-4 h-4 text-[#D4AF37]" />
            <span>{language === 'ar' ? 'الموقع وبيانات التواصل' : 'Location & Contacts'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white mb-4">
            {language === 'ar' ? 'موقعنا في ميامي بيتش - فلوريدا' : 'Prime South Beach Miami Destination'}
          </h2>
          <p className="text-white/70 text-sm sm:text-base leading-relaxed">
            {language === 'ar' 
              ? 'يقع نايت كلوب وديسكو أورا ميامي على طريق أوشن درايف الشهير في ساوث بيتش، مع مدخل فندقي خاص وخدمة صف سيارات فاخرة (Valet).'
              : 'Located on the iconic Ocean Drive in South Beach Miami, Florida, conveniently accessible with dedicated VIP valet & private entrance.'
            }
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left / Info Column (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* Address Card */}
            <div className="p-6 sm:p-7 rounded-3xl backdrop-blur-2xl bg-white/5 border border-white/15 shadow-xl space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/15 flex items-center justify-center text-[#D4AF37] backdrop-blur-md">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white tracking-tight">
                      {language === 'ar' ? 'العنوان والموقع' : 'Official Address'}
                    </h3>
                    <p className="text-xs text-white/50">
                      {language === 'ar' ? 'ميامي بيتش، فلوريدا، الولايات المتحدة' : 'Miami Beach, Florida, USA'}
                    </p>
                  </div>
                </div>

                <button
                  onClick={copyAddress}
                  className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/15 text-white/80 hover:text-white border border-white/15 text-xs font-semibold flex items-center gap-1.5 cursor-pointer backdrop-blur-md transition-colors"
                  title="Copy address"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-[#D4AF37]" />}
                  <span>{copied ? (language === 'ar' ? 'تم النسخ' : 'Copied') : (language === 'ar' ? 'نسخ' : 'Copy')}</span>
                </button>
              </div>

              <p className="text-sm text-white/90 leading-relaxed font-medium bg-white/5 p-3.5 rounded-2xl border border-white/10 backdrop-blur-md">
                {language === 'ar' ? CLUB_INFO.locationAr : CLUB_INFO.locationEn}
              </p>

              {/* Coordinates */}
              <div className="text-xs text-[#D4AF37] font-mono flex items-center gap-2">
                <span>GPS: {CLUB_INFO.lat}, {CLUB_INFO.lng}</span>
              </div>
            </div>

            {/* Hours & Contact */}
            <div className="p-6 sm:p-7 rounded-3xl backdrop-blur-2xl bg-white/5 border border-white/15 shadow-xl space-y-4">
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/15 flex items-center justify-center text-[#D4AF37] backdrop-blur-md">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">
                    {language === 'ar' ? 'مواعيد العمل والسهر' : 'Operating Hours'}
                  </h4>
                  <p className="text-xs text-[#D4AF37] font-semibold">
                    {language === 'ar' ? CLUB_INFO.workingHoursAr : CLUB_INFO.workingHoursEn}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-white/10">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">
                    {language === 'ar' ? 'هاتف الاستفسار الافتراضي' : 'Virtual Inquiries Line'}
                  </h4>
                  <p className="text-xs text-white/70 font-mono">
                    {CLUB_INFO.phoneDisplay}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-white/10">
                <div className="w-10 h-10 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">
                    {language === 'ar' ? 'البريد الإلكتروني الافتراضي' : 'Virtual Email Contact'}
                  </h4>
                  <p className="text-xs text-white/70 font-mono">
                    {CLUB_INFO.email}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-white/10">
                <div className="w-10 h-10 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                  <Car className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">
                    {language === 'ar' ? 'خدمة صف السيارات الفندقية' : 'VIP Valet Parking'}
                  </h4>
                  <p className="text-xs text-white/50">
                    {language === 'ar' ? 'طاقم صف سيارات مدرب ومواقف محروسة' : 'Professional Valet & 24/7 Security Guarded'}
                  </p>
                </div>
              </div>

            </div>

            {/* Quick Navigation App Launchers */}
            <div className="p-5 rounded-3xl bg-white/5 backdrop-blur-2xl border border-white/15">
              <span className="block text-xs font-bold text-white/80 uppercase tracking-wider mb-3">
                {language === 'ar' ? 'فتح الاتجاهات مباشرة عبر تطبيقك المفضل:' : 'Open Directions in Navigation Apps:'}
              </span>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <a
                  href={CLUB_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2.5 bg-white/5 hover:bg-white/15 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors border border-white/15 backdrop-blur-md"
                >
                  <MapPin className="w-3.5 h-3.5 text-red-400" />
                  <span>Google</span>
                </a>

                <a
                  href={wazeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2.5 bg-white/5 hover:bg-white/15 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors border border-white/15 backdrop-blur-md"
                >
                  <Navigation className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Waze</span>
                </a>

                <a
                  href={appleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2.5 bg-white/5 hover:bg-white/15 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors border border-white/15 backdrop-blur-md"
                >
                  <MapPin className="w-3.5 h-3.5 text-blue-400" />
                  <span>Apple</span>
                </a>

                <a
                  href={uberUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2.5 bg-white/5 hover:bg-white/15 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors border border-white/15 backdrop-blur-md"
                >
                  <Car className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Uber</span>
                </a>
              </div>
            </div>

          </div>

          {/* Right / Interactive Map Column (7 cols) */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative flex-1 min-h-[420px] rounded-3xl overflow-hidden border border-white/20 shadow-2xl backdrop-blur-2xl bg-white/5">
              
              {/* Responsive Google Maps Embed */}
              <iframe
                title="AURA Nightclub & Disco Miami Location Map"
                src={`https://maps.google.com/maps?q=${CLUB_INFO.lat},${CLUB_INFO.lng}&hl=${language}&z=16&output=embed`}
                className="w-full h-full min-h-[420px] border-0 filter grayscale-[20%] contrast-[110%]"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

              {/* Floating Map Badge in Frosted Glass */}
              <div className="absolute top-4 left-4 right-4 sm:right-auto sm:max-w-xs p-4 bg-[#050505]/90 backdrop-blur-2xl rounded-2xl border border-white/20 shadow-2xl z-10">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#D4AF37] animate-ping" />
                  <span className="font-['Cinzel',serif] text-xs font-black tracking-tight text-[#D4AF37]">
                    AURA MIAMI
                  </span>
                </div>
                <p className="text-xs text-white/80">
                  {language === 'ar' ? 'نايت كلوب وديسكو أورا ميامي' : 'AURA Nightclub & Lounge Miami'}
                </p>
                <a
                  href={CLUB_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 inline-flex items-center gap-1 text-xs font-bold text-[#D4AF37] hover:underline"
                >
                  <span>{language === 'ar' ? 'فتح في تطبيق Google Maps' : 'Open in Google Maps App'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

