export type Lang = 'en' | 'ar';
export type Currency = 'USD' | 'SAR' | 'AED' | 'EUR' | 'GBP';
export type UserRole = 'admin' | 'merchant' | 'user';
export type ComparisonMode = 'base' | 'total';

export interface PlatformPrice {
  storeName: string;
  storeLogo: string;
  basePriceUSD: number;
  shippingUSD: number;
  taxRate: number; // e.g. 0.15 for 15% local VAT
  inStock: boolean;
  url: string; // Clean public URL shown to user
  affiliateUrl: string; // Masked tracking URL executed in background
}

export interface Product {
  id: string;
  titleEn: string;
  titleAr: string;
  category: 'electronics' | 'fashion' | 'home' | 'men' | 'women' | 'kids' | 'games' | 'decor' | 'tools';
  image: string;
  rating: number;
  descriptionEn: string;
  descriptionAr: string;
  aiAlternativeEn: string;
  aiAlternativeAr: string;
  aiAlternativePriceUSD: number;
  platforms: PlatformPrice[];
}

export interface UserProfile {
  name: string;
  email: string;
  avatar?: string;
}

export interface PriceAlert {
  id: string;
  productId: string;
  productTitleEn: string;
  productTitleAr: string;
  targetPriceUSD: number;
  currentPriceUSD: number;
  currency: Currency;
  createdAt: string;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  userEmail: string;
  role: UserRole;
  action: string;
  detailsEn: string;
  detailsAr: string;
  status: 'success' | 'warning' | 'info' | 'error';
}

export interface SyncIntegration {
  id: string;
  name: string;
  status: 'connected' | 'disconnected';
  lastSync: string;
  syncCount: number;
}

export interface BackupHistoryItem {
  id: string;
  timestamp: string;
  fileName: string;
  size: string;
  status: 'success' | 'failed';
}

export interface AnalyticsSummary {
  totalClicks: number;
  estimatedSavingsUSD: number;
  alertsCreated: number;
  backupsExecuted: number;
  byCategory: {
    electronics: number;
    fashion: number;
    home: number;
  };
  byStore: {
    [key: string]: number;
  };
}
