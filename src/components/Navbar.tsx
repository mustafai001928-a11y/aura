import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  MapPin, 
  Phone, 
  Menu as MenuIcon, 
  X, 
  Clock, 
  Calendar, 
  Wine, 
  ShieldCheck, 
  Globe,
  Mail
} from 'lucide-react';
import { CLUB_INFO } from '../data/clubData';
import { Language } from '../types';

interface NavbarProps {
  language: Language;
  setLanguage: (lang: Language) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ language, setLanguage }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isOpenNow, setIsOpenNow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);

    // Calculate if club is open (10 PM to 4 AM)
    const checkClubStatus = () => {
      const now = new Date();
      const hours = now.getHours();
      const open = hours >= 22 || hours < 4;
      setIsOpenNow(open);
    };
    checkClubStatus();
    const interval = setInterval(checkClubStatus, 60000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, []);

  const navLinks = [
    { 
      nameAr: 'الرئيسية', 
      nameEn: 'Home', 
      href: '#hero' 
    },
    { 
      nameAr: 'الفعاليات والحفلات', 
      nameEn: 'Events', 
      href: '#events' 
    },
    { 
      nameAr: 'أجنحة VIP', 
      nameEn: 'VIP Lounges', 
      href: '#vip-zones' 
    },
    { 
      nameAr: 'قائمة المشروبات والمأكولات', 
      nameEn: 'Menu & Shisha', 
      href: '#menu' 
    },
    { 
      nameAr: 'الأجواء والمسرح', 
      nameEn: 'Experience', 
      href: '#experience' 
    },
    { 
      nameAr: 'الموقع والتواصل', 
      nameEn: 'Location & Contact', 
      href: '#location' 
    }
  ];

  return (
    <header 
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#050505]/85 backdrop-blur-2xl border-b border-white/15 py-3.5 shadow-2xl shadow-black/90' 
          : 'bg-gradient-to-b from-[#050505]/90 via-[#050505]/40 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo & Status */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-gradient-to-tr from-[#D4AF37] to-amber-200 p-[2px] shadow-lg shadow-[#D4AF37]/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#050505] rounded-full flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-[#D4AF37] animate-pulse" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-['Cinzel',serif] text-lg sm:text-xl font-black tracking-tighter text-[#D4AF37] group-hover:brightness-125 transition-all">
                  AURA.NIGHT
                </span>
                <span className="hidden sm:inline-block px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-widest bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] rounded-full">
                  MIAMI USA
                </span>
              </div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/50 font-medium hidden sm:block">
                {language === 'ar' ? 'ديسكو ونايت كلوب ميامي بيتش الفاخر' : 'Miami Beach Luxury Nightclub & Lounge'}
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-white/70 hover:text-white hover:bg-white/10 rounded-xl transition-all backdrop-blur-sm"
              >
                {language === 'ar' ? link.nameAr : link.nameEn}
              </a>
            ))}
          </nav>

          {/* Right Action Area */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Status Pill */}
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-white/5 backdrop-blur-xl border border-white/15 rounded-full text-xs font-medium">
              <span className={`w-2 h-2 rounded-full ${isOpenNow ? 'bg-emerald-400 animate-ping' : 'bg-[#D4AF37]'}`} />
              <span className="text-white/80 text-xs">
                {isOpenNow 
                  ? (language === 'ar' ? 'السهرة قائمة الآن 🪩' : 'Party Active Now 🪩')
                  : (language === 'ar' ? 'يفتح 10:00 مساءً' : 'Opens 10:00 PM')
                }
              </span>
            </div>

            {/* Language Switcher */}
            <button
              id="lang-toggle-btn"
              onClick={() => {
                const nextLang = language === 'ar' ? 'en' : 'ar';
                setLanguage(nextLang);
                document.documentElement.setAttribute('lang', nextLang);
                document.documentElement.setAttribute('dir', nextLang === 'ar' ? 'rtl' : 'ltr');
              }}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-white bg-white/5 hover:bg-white/15 border border-white/20 backdrop-blur-xl rounded-xl transition-all cursor-pointer"
              title={language === 'ar' ? 'Switch to English' : 'التحويل للغة العربية'}
            >
              <Globe className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{language === 'ar' ? 'English' : 'العربية'}</span>
            </button>

            {/* Contact Info Pill (No booking button) */}
            <a
              id="navbar-contact-link"
              href="#location"
              className="px-4 py-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-black bg-[#D4AF37] hover:brightness-110 rounded-xl shadow-lg shadow-[#D4AF37]/25 hover:shadow-[#D4AF37]/45 transition-all transform hover:-translate-y-0.5 flex items-center gap-1.5"
            >
              <Phone className="w-4 h-4" />
              <span>{language === 'ar' ? 'معلومات التواصل' : 'Contact Us'}</span>
            </a>

            {/* Mobile Menu Button */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-white/70 hover:text-white bg-white/5 backdrop-blur-xl rounded-xl border border-white/15"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[64px] bg-[#050505]/95 border-b border-white/20 backdrop-blur-2xl px-5 pt-4 pb-8 space-y-4 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <span className="text-xs text-white/60 flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
              {language === 'ar' ? CLUB_INFO.workingHoursAr : CLUB_INFO.workingHoursEn}
            </span>
            <span className="text-xs font-semibold px-2 py-0.5 bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/40 rounded-full">
              {CLUB_INFO.ageLimit}
            </span>
          </div>

          <div className="space-y-1">
            {navLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-3.5 py-2.5 text-sm font-semibold uppercase tracking-wider text-white/80 hover:text-[#D4AF37] hover:bg-white/10 rounded-xl transition-all"
              >
                <span>{language === 'ar' ? link.nameAr : link.nameEn}</span>
                <span className="text-white/40">›</span>
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-white/10 flex flex-col gap-2.5">
            <a
              href={`tel:${CLUB_INFO.phone.replace(/\s+/g, '')}`}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 bg-[#D4AF37] hover:brightness-110 text-black font-bold uppercase tracking-wider rounded-xl shadow-xl flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5" />
              <span>{language === 'ar' ? 'هاتف افتراضي: ' : 'Virtual Phone: '}{CLUB_INFO.phone}</span>
            </a>
            <a
              href={`mailto:${CLUB_INFO.email}`}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-2.5 bg-white/5 border border-white/20 text-white/90 font-semibold rounded-xl flex items-center justify-center gap-2 backdrop-blur-md hover:bg-white/10 transition-colors text-xs"
            >
              <Mail className="w-4 h-4 text-[#D4AF37]" />
              <span>{CLUB_INFO.email}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

