export type Language = 'ar' | 'en';

export interface EventItem {
  id: string;
  titleAr: string;
  titleEn: string;
  dayAr: string;
  dayEn: string;
  dateStr: string;
  timeStr: string;
  djOrArtistAr: string;
  djOrArtistEn: string;
  genreAr: string;
  genreEn: string;
  descriptionAr: string;
  descriptionEn: string;
  tagAr: string;
  tagEn: string;
  image: string;
  featured?: boolean;
  entryPriceUsd: number;
}

export interface VipZone {
  id: string;
  nameAr: string;
  nameEn: string;
  capacity: string;
  minSpendUsd: number;
  descriptionAr: string;
  descriptionEn: string;
  featuresAr: string[];
  featuresEn: string[];
  image: string;
  badge?: string;
  popular?: boolean;
}

export interface MenuItem {
  id: string;
  nameAr: string;
  nameEn: string;
  category: 'cocktails' | 'champagne' | 'spirits' | 'bites' | 'shisha' | 'platters';
  descriptionAr: string;
  descriptionEn: string;
  priceUsd: number;
  image: string;
  tags?: string[];
  popular?: boolean;
  alcoholic?: boolean;
}

export interface ReviewItem {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  date: string;
  commentAr: string;
  commentEn: string;
  source: string;
}

export interface FaqItem {
  id: string;
  questionAr: string;
  questionEn: string;
  answerAr: string;
  answerEn: string;
  category: 'admission' | 'dresscode' | 'services' | 'contact';
}

