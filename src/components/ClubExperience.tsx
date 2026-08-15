import React, { useState } from 'react';
import { 
  Sparkles, 
  Flame, 
  Music, 
  Volume2, 
  Eye, 
  ShieldCheck, 
  Crown, 
  Waves,
  X
} from 'lucide-react';
import { Language } from '../types';

interface ClubExperienceProps {
  language: Language;
}

export const ClubExperience: React.FC<ClubExperienceProps> = ({ language }) => {
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  const highlights = [
    {
      icon: Volume2,
      titleAr: 'نظام صوتي كريستالي فائق النقاء',
      titleEn: 'Funktion-One & Void Sound System',
      descAr: 'توزيع صوتي احترافي 360 درجة يمنحك تجربة استماع وغمر حسي غير مسبوق في ميامي.',
      descEn: 'State-of-the-art acoustic architecture engineered for maximum clarity and deep, punchy club resonance in Miami Beach.',
      image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=800&auto=format&fit=crop'
    },
    {
      icon: Eye,
      titleAr: 'عروض ليزر وإضاءة تفاعلية 4K',
      titleEn: 'Dynamic 3D Laser & Light Show',
      descAr: 'مؤثرات بصرية متحركة، ألعاب نارية باردة (Cold Sparklers)، وشاشات LED عملاقة محيطية.',
      descEn: 'Synchronized visual lighting rigs, cold pyro effects, and ceiling laser matrix designed by top stage engineers.',
      image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=800&auto=format&fit=crop'
    },
    {
      icon: Crown,
      titleAr: 'خدمة كبار الشخصيات VIP والشموع',
      titleEn: 'Royal Bottle Parades & Sparklers',
      descAr: 'مواكب استعراضية مضيئة لتقديم زجاجات الشامبانيا والطلبات الخاصة مع بطاقات مخصصة.',
      descEn: 'Spectacular illuminated bottle presentations with sparkler fanfare, personalized signs, and VIP flair.',
      image: 'https://images.unsplash.com/photo-1578736641330-3155e606cd40?q=80&w=800&auto=format&fit=crop'
    },
    {
      icon: Waves,
      titleAr: 'إطلالة بانورامية على أوشن درايف ميامي',
      titleEn: 'Ocean Drive & Miami Skyline',
      descAr: 'تراس خارجي وداخلي يطل على أضواء ساوث بيتش ميامي مع أجواء نسيم البحر وشيشة فاخرة.',
      descEn: 'Open-air and glass-enclosed lounges with direct views of the vibrant Ocean Drive and Miami Beach skyline.',
      image: 'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?q=80&w=800&auto=format&fit=crop'
    }
  ];

  const gallery = [
    {
      url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1000&auto=format&fit=crop',
      titleAr: 'أجواء الرقص والحفلات الصاخبة',
      titleEn: 'Dance Floor Energy'
    },
    {
      url: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?q=80&w=1000&auto=format&fit=crop',
      titleAr: 'البار المضيء وكوكتيلات المكسولوجي',
      titleEn: 'Illuminated Bar & Mixology'
    },
    {
      url: 'https://images.unsplash.com/photo-1545128485-c400e7702796?q=80&w=1000&auto=format&fit=crop',
      titleAr: 'استعراضات الغناء الشرقي الحي',
      titleEn: 'Live Superstar Vocalists'
    },
    {
      url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1000&auto=format&fit=crop',
      titleAr: 'منصة الـ DJ المركزية والمؤثرات',
      titleEn: 'Center DJ Booth & Atmosphere'
    },
    {
      url: 'https://images.unsplash.com/photo-1578736641330-3155e606cd40?q=80&w=1000&auto=format&fit=crop',
      titleAr: 'أجنحة الـ VIP الملكية',
      titleEn: 'Royal VIP Lounges'
    },
    {
      url: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=1000&auto=format&fit=crop',
      titleAr: 'احتفالات أعياد الميلاد والمناسبات',
      titleEn: 'Celebrations & Birthdays'
    }
  ];

  return (
    <section id="experience" className="py-24 bg-[#050505] relative border-t border-white/10 overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-[#722F37] opacity-15 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-[450px] h-[450px] bg-[#D4AF37] opacity-10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/15 backdrop-blur-xl text-[#D4AF37] text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span>{language === 'ar' ? 'الأجواء والتقنيات' : 'The AURA Experience'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white mb-4">
            {language === 'ar' ? 'فخامة المعايير العالمية في قلب ميامي' : 'World-Class Nightclub Standards in Miami Beach'}
          </h2>
          <p className="text-white/70 text-sm sm:text-base leading-relaxed">
            {language === 'ar' 
              ? 'كل تفصيلة في أورا ميامي صُممت لتأخذك في رحلة حماسية مليئة بالإثارة والبهجة، من أرقى النظم الصوتية إلى أروع عروض الإضاءة والخدمة.'
              : 'Engineered down to the finest acoustic and visual detail to ensure an unforgettable, electrifying nightlife spectacle in Miami.'
            }
          </p>
        </div>

        {/* 4 Feature Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-16">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="rounded-3xl overflow-hidden backdrop-blur-2xl border border-white/15 bg-white/5 hover:bg-white/10 hover:border-white/30 transition-all p-6 flex flex-col justify-between shadow-xl"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/15 flex items-center justify-center text-[#D4AF37] mb-5 backdrop-blur-md">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 leading-snug tracking-tight">
                    {language === 'ar' ? item.titleAr : item.titleEn}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/60 leading-relaxed mb-4">
                    {language === 'ar' ? item.descAr : item.descEn}
                  </p>
                </div>
                <div className="h-36 rounded-2xl overflow-hidden mt-2 bg-[#050505]">
                  <img
                    src={item.image}
                    alt={language === 'ar' ? item.titleAr : item.titleEn}
                    className="w-full h-full object-cover filter brightness-90 hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Photo Gallery Grid */}
        <div className="mt-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
              <Eye className="w-5 h-5 text-[#D4AF37]" />
              <span>{language === 'ar' ? 'معرض صور الأجواء والفعاليات' : 'Atmosphere Photo Gallery'}</span>
            </h3>
            <span className="text-xs text-white/50 font-medium">
              {language === 'ar' ? 'اضغط لتكبير الصورة' : 'Click image to expand'}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {gallery.map((photo, i) => (
              <div
                key={i}
                onClick={() => setSelectedPhoto(photo.url)}
                className="group relative h-40 sm:h-48 rounded-2xl overflow-hidden border border-white/15 bg-white/5 cursor-pointer backdrop-blur-md shadow-lg hover:border-[#D4AF37]/50 transition-all"
              >
                <img
                  src={photo.url}
                  alt={language === 'ar' ? photo.titleAr : photo.titleEn}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 filter brightness-85"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-2.5 flex items-end">
                  <span className="text-[11px] font-bold text-[#D4AF37] line-clamp-1">
                    {language === 'ar' ? photo.titleAr : photo.titleEn}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Lightbox Modal */}
        {selectedPhoto && (
          <div 
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-2xl flex items-center justify-center p-4"
            onClick={() => setSelectedPhoto(null)}
          >
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-6 right-6 p-3 bg-white/10 text-white hover:text-[#D4AF37] rounded-full border border-white/20 backdrop-blur-md cursor-pointer transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src={selectedPhoto}
              alt="Club view expanded"
              className="max-w-full max-h-[85vh] rounded-3xl object-contain border border-white/20 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        )}

      </div>
    </section>
  );
};

