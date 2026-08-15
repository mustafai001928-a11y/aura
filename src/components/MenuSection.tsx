import React, { useState } from 'react';
import { 
  Wine, 
  GlassWater, 
  Flame, 
  Sparkles, 
  Search, 
  UtensilsCrossed, 
  Check, 
  Layers 
} from 'lucide-react';
import { MENU_ITEMS } from '../data/clubData';
import { Language, MenuItem } from '../types';

interface MenuSectionProps {
  language: Language;
}

export const MenuSection: React.FC<MenuSectionProps> = ({ language }) => {
  const [selectedCat, setSelectedCat] = useState<'all' | 'cocktails' | 'champagne' | 'platters' | 'bites' | 'shisha'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = selectedCat === 'all' || item.category === selectedCat;
    const query = searchQuery.toLowerCase().trim();
    if (!query) return matchesCategory;

    const matchesName = 
      item.nameAr.toLowerCase().includes(query) || 
      item.nameEn.toLowerCase().includes(query) ||
      item.descriptionAr.toLowerCase().includes(query) ||
      item.descriptionEn.toLowerCase().includes(query);

    return matchesCategory && matchesName;
  });

  const categories = [
    { id: 'all', nameAr: 'جميع القائمة', nameEn: 'Full Menu', icon: Layers },
    { id: 'cocktails', nameAr: 'كوكتيلات ميكسولوجي', nameEn: 'Signature Cocktails', icon: Wine },
    { id: 'champagne', nameAr: 'شامبانيا وزجاجات VIP', nameEn: 'Champagne & Bottles', icon: Sparkles },
    { id: 'platters', nameAr: 'صواني ومقبلات فاخرة', nameEn: 'Gourmet Platters', icon: UtensilsCrossed },
    { id: 'bites', nameAr: 'سوشي وسلايدرز وسناكس', nameEn: 'Sushi & Gourmet Bites', icon: UtensilsCrossed },
    { id: 'shisha', nameAr: 'شيشة ميدوز كريستال', nameEn: 'Artisan Shisha', icon: Flame },
  ];

  return (
    <section id="menu" className="py-24 bg-[#050505] relative border-t border-white/10 overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-1/4 w-[450px] h-[450px] bg-[#D4AF37] opacity-10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-[#722F37] opacity-15 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/15 backdrop-blur-xl text-[#D4AF37] text-xs font-bold uppercase tracking-widest mb-4">
            <Wine className="w-4 h-4 text-[#D4AF37]" />
            <span>{language === 'ar' ? 'قائمة المشروبات والمأكولات والشيشة' : 'Drinks, Gourmet Bites & Shisha'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white mb-4">
            {language === 'ar' ? 'تجربة تذوق وضيافة ملكية في ميامي' : 'Mastercrafted Flavors & Bottle Rituals'}
          </h2>
          <p className="text-white/70 text-sm sm:text-base leading-relaxed">
            {language === 'ar' 
              ? 'نقدم تشكيلة مختارة بعناية من أفخر أنواع الشامبانيا المضيئة، الكوكتيلات المحضرة بماء الذهب، وأشهى المأكولات المعدة لسهرات ميامي الفاخرة.'
              : 'Curated illuminated vintage bottles, 24k gold-infused mixology cocktails, gourmet sushi boats, and Czech crystal shisha on Ocean Drive.'
            }
          </p>
        </div>

        {/* Controls: Category Selector, Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-white/10">
          
          {/* Categories */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCat(cat.id as any)}
                  className={`px-4 py-2.5 rounded-2xl text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer ${
                    selectedCat === cat.id
                      ? 'bg-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/25'
                      : 'bg-white/5 text-white/70 hover:text-white hover:bg-white/10 border border-white/10 backdrop-blur-md'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{language === 'ar' ? cat.nameAr : cat.nameEn}</span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative flex-1 md:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              type="text"
              placeholder={language === 'ar' ? 'بحث في القائمة...' : 'Search items...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-white/5 border border-white/15 rounded-xl text-xs sm:text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] backdrop-blur-md transition-colors"
            />
          </div>

        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="rounded-3xl overflow-hidden backdrop-blur-2xl border border-white/15 bg-white/5 hover:bg-white/10 hover:border-white/30 transition-all shadow-xl flex flex-col justify-between"
            >
              {/* Image & Tags */}
              <div className="relative h-48 overflow-hidden bg-[#050505]">
                <img
                  src={item.image}
                  alt={language === 'ar' ? item.nameAr : item.nameEn}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/30 to-transparent" />
                
                {/* Floating Tags */}
                <div className="absolute top-3 right-3 flex flex-wrap gap-1.5">
                  {item.tags?.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider bg-[#D4AF37] text-black rounded-full shadow-lg"
                    >
                      {t}
                    </span>
                  ))}
                  {item.popular && (
                    <span className="px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider bg-amber-300 text-black rounded-full shadow-lg">
                      ★ {language === 'ar' ? 'الأكثر طلباً' : 'Popular'}
                    </span>
                  )}
                </div>
              </div>

              {/* Text info */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-lg font-bold text-white tracking-tight leading-snug">
                      {language === 'ar' ? item.nameAr : item.nameEn}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-white/60 leading-relaxed mb-4">
                    {language === 'ar' ? item.descriptionAr : item.descriptionEn}
                  </p>
                </div>

                {/* Price Display */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs text-white/50">
                    {item.alcoholic ? (language === 'ar' ? 'مشروب فاخر 🍸' : 'Premium Beverage 🍸') : (language === 'ar' ? 'طبق شيف مميز 🍽️' : 'Chef Special 🍽️')}
                  </span>
                  
                  <span className="text-lg font-black text-[#D4AF37] font-mono">
                    ${item.priceUsd} USD
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

