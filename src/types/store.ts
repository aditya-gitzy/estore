export type StockStatus = 'available' | 'reserved' | 'sold' | 'hidden';
export type StockCategory = 'Budget' | 'Mid Premium' | 'High Premium' | 'Offer Sale';

export interface StockItem {
  id: string;
  code: string;
  title: string;
  category: StockCategory;
  price_inr: number;
  original_price_inr?: number | null;
  level: number;
  mythics: number;
  login_type: string;
  highlights: string[];
  description: string;
  images: string[];
  status: StockStatus;
  featured: boolean;
  created_at: string;
  updated_at?: string;
}

export interface ProofItem {
  id: string;
  title: string;
  amount_inr?: number | null;
  deal_type: string;
  image_url: string;
  deal_date: string;
  created_at: string;
}

export interface ReviewItem {
  id: string;
  customer_name: string;
  rating: number;
  deal_tag: string;
  message: string;
  approved: boolean;
  created_at: string;
}

export interface UpdateItem {
  id: string;
  tag: string;
  title: string;
  body: string;
  image_url?: string | null;
  published: boolean;
  created_at: string;
}

export interface StoreConfig {
  brandName: string;
  shortName: string;
  tagline: string;
  noticeBanner: string;
  telegramOwner: string;
  telegramChannel: string;
  telegramProofs: string;
  whatsappNumber: string;
  instagramHandle: string;
  youtubeHandle: string;
  dealsCount: string;
  reviewsEnabled: boolean;
}
