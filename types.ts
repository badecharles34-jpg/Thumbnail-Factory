export interface PortfolioItem {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  tags: string[];
}

export interface PricingPack {
  title: string;
  price: string;
  features: string[];
  isFeatured: boolean;
  thumbnails: number;
  type: 'pack' | 'subscription';
}

export interface OrderDetails {
  packTitle: string;
  name: string;
  email: string;
  channelUrl: string;
  videoTitle: string;
  brief: string;
  files?: FileList;
}