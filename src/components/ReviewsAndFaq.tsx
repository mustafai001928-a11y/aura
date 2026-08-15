import React, { useState } from 'react';
import { 
  Star, 
  ChevronDown, 
  ChevronUp, 
  HelpCircle, 
  MessageSquareQuote, 
  ShieldCheck, 
  MapPin 
} from 'lucide-react';
import { GUEST_REVIEWS, FAQS, CLUB_INFO } from '../data/clubData';
import { Language } from '../types';

interface ReviewsAndFaqProps {
  language: Language;
}

export const ReviewsAndFaq: React.FC<ReviewsAndFaqProps> = ({ language }) => {
  const [openFaq, setOpenFaq] = useState<string | null>(FAQS[0].id);

  return (
    <section id="faq" className="py-24 bg-[#050505] relative border-t border-white/10 overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/3 left-1/4 w-[450px] h-[450px] bg-[#D4AF37] opacity-10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-[#722F37] opacity-15 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Guest Reviews Section */}
        <div className="mb-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/15 backdrop-blur-xl text-[#D4AF37] text-xs font-bold uppercase tracking-widest mb-4">
              <Star className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
              <span>{language === 'ar' ? 'آراء وتجارب رواد السهرة' : 'Guest Reviews & Ratings'}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white mb-4">
              {language === 'ar' ? 'ماذا يقول ضيوفنا عن سهرات أورا ميامي' : 'What Our VIP Guests Say About AURA'}
            </h2>
            <div className="flex items-center justify-center gap-2 text-[#D4AF37] text-sm font-bold">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
                ))}
              </div>
              <span className="text-white font-mono font-bold">4.9 / 5.0</span>
              <span className="text-white/50 font-normal">
                {language === 'ar' ? '(تقييمات موثقة على خرائط Google)' : '(Verified on Google Maps)'}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {GUEST_REVIEWS.map((rev) => (
              <div
                key={rev.id}
                className="p-6 sm:p-7 rounded-3xl backdrop-blur-2xl bg-white/5 border border-white/15 hover:border-white/30 hover:bg-white/10 transition-all flex flex-col justify-between shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={rev.avatar}
                        alt={rev.name}
                        className="w-11 h-11 rounded-full object-cover border border-[#D4AF37]/50"
                        loading="lazy"
                      />
                      <div>
                        <h4 className="text-sm font-bold text-white tracking-tight">{rev.name}</h4>
                        <span className="text-[11px] text-white/50">{rev.date}</span>
                      </div>
                    </div>

                    <div className="flex items-center">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                      ))}
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed italic mb-4">
                    "{language === 'ar' ? rev.commentAr : rev.commentEn}"
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-white/50">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-red-400" />
                    {rev.source}
                  </span>
                  <span className="text-[#D4AF37] font-semibold">
                    {language === 'ar' ? 'ضيف VIP موثق' : 'Verified VIP Guest'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQs Accordion */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/15 backdrop-blur-xl text-[#D4AF37] text-xs font-bold uppercase tracking-widest mb-4">
              <HelpCircle className="w-4 h-4 text-[#D4AF37]" />
              <span>{language === 'ar' ? 'الأسئلة الشائعة وقواعد النادي' : 'Club Policy & FAQs'}</span>
            </div>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-white">
              {language === 'ar' ? 'كل ما تحتاج معرفته قبل زيارتك' : 'Frequently Asked Questions'}
            </h3>
          </div>

          <div className="space-y-3.5">
            {FAQS.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-2xl backdrop-blur-2xl bg-white/5 border border-white/15 overflow-hidden transition-colors shadow-lg"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                    className="w-full p-5 text-left rtl:text-right flex items-center justify-between gap-4 cursor-pointer hover:bg-white/5 transition-colors"
                  >
                    <span className="text-sm sm:text-base font-bold text-white tracking-tight">
                      {language === 'ar' ? faq.questionAr : faq.questionEn}
                    </span>
                    <div className="p-1 rounded-full bg-white/10 text-[#D4AF37] backdrop-blur-md">
                      {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-2 text-xs sm:text-sm text-white/70 leading-relaxed border-t border-white/10 bg-black/30 animate-in fade-in duration-200">
                      {language === 'ar' ? faq.answerAr : faq.answerEn}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
