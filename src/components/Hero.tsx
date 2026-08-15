import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, 
  MapPin, 
  Calendar, 
  Music, 
  Volume2, 
  VolumeX, 
  ShieldCheck, 
  Flame, 
  ArrowRight,
  ArrowLeft,
  ChevronDown,
  Phone,
  Mail,
  Wine
} from 'lucide-react';
import { CLUB_INFO } from '../data/clubData';
import { Language } from '../types';

interface HeroProps {
  language: Language;
}

export const Hero: React.FC<HeroProps> = ({ language }) => {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<any>(null);

  // Audio synthesizer for atmospheric club beat preview
  const toggleClubVibeAudio = () => {
    if (isPlayingAudio) {
      if (audioContextRef.current) {
        audioContextRef.current.close();
        audioContextRef.current = null;
      }
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      setIsPlayingAudio(false);
      return;
    }

    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      audioContextRef.current = ctx;

      // Play rhythmic four-on-the-floor club beat with warm bass
      let step = 0;
      const playKick = () => {
        if (!audioContextRef.current || audioContextRef.current.state === 'closed') return;
        const now = audioContextRef.current.currentTime;
        
        // Kick oscillator
        const osc = audioContextRef.current.createOscillator();
        const gain = audioContextRef.current.createGain();
        osc.frequency.setValueAtTime(130, now);
        osc.frequency.exponentialRampToValueAtTime(35, now + 0.15);
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        
        osc.connect(gain);
        gain.connect(audioContextRef.current.destination);
        osc.start(now);
        osc.stop(now + 0.22);

        // Hi-hat on offbeat
        if (step % 2 === 1) {
          const hatNode = audioContextRef.current.createOscillator();
          const hatGain = audioContextRef.current.createGain();
          hatNode.type = 'highpass' as any;
          hatNode.frequency.setValueAtTime(8000, now);
          hatGain.gain.setValueAtTime(0.04, now);
          hatGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
          hatNode.connect(hatGain);
          hatGain.connect(audioContextRef.current.destination);
          hatNode.start(now);
          hatNode.stop(now + 0.06);
        }

        step = (step + 1) % 4;
      };

      timerRef.current = setInterval(playKick, 480);
      setIsPlayingAudio(true);
    } catch (e) {
      console.log('Audio playback preview not supported in this frame', e);
    }
  };

  useEffect(() => {
    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close().catch(() => {});
      }
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  const ArrowIcon = language === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <section 
      id="hero" 
      className="relative min-h-[92vh] lg:min-h-screen flex items-center justify-center pt-28 pb-20 overflow-hidden bg-[#050505]"
    >
      {/* Background Ambience & Lighting Visuals */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/75 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/95 via-transparent to-[#050505]/95 z-10" />
        
        {/* Atmosphere Image */}
        <img 
          src="https://images.unsplash.com/photo-1566737236500-c8ac43014a67?q=80&w=2000&auto=format&fit=crop" 
          alt="AURA Nightclub Miami Atmosphere" 
          className="w-full h-full object-cover object-center scale-105 filter brightness-40 contrast-125"
          loading="eager"
        />

        {/* Dynamic Colorful Frosted Glow Spots */}
        <div className="absolute top-1/4 left-1/4 w-[420px] h-[420px] bg-[#D4AF37] opacity-20 rounded-full blur-[140px] pointer-events-none animate-pulse-gold" />
        <div className="absolute bottom-1/3 right-1/4 w-[480px] h-[480px] bg-[#722F37] opacity-25 rounded-full blur-[150px] pointer-events-none" />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* Virtual Notice Banner */}
        <div className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 backdrop-blur-xl text-amber-200 text-xs">
          <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>{language === 'ar' ? CLUB_INFO.isVirtualNoticeAr : CLUB_INFO.isVirtualNoticeEn}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left / Main Headline Column (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left rtl:lg:text-right">
            
            {/* Tag / Eyebrow */}
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-4">
              <span className="text-[#D4AF37] font-bold tracking-[0.3em] uppercase text-xs">
                {language === 'ar' ? 'أرقى سهرات ميامي بيتش الليلية' : 'The Premier Miami Nightlife'}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
              <span className="text-white/60 text-xs tracking-wider">{CLUB_INFO.ageLimit}</span>
            </div>

            {/* Main Display Title with Italic Stroke & Gold Finish */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl xl:text-[80px] font-black uppercase tracking-tight text-white mb-6 leading-[0.98]">
              {language === 'ar' ? (
                <>
                  <span className="block text-2xl sm:text-4xl font-medium text-white/90 mb-2">
                    عالم السهر والرفاهية في أمريكا
                  </span>
                  <span className="block font-['Cinzel',serif] text-[#D4AF37] text-5xl sm:text-7xl xl:text-8xl tracking-tight">
                    AURA MIAMI
                  </span>
                  <span className="block text-3xl sm:text-5xl font-bold italic gold-stroke-text mt-2">
                    NIGHTCLUB & LOUNGE
                  </span>
                </>
              ) : (
                <>
                  <span className="block italic">IGNITE</span>
                  <span className="block">YOUR <span className="gold-stroke-text italic">NIGHT</span></span>
                  <span className="block text-2xl sm:text-4xl font-['Cinzel',serif] text-[#D4AF37] font-bold tracking-wider mt-2">
                    AT AURA MIAMI BEACH
                  </span>
                </>
              )}
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-white/70 max-w-xl mb-8 leading-relaxed font-normal mx-auto lg:mx-0">
              {language === 'ar' 
                ? 'استمتع بأفخم الحفلات في قلب ساوث بيتش ميامي على أوشن درايف الشهير. عروض حية لألمع النجوم، أشهر الـ DJs العالميين، إضاءة ليزر عالمية، وتراس بانورامي مطل على شاطئ ميامي.'
                : 'Experience the electric pulse of South Beach Miami on Ocean Drive. Exclusive live sets, golden atmosphere, and an unforgettable journey through sound and luxury.'
              }
            </p>

            {/* Action Buttons in Frosted Theme (No booking buttons) */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-8">
              
              <a
                id="hero-explore-events-btn"
                href="#events"
                className="px-8 py-4 bg-[#D4AF37] hover:brightness-110 text-black font-bold uppercase tracking-widest text-xs sm:text-sm rounded-xl shadow-2xl shadow-[#D4AF37]/30 hover:scale-105 transition-all flex items-center justify-center gap-2 group"
              >
                <Sparkles className="w-4 h-4 text-black group-hover:rotate-12 transition-transform" />
                <span>{language === 'ar' ? 'جدول الفعاليات الأسبوعي' : 'Weekly Events'}</span>
                <ArrowIcon className="w-4 h-4 text-black group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#menu"
                className="px-8 py-4 border border-white/20 bg-white/5 backdrop-blur-md hover:bg-white/15 text-white font-bold uppercase tracking-widest text-xs sm:text-sm rounded-xl transition-all flex items-center justify-center gap-2"
              >
                <Wine className="w-4 h-4 text-[#D4AF37]" />
                <span>{language === 'ar' ? 'قائمة المشروبات والشيشة' : 'Explore Menu'}</span>
              </a>

              <a
                href="#location"
                className="px-6 py-4 border border-[#D4AF37]/40 bg-white/5 backdrop-blur-md hover:bg-[#D4AF37]/15 text-[#D4AF37] font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#D4AF37]" />
                <span>{language === 'ar' ? 'معلومات التواصل والموقع' : 'Contact & Location'}</span>
              </a>

            </div>

            {/* Club Audio Vibe Synthesizer Bar */}
            <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-2xl max-w-fit mx-auto lg:mx-0">
              <button
                onClick={toggleClubVibeAudio}
                className={`p-2 rounded-xl transition-colors cursor-pointer ${
                  isPlayingAudio 
                    ? 'bg-[#D4AF37] text-black shadow-md shadow-[#D4AF37]/40' 
                    : 'bg-white/10 text-[#D4AF37] hover:bg-white/20'
                }`}
                title={language === 'ar' ? 'تشغيل / إيقاف نبض السهرة الموسيقي' : 'Toggle Club Beats Preview'}
              >
                {isPlayingAudio ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>
              
              <div className="text-left rtl:text-right text-xs">
                <span className="block font-bold text-white">
                  {isPlayingAudio 
                    ? (language === 'ar' ? 'نبض الديسكو يعمل 🎶' : 'Club Beat Playing 🎶')
                    : (language === 'ar' ? 'استمع لنبض السهرة الموسيقي' : 'Listen to Live Club Beats')
                  }
                </span>
                <span className="text-[10px] text-white/50 tracking-wider uppercase">
                  Funktion-One Acoustic Audio Miami
                </span>
              </div>

              {isPlayingAudio && (
                <div className="flex items-center gap-1 h-4 px-1">
                  <span className="w-1 bg-[#D4AF37] h-3 animate-pulse rounded-full" />
                  <span className="w-1 bg-[#D4AF37] h-4 animate-ping rounded-full" />
                  <span className="w-1 bg-[#D4AF37] h-2 animate-bounce rounded-full" />
                  <span className="w-1 bg-[#D4AF37] h-3.5 animate-pulse rounded-full" />
                </div>
              )}
            </div>

          </div>

          {/* Right / Frosted Glass Feature Card (5 cols) */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="w-full p-6 sm:p-8 rounded-3xl border border-white/20 bg-white/10 backdrop-blur-2xl shadow-2xl relative overflow-hidden text-left rtl:text-right">
              
              {/* Corner Live Tonight Tag */}
              <div className="absolute top-0 right-0 px-4 py-2 bg-[#D4AF37] text-black text-[10px] font-black uppercase tracking-widest">
                {language === 'ar' ? 'سهرة ميامي' : 'Miami Nights'}
              </div>

              <div className="flex items-center gap-2 mb-6">
                <Flame className="w-5 h-5 text-[#D4AF37]" />
                <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight">
                  {language === 'ar' ? 'الحفلة الأبرز هذا الأسبوع' : "Weekly Highlights"}
                </h3>
              </div>

              <div className="space-y-6">
                
                {/* Live Artist Box */}
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#D4AF37] to-amber-200 flex items-center justify-center text-black font-black text-sm shrink-0">
                    AURA
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-white text-sm truncate">
                      {language === 'ar' ? 'سهرة الخميس والجمعة اللاتينية والهاوس' : 'Weekend Gala & Deep House'}
                    </p>
                    <p className="text-xs text-white/50 font-mono">
                      {language === 'ar' ? 'كبار النجوم & DJ • 10 PM حتى الفجر' : 'Superstar Vocals & DJ • 10 PM - Late'}
                    </p>
                  </div>
                </div>

                {/* Contact Card Inside Feature Card */}
                <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-2.5">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#D4AF37] block">
                    {language === 'ar' ? 'بيانات التواصل الافتراضية:' : 'Virtual Contact Channels:'}
                  </span>
                  
                  <div className="flex items-center gap-2.5 text-xs text-white/90 font-mono">
                    <Phone className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                    <span>{CLUB_INFO.phoneDisplay}</span>
                  </div>

                  <div className="flex items-center gap-2.5 text-xs text-white/90">
                    <Mail className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                    <span className="truncate">{CLUB_INFO.email}</span>
                  </div>
                </div>

                {/* VIP Perks */}
                <div className="pt-4 border-t border-white/10">
                  <p className="text-[10px] text-white/50 font-bold uppercase tracking-widest mb-3">
                    {language === 'ar' ? 'مميزات أورا نايت كلوب ميامي' : 'Venue Highlights'}
                  </p>
                  <ul className="text-xs sm:text-sm space-y-2 text-white/80">
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full shrink-0"></div>
                      <span>{language === 'ar' ? 'إطلالة بانورامية على أوشن درايف ومسرح الحفلات' : 'Ocean Drive & stage panoramic view'}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full shrink-0"></div>
                      <span>{language === 'ar' ? 'خدمة مضيف خاص وموكب شموع واستعراضات' : 'Private butler & sparkler bottle parade'}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full shrink-0"></div>
                      <span>{language === 'ar' ? 'خدمة صف سيارات فندقية مجانية Valet' : 'Complimentary luxury valet service'}</span>
                    </li>
                  </ul>
                </div>

                {/* Card Contact CTA */}
                <a 
                  href="#location"
                  className="w-full py-3.5 rounded-xl border border-[#D4AF37] text-[#D4AF37] font-bold uppercase text-xs tracking-widest hover:bg-[#D4AF37] hover:text-black transition-colors flex items-center justify-center gap-2"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{language === 'ar' ? 'موقع النادي وخرائط Google' : 'Location & Google Maps'}</span>
                </a>

              </div>
            </div>
          </div>

        </div>

        {/* Bottom Feature Badges Bar in Frosted Glass */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-16 pt-8 border-t border-white/10">
          <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 text-center">
            <div className="text-[#D4AF37] font-black text-lg mb-0.5">10:00 PM - 5 AM</div>
            <div className="text-white/60 text-xs font-medium">{language === 'ar' ? 'سهرات يومية راقية' : 'Daily Elite Nights'}</div>
          </div>
          <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 text-center">
            <div className="text-[#D4AF37] font-black text-lg mb-0.5">VIP Lounges</div>
            <div className="text-white/60 text-xs font-medium">{language === 'ar' ? 'أجنحة خاصة ومضيف مخصص' : 'Exclusive VIP Suites'}</div>
          </div>
          <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 text-center">
            <div className="text-[#D4AF37] font-black text-lg mb-0.5">Miami Skyline</div>
            <div className="text-white/60 text-xs font-medium">{language === 'ar' ? 'تراس بانورامي وشيشة فاخرة' : 'Ocean Terrace & Shisha'}</div>
          </div>
          <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 text-center">
            <div className="text-[#D4AF37] font-black text-lg mb-0.5">24/7 Valet</div>
            <div className="text-white/60 text-xs font-medium">{language === 'ar' ? 'خدمة صف سيارات فندقية' : 'Luxury Valet Parking'}</div>
          </div>
        </div>

      </div>

      {/* Down indicator */}
      <a 
        href="#events" 
        className="absolute bottom-3 left-1/2 -translate-x-1/2 text-white/40 hover:text-[#D4AF37] transition-colors animate-bounce p-2"
        aria-label="Scroll down"
      >
        <ChevronDown className="w-5 h-5" />
      </a>
    </section>
  );
};
