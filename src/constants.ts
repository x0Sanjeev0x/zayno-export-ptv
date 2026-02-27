import { Product, Category } from './types';

export const CATEGORIES: Category[] = [
  { id: '1', name: 'Spices & Herbs', image: 'https://picsum.photos/seed/spices/800/600' },
  { id: '2', name: 'Textiles & Fabrics', image: 'https://picsum.photos/seed/textile/800/600' },
  { id: '3', name: 'Handicrafts', image: 'https://picsum.photos/seed/craft/800/600' },
  { id: '4', name: 'Organic Grains', image: 'https://picsum.photos/seed/grains/800/600' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Premium Kashmiri Saffron',
    description: 'Grade A+ hand-picked saffron from the valleys of Kashmir. Known for its intense aroma and deep color.',
    category: 'Spices & Herbs',
    image: 'https://picsum.photos/seed/saffron-spice/800/800',
    retailPrice: 450,
    exportPrice: 320,
    moq: 50,
    stock: 1200,
    certifications: ['ISO 9001', 'FSSAI', 'Organic Certified'],
  },
  {
    id: 'p2',
    name: 'Hand-Woven Silk Saree',
    description: 'Traditional Banarasi silk saree with intricate gold zari work. A masterpiece of Indian craftsmanship.',
    category: 'Textiles & Fabrics',
    image: 'https://picsum.photos/seed/silk-saree/800/800',
    retailPrice: 12000,
    exportPrice: 8500,
    moq: 10,
    stock: 45,
    certifications: ['Handloom Mark', 'Silk Mark'],
  },
  {
    id: 'p3',
    name: 'Organic Turmeric Powder',
    description: 'High curcumin content turmeric powder sourced from organic farms in Erode.',
    category: 'Spices & Herbs',
    image: 'https://picsum.photos/seed/turmeric-powder/800/800',
    retailPrice: 180,
    exportPrice: 120,
    moq: 100,
    stock: 5000,
    certifications: ['USDA Organic', 'FSSAI'],
  },
  {
    id: 'p4',
    name: 'Brass Antique Urli',
    description: 'Traditional decorative brass bowl for home decor and spiritual settings.',
    category: 'Handicrafts',
    image: 'https://picsum.photos/seed/brass-bowl/800/800',
    retailPrice: 3500,
    exportPrice: 2400,
    moq: 20,
    stock: 150,
    certifications: ['Artisan Certified'],
  }
];
