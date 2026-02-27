export type BuyerType = 'international' | 'retail';

export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  image: string;
  retailPrice: number;
  exportPrice: number;
  moq: number;
  stock: number;
  certifications?: string[];
  featured?: boolean;
  type?: 'RETAIL' | 'INTERNATIONAL';
  currency?: 'INR' | 'USD';
  imageUrl?: string;
  weightOptions?: ProductWeightOption[];
}

export interface ProductWeightOption {
  id?: string;
  label: string;
  price?: number | null;
  isActive?: boolean;
  stock?: number | null;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  imageUrl?: string;
}
