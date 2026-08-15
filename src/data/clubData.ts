import { EventItem, VipZone, MenuItem, ReviewItem, FaqItem } from '../types';

export const CLUB_INFO = {
  nameAr: 'ديسكو ونايت كلوب أورا ميامي',
  nameEn: 'AURA Nightclub & Lounge Miami',
  brandName: 'AURA MIAMI',
  taglineAr: 'عاصمة السهر الأمريكي الفاخر وأقوى الحفلات العالمية في ميامي بيتش',
  taglineEn: 'The Epicenter of Miami Luxury Nightlife & World-Class Entertainment',
  cityAr: 'ميامي بيتش، فلوريدا، الولايات المتحدة الأمريكية',
  cityEn: 'Miami Beach, Florida, United States',
  locationAr: '1000 أوشن درايف، ساوث بيتش، ميامي بيتش، فلوريدا 33139، الولايات المتحدة الأمريكية',
  locationEn: '1000 Ocean Drive, South Beach, Miami Beach, FL 33139, USA',
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=1000+Ocean+Drive+Miami+Beach+FL+33139+USA',
  lat: 25.7816,
  lng: -80.1300,
  phone: '+1 (305) 555-0199',
  phoneDisplay: '+1 (305) 555-0199 / +1 (800) 555-AURA',
  whatsapp: '+13055550199',
  email: 'contact@aura-miami-dummy.com',
  emailDisplay: 'contact@aura-miami-dummy.com / vip@aura-usa-virtual.com',
  workingHoursAr: 'يومياً من 10:00 مساءً حتى 5:00 صباحاً (توقيت شرق أمريكا)',
  workingHoursEn: 'Daily: 10:00 PM – 5:00 AM (EST)',
  dressCodeAr: 'أنيق وفاخر / ستايل ميامي الراقي (Upscale Glamour / Miami Chic)',
  dressCodeEn: 'Upscale Glamour / Miami Chic (No athletic wear, flip-flops, or beachwear)',
  ageLimit: '21+',
  doorPolicyAr: 'الدخول 21+ للأزواج والمجموعات والـ VIP برخصة قيادة أمريكية سارية أو جواز سفر دولي',
  doorPolicyEn: 'Strictly 21+ with valid US Driver’s License, State ID, or International Passport',
  isVirtualNoticeAr: 'تنبيه: أرقام الهواتف والبريد الإلكتروني المعروضة هي بيانات افتراضية وغير حقيقية للتواصل والاستعراض.',
  isVirtualNoticeEn: 'Note: The phone numbers and email listed are fictional / dummy US contact details.'
};

export const UPCOMING_EVENTS: EventItem[] = [
  {
    id: 'event-thu-spectacular',
    titleAr: 'سهرة الخميس الذهبية - ليلة ميامي والموسيقى الحية',
    titleEn: 'Thursday Golden Spectacular | Celebrity Artists & Live DJ',
    dayAr: 'الخميس القادم',
    dayEn: 'Next Thursday',
    dateStr: '2026-08-20',
    timeStr: '10:30 PM - 05:00 AM',
    djOrArtistAr: 'سوبر ستار الموسيقى اللاتينية + DJ ماركو',
    djOrArtistEn: 'Latin Superstar Live + DJ Marco',
    genreAr: 'إيقاعات ميامي اللاتينية + أحدث نغمات الهاوس العالمية',
    genreEn: 'Miami Latin Fusion + Peak House Sets',
    descriptionAr: 'أقوى سهرات بداية عطلة نهاية الأسبوع على شاطئ ساوث بيتش في ميامي مع عرض ليزر متطور واستعراضات حية وموسيقى تمتد حتى الفجر.',
    descriptionEn: 'The ultimate weekend kickoff in South Beach Miami featuring celebrity vocalists, laser visuals, percussionists, and electrifying beats.',
    tagAr: 'الأكثر طلباً ⭐',
    tagEn: 'Most Popular ⭐',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1000&auto=format&fit=crop',
    featured: true,
    entryPriceUsd: 75
  },
  {
    id: 'event-fri-oriental-gala',
    titleAr: 'سهرة ميامي جالا نايت الكبرى - VIP Mega Gala',
    titleEn: 'South Beach Grand Gala | VIP Mega Night',
    dayAr: 'الجمعة',
    dayEn: 'Friday',
    dateStr: '2026-08-21',
    timeStr: '10:00 PM - 05:00 AM',
    djOrArtistAr: 'فرقة أورا الاستعراضية + نخبة فناني الهيب هوب والهاوس',
    djOrArtistEn: 'AURA Showband + International Vocalists & DJs',
    genreAr: 'ميكس عالمي + إيقاعات حية وموسيقى إلكترونية',
    genreEn: 'Global EDM Hits + Live Percussion & Hip-Hop Fusion',
    descriptionAr: 'ليلة الجمعة الأيقونية في ميامي التي تجمع بين أضواء المدينة الساحرة وعروض الألعاب النارية واستعراض الزجاجات المضيئة.',
    descriptionEn: 'The iconic Friday celebration in Miami: pulsating rhythms, world-class dancers, bottle sparklers, and pure luxury.',
    tagAr: 'حفلة VIP خاصة',
    tagEn: 'Exclusive VIP Gala',
    image: 'https://images.unsplash.com/photo-1545128485-c400e7702796?q=80&w=1000&auto=format&fit=crop',
    featured: true,
    entryPriceUsd: 100
  },
  {
    id: 'event-sat-afro-house',
    titleAr: 'أفرو ديب هاوس ومهرجان السهر العالمي',
    titleEn: 'Afro & Melodic Deep House Saturday',
    dayAr: 'السبت',
    dayEn: 'Saturday',
    dateStr: '2026-08-22',
    timeStr: '10:30 PM - 05:00 AM',
    djOrArtistAr: 'DJ إيبيزا العالمي + دي جي ميامي ريزيدنت',
    djOrArtistEn: 'Guest DJ from Ibiza + Miami Resident DJ',
    genreAr: 'أفرو هاوس وميلوديك تكنو',
    genreEn: 'Afro House & Melodic Techno',
    descriptionAr: 'رحلة سمعية بصرية تأخذك إلى أرقى مهرجانات الموسيقى الإلكترونية العالمية في ميامي بصوت عالي النقاء Funktion-One.',
    descriptionEn: 'An immersive sonic journey bringing the vibes of Ibiza and Tulum straight to Miami Beach with crystal-clear acoustics.',
    tagAr: 'موسيقى عالمية 🎧',
    tagEn: 'Global Vibes 🎧',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1000&auto=format&fit=crop',
    entryPriceUsd: 60
  },
  {
    id: 'event-tue-ladies-glam',
    titleAr: 'ليلة السيدات الراقية - Miami Ladies Glam & Cocktails',
    titleEn: 'Miami Ladies Glam & Free Cocktail Tasting',
    dayAr: 'الثلاثاء',
    dayEn: 'Tuesday',
    dateStr: '2026-08-25',
    timeStr: '10:00 PM - 04:00 AM',
    djOrArtistAr: 'DJ صوفيا (سيت كوميرشال وهيب هوب أمريكي)',
    djOrArtistEn: 'DJ Sophia (Commercial & R&B/Hip-Hop)',
    genreAr: 'هيب هوب، آر آند بي، وتوب 40 بيلبورد',
    genreEn: 'Hip-Hop, R&B & US Billboard Top 40',
    descriptionAr: 'مشروبات مجانية ترحيبية للسيدات حتى منتصف الليل وهدايا حصرية وجلسات تصوير VIP مميزة.',
    descriptionEn: 'Complimentary welcome cocktails for ladies till midnight, photo ops, and high-energy R&B beats.',
    tagAr: 'دخول مجاني للسيدات 🍸',
    tagEn: 'Free for Ladies 🍸',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1000&auto=format&fit=crop',
    entryPriceUsd: 40
  },
  {
    id: 'event-wed-retro-disco',
    titleAr: 'ديسكو ريترو ميامي - نوستالجيا الثمانينات والتسعينات',
    titleEn: 'Retro 80s/90s Disco Euphoria Miami',
    dayAr: 'الأربعاء',
    dayEn: 'Wednesday',
    dateStr: '2026-08-26',
    timeStr: '10:30 PM - 04:30 AM',
    djOrArtistAr: 'دي جي ستوديو 54 ريترو',
    djOrArtistEn: 'DJ Retro Studio 54 Vibes',
    genreAr: 'ديسكو كلاسيك وسينثويف أمريكي',
    genreEn: 'Classic Disco, Synthwave & 80s/90s Anthems',
    descriptionAr: 'استرجع أروع ذكريات الديسكو الكلاسيكية مع كرات الديسكو العملاقة وإيقاعات الرقص الحماسية وأجواء ساوث بيتش الشهيرة.',
    descriptionEn: 'Relive the golden disco era under giant glittering disco balls with timeless dance floor anthems on Ocean Drive.',
    tagAr: 'ليلة النوستالجيا 🪩',
    tagEn: 'Nostalgia Night 🪩',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1000&auto=format&fit=crop',
    entryPriceUsd: 50
  }
];

export const VIP_ZONES: VipZone[] = [
  {
    id: 'royal-diamond-booth',
    nameAr: 'جناح الرويال دايموند VIP (Royal Diamond Lounge)',
    nameEn: 'Royal Diamond VIP Lounge',
    capacity: '8 - 15 ضيف',
    minSpendUsd: 3500,
    descriptionAr: 'الجناح الأكثر فخامة بجوار المسرح الرئيسي مباشرة مع خدمة مضيف خاص ومشروبات فاخرة واستقبال VIP خاص.',
    descriptionEn: 'The most exclusive elevated booth right in front of the live stage with private dedicated butler and premium bottle sparklers.',
    featuresAr: [
      'مضيف خاص مخصص (Dedicated Butler)',
      'إطلالة مباشرة ممتازة على المسرح والـ DJ',
      'زجاجة شامبانيا فاخرة + طبق سوشي ومقبلات ملكي',
      'دخول سريع Fast-Track + خدمة صف سيارات فندقية Valet'
    ],
    featuresEn: [
      'Dedicated personal butler & bottle host',
      'Prime unobstructed stage & DJ panoramic view',
      'Complimentary premium Champagne bottle + Royal platter',
      'VIP Fast-Track entrance & priority Valet parking'
    ],
    image: 'https://images.unsplash.com/photo-1578736641330-3155e606cd40?q=80&w=1000&auto=format&fit=crop',
    badge: 'الأفخم VIP 👑',
    popular: true
  },
  {
    id: 'stage-front-booth',
    nameAr: 'طاولات الفرونت ستيج (Front Stage Circle)',
    nameEn: 'Front Stage Circle Tables',
    capacity: '4 - 8 ضيوف',
    minSpendUsd: 2000,
    descriptionAr: 'في قلب الحدث بجوار حلبة الرقص ومكبرات الصوت عالية النقاء مع إمكانية التفاعل الحي مع النجوم.',
    descriptionEn: 'Right in the pulsing heart of the dance floor next to the stage with seamless artist interaction.',
    featuresAr: [
      'طاولة مريحة بتصميم جلدي فاخر',
      'في قلب حلبة الرقص والعروض التفاعلية',
      'خدمة شموع واستعراض الزجاجات المضيئة',
      'موقف سيارات مجاني VIP Valet'
    ],
    featuresEn: [
      'Luxury leather booth seating',
      'Direct access to dancefloor action',
      'Bottle sparkler celebration shows',
      'Complimentary valet parking'
    ],
    image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=1000&auto=format&fit=crop',
    badge: 'طاقة عالية 🔥'
  },
  {
    id: 'miami-skyline-terrace',
    nameAr: 'لاونج تراس شاطئ ميامي والشيشة الفاخرة',
    nameEn: 'Miami Beach Ocean Terrace & Lounge',
    capacity: '4 - 6 ضيوف',
    minSpendUsd: 1200,
    descriptionAr: 'جلسة هادئة وراقية على التراس المفتوح المطل على أضواء ميامي والمحيط مع أفخر نكهات الشيشة والكوكتيلات.',
    descriptionEn: 'Chic breezy seating overlooking the glittering South Beach oceanfront with luxury artisan shisha and cocktails.',
    featuresAr: [
      'إطلالة ساحرة على أضواء ميامي بيتش وأوشن درايف',
      'شيشة كريستال فاخرة بأفضل النكهات الطبيعية',
      'أجواء راقية للمحادثات والاحتفالات الخاصة',
      'قائمة أطباق وسوشي حصرية'
    ],
    featuresEn: [
      'Panoramic South Beach & Ocean Drive view',
      'Artisan luxury crystal shisha blends',
      'Chic atmosphere for private conversations & gatherings',
      'Exclusive sushi & gourmet platter menu'
    ],
    image: 'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?q=80&w=1000&auto=format&fit=crop',
    badge: 'إطلالة ميامي 🌴'
  },
  {
    id: 'bar-high-tables',
    nameAr: 'طاولات البار العالية (Bar High Tops)',
    nameEn: 'Bar High Tops & Cocktail Lounge',
    capacity: '2 - 4 ضيوف',
    minSpendUsd: 600,
    descriptionAr: 'مثالية للأزواج والمجموعات الصغيرة الباحثة عن تذوق الكوكتيلات العالمية وسماع أروع الموسيقى.',
    descriptionEn: 'Perfect for couples and small groups enjoying mixology mastercraft cocktails and dynamic music.',
    featuresAr: [
      'مقاعد بار مريحة وموقع قريب من البار المضيء الرئيسي',
      'تذوق مباشر لأحدث ابتكارات البارتمندر',
      'مرونة عالية في الحركة والرقص'
    ],
    featuresEn: [
      'Comfortable high-top seating near main illuminated bar',
      'Direct service from award-winning mixologists',
      'Free movement to the main dancefloor'
    ],
    image: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?q=80&w=1000&auto=format&fit=crop'
  }
];

export const MENU_ITEMS: MenuItem[] = [
  // Signature Cocktails
  {
    id: 'c-golden-rush',
    nameAr: 'كوكتيل أورا الملكي بماء الذهب (AURA Golden Rush VIP)',
    nameEn: 'AURA Golden Rush Signature Cocktail',
    category: 'cocktails',
    descriptionAr: 'مزيج فاخر من الفودكا الفاخرة، رقائق الذهب الصالحة للشرب عيار 24، عصير الماراكويا، وقطرات الليمون الطازج مع لمسة روزماري.',
    descriptionEn: 'Premium vodka infused with edible 24k gold flakes, passion fruit elixir, fresh lime, and smoked rosemary.',
    priceUsd: 35,
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=600&auto=format&fit=crop',
    tags: ['Signature', '24k Gold'],
    popular: true,
    alcoholic: true
  },
  {
    id: 'c-miami-vice',
    nameAr: 'كوكتيل ميامي فايس (Miami Vice Luxury Fusion)',
    nameEn: 'Miami Vice Luxury Fusion',
    category: 'cocktails',
    descriptionAr: 'طبقات متجمدة من الفراولة الطازجة، كريمة جوز الهند، الروم الكاريبي المعتق، ولمسة ليمون منعشة.',
    descriptionEn: 'Layers of frozen strawberry purée, coconut cream, aged Caribbean rum, and botanical lime mist.',
    priceUsd: 28,
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=600&auto=format&fit=crop',
    popular: true,
    alcoholic: true
  },
  {
    id: 'c-sunset-punch',
    nameAr: 'غروب أوشن درايف (Ocean Drive Sunset Punch)',
    nameEn: 'Ocean Drive Sunset Punch',
    category: 'cocktails',
    descriptionAr: 'روم داكن معتق، عصير الرمان، لمسة من الأناناس المشوي، وسيرب القرفة الشرقية.',
    descriptionEn: 'Aged dark rum, ruby pomegranate reduction, grilled pineapple essence, and cinnamon spice.',
    priceUsd: 30,
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?q=80&w=600&auto=format&fit=crop',
    alcoholic: true
  },
  // Champagne & Bottles
  {
    id: 'b-dom-perignon',
    nameAr: 'شامبانيا دوم بيرينيون لومينوس (Dom Pérignon Luminous)',
    nameEn: 'Dom Pérignon Vintage Luminous Bottle',
    category: 'champagne',
    descriptionAr: 'الزجاجة المضيئة الأيقونية مع عرض ألعاب نارية وشموع نارية احتفالية خاصة.',
    descriptionEn: 'Iconic glowing bottle accompanied by a private sparkler parade and VIP celebration presentation.',
    priceUsd: 1250,
    image: 'https://images.unsplash.com/photo-1569919659476-f0852f6834b7?q=80&w=600&auto=format&fit=crop',
    tags: ['VIP Show', 'Vintage'],
    popular: true,
    alcoholic: true
  },
  {
    id: 'b-moet-chandon',
    nameAr: 'مويت آند شاندون آيس إمبريال (Moët & Chandon Ice)',
    nameEn: 'Moët & Chandon Ice Impérial',
    category: 'champagne',
    descriptionAr: 'شامبانيا منعشة تقدم مع الثلج والفواكه الاستوائية وأوراق النعناع.',
    descriptionEn: 'Served over chilled ice globes with fresh tropical fruits, mint sprigs, and sparklers.',
    priceUsd: 650,
    image: 'https://images.unsplash.com/photo-1594971475674-6a97f8fe8c2b?q=80&w=600&auto=format&fit=crop',
    alcoholic: true
  },
  {
    id: 'b-belvedere-magnum',
    nameAr: 'فودكا بيلفيدير ماغنوم 1.75 لتر مضيئة (Belvedere Magnum)',
    nameEn: 'Belvedere Vodka 1.75L Illuminated Magnum',
    category: 'spirits',
    descriptionAr: 'مع علب ريد بول، مياه غازية فاخرة، وعرض استعراضي للمائدة.',
    descriptionEn: 'Served with Red Bulls, luxury mixers, ice bucket, and illuminated presenter.',
    priceUsd: 600,
    image: 'https://images.unsplash.com/photo-1527061011665-3652c757a4d4?q=80&w=600&auto=format&fit=crop',
    tags: ['Bottle Service'],
    alcoholic: true
  },
  // Food & Platters
  {
    id: 'f-royal-mezze',
    nameAr: 'صينية المزّة الفاخرة مع ريش واغيو',
    nameEn: 'Gourmet Tapas & Wagyu Bites Platter',
    category: 'platters',
    descriptionAr: 'تشكيلة فاخرة من الكبيبة المقرمشة، سمبوسك الجبن، حمص بالترفل الأسود، كفتة مشوية، وخبز ساخن.',
    descriptionEn: 'Handmade kibbeh, artisanal cheese pastries, truffle hummus with confit beef, grilled skewers, and warm pita.',
    priceUsd: 75,
    image: 'https://images.unsplash.com/photo-1541544741938-0af808871cc0?q=80&w=600&auto=format&fit=crop',
    popular: true
  },
  {
    id: 'f-sushi-boat',
    nameAr: 'قارب السوشي الذهبي الفاخر (40 قطعة)',
    nameEn: 'Golden Dragon Sushi Boat (40 pcs)',
    category: 'bites',
    descriptionAr: 'تشكيلة رولز سلمون، تونة، جمبري كريسبي، كاليفورنيا رول، وقطع نيغيري طازجة مع لمسات الذهب الصالح للأكل.',
    descriptionEn: 'Fresh salmon nigiri, crispy prawn tempura rolls, spicy tuna volcano, and dragon rolls with gold leaf.',
    priceUsd: 135,
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=600&auto=format&fit=crop',
    tags: ['Fresh Daily', 'Chef Choice'],
    popular: true
  },
  {
    id: 'f-wagyu-sliders',
    nameAr: 'ميني برجر واغيو مع صوص الترفل الأسود',
    nameEn: 'Truffle Wagyu Sliders Trio',
    category: 'bites',
    descriptionAr: '3 قطع سلايدرز بلحم الواغيو الفاخر مع جبن الشيدر المعتق وصوص الترفل والمخلل المقرمش.',
    descriptionEn: 'Trio of prime Wagyu patties, melted mature cheddar, black truffle aioli, on brioche buns with crispy fries.',
    priceUsd: 42,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop'
  },
  // Shisha
  {
    id: 's-meduse-luxury',
    nameAr: 'شيشة ميدوز كريستال الفاخرة (Meduse Luxury Crystal Shisha)',
    nameEn: 'Meduse Luxury Crystal Glass Shisha',
    category: 'shisha',
    descriptionAr: 'تصميم زجاجي تشيكي فريد بإضاءة LED ومياه منكهة بقطع الفواكه الطبيعية وأفخر نكهات التبغ العالمية.',
    descriptionEn: 'Stunning Czech glass piece with LED underglow, natural fruit-infused base water, and premium dark/blonde leaf blends.',
    priceUsd: 65,
    image: 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?q=80&w=600&auto=format&fit=crop',
    tags: ['Meduse', 'LED Show'],
    popular: true
  },
  {
    id: 's-oriental-special',
    nameAr: 'شيشة أورا سبيشيال (عنب نعناع / علكة قرفة / تفاحتين فاخر)',
    nameEn: 'AURA Signature Shisha (Grape Mint / Gum Cinnamon / Double Apple)',
    category: 'shisha',
    descriptionAr: 'مجهزة بأفخر أنواع الفحم الطبيعي ورؤوس فخارية خاصة لضمان نكهة صافية تدوم طوال السهرة.',
    descriptionEn: 'Natural coconut coal, glazed clay heads, and chilled ice pipes for smooth dense clouds all night long.',
    priceUsd: 45,
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600&auto=format&fit=crop'
  }
];

export const GUEST_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    name: 'Marcus & Jessica Sterling',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    rating: 5,
    date: '2 days ago',
    commentAr: 'أجمل سهرة قضيناها في ميامي بيتش! الصوت والإضاءة ونظام Funktion-One خيالي، وخدمة الـ VIP كانت راقية وسريعة جداً.',
    commentEn: 'Hands down the best nightlife experience on Ocean Drive! World-class sound system, mesmerizing lasers, and VIP bottle service is top tier.',
    source: 'Google Maps Review'
  },
  {
    id: 'rev-2',
    name: 'سارة المنصوري',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
    rating: 5,
    date: 'منذ أسبوع',
    commentAr: 'احتفلنا بمناسبة خاصة في جناح الرويال دايموند خلال زيارتنا لأمريكا، العروض واستعراض الشموع كانت مذهلة والكوكتيلات ممتازة.',
    commentEn: 'Celebrated a birthday in the Royal Diamond lounge while in Miami. The sparkler presentation and music made it unforgettable. Cocktails are pure art!',
    source: 'Google Maps Review'
  },
  {
    id: 'rev-3',
    name: 'Alexander & Elena M.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
    rating: 5,
    date: '2 weeks ago',
    commentAr: 'زرنا النادي في عطلتنا بميامي، الأجواء آمنة وراقية جداً والموسيقى ممتازة والموقع رائع على أوشن درايف.',
    commentEn: 'Visited during our holiday in South Beach. Incredible high-energy atmosphere, very secure and welcoming. Best club in Miami!',
    source: 'Google Maps Review'
  }
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'admission',
    questionAr: 'ما هي شروط الدخول والسن القانوني في الولايات المتحدة؟',
    questionEn: 'What are the admission requirements and age limit?',
    answerAr: 'السن الأدنى للدخول هو 21 عاماً وفقاً للقوانين الأمريكية ويشترط إبراز رخصة قيادة أمريكية سارية أو هوية حكومية أو جواز السفر الأصلي عند الباب.',
    answerEn: 'Strictly 21+ required by US law. A valid original US Driver’s License, State ID, or International Passport is mandatory upon entrance.'
  },
  {
    id: 'faq-2',
    category: 'dresscode',
    questionAr: 'ما هو كود الملابس المعتمد (Dress Code)؟',
    questionEn: 'What is the required Dress Code?',
    answerAr: 'نطبق سياسة ملابس السهرة الأنيقة (Upscale Glamour / Miami Chic). يمنع تماماً ارتداء الملابس الرياضية، ملابس الشاطئ، أو الشباشب المفتوحة للرجال.',
    answerEn: 'We enforce an Upscale Glamour / Miami Chic dress code. Sportswear, beach shorts, tank tops, and open sandals for men are strictly prohibited.'
  },
  {
    id: 'faq-3',
    category: 'contact',
    questionAr: 'كيف يمكنني التواصل والاستفسار عن النادي والفعاليات؟',
    questionEn: 'How can I contact the club for inquiries and info?',
    answerAr: 'يمكنك التواصل معنا مباشرة عبر الهاتف الافتراضي +1 (305) 555-0199 أو عبر البريد الإلكتروني contact@aura-miami-dummy.com أو زيارتنا في ساوث بيتش، ميامي بيتش، فلوريدا.',
    answerEn: 'You can reach out directly via our virtual phone +1 (305) 555-0199 or email contact@aura-miami-dummy.com, or visit us on Ocean Drive, Miami Beach, FL.'
  },
  {
    id: 'faq-4',
    category: 'services',
    questionAr: 'هل تتوفر خدمة صف السيارات الفاخرة (Valet Parking)؟',
    questionEn: 'Is Valet Parking service available?',
    answerAr: 'نعم، يتوفر طاقم فندقي محترف لصف السيارات (Valet Parking) أمام المدخل الرئيسي على أوشن درايف ومواقف آمنة ومراقبة 24/7.',
    answerEn: 'Yes, premium professional Valet parking is available at the main Ocean Drive entrance with 24/7 security surveillance.'
  }
];
