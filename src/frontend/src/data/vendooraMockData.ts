export interface Category {
  id: string;
  label: string;
  iconPath: string;
}

export interface Vendor {
  id: string;
  name: string;
  category: string;
  verified: boolean;
  rating: number;
  reviewCount: number;
  startingPrice: number;
  distance: number;
  image: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  condition: 'New' | 'Used';
  location: string;
  image: string;
}

export const categories: Category[] = [
  { id: '1', label: 'Venues', iconPath: '/assets/generated/venues.dim_256x256.png' },
  { id: '2', label: 'Catering', iconPath: '/assets/generated/catering.dim_256x256.png' },
  { id: '3', label: 'Decor', iconPath: '/assets/generated/decor.dim_256x256.png' },
  { id: '4', label: 'Tent House', iconPath: '/assets/generated/tent-house.dim_256x256.png' },
  { id: '5', label: 'Cooling', iconPath: '/assets/generated/cooling.dim_256x256.png' },
  { id: '6', label: 'Sound/DJ', iconPath: '/assets/generated/sound-dj.dim_256x256.png' },
  { id: '7', label: 'Lighting', iconPath: '/assets/generated/lighting.dim_256x256.png' },
  { id: '8', label: 'Manpower', iconPath: '/assets/generated/manpower.dim_256x256.png' },
  { id: '9', label: 'Photo/Video', iconPath: '/assets/generated/photo-video.dim_256x256.png' },
  { id: '10', label: 'Mehendi', iconPath: '/assets/generated/mehendi.dim_256x256.png' },
  { id: '11', label: 'Disposables', iconPath: '/assets/generated/disposables.dim_256x256.png' },
  { id: '12', label: 'Transport', iconPath: '/assets/generated/transport.dim_256x256.png' },
];

export const vendors: Vendor[] = [
  {
    id: '1',
    name: 'Royal Caterers',
    category: 'Catering',
    verified: true,
    rating: 4.8,
    reviewCount: 245,
    startingPrice: 450,
    distance: 2.4,
    image: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=400&h=300&fit=crop',
  },
  {
    id: '2',
    name: 'Grand Tent Solutions',
    category: 'Tent House',
    verified: true,
    rating: 4.6,
    reviewCount: 189,
    startingPrice: 15000,
    distance: 5.2,
    image: 'https://images.unsplash.com/photo-1519167758481-83f29da8c2b0?w=400&h=300&fit=crop',
  },
  {
    id: '3',
    name: 'Elegant Venues',
    category: 'Venues',
    verified: false,
    rating: 4.5,
    reviewCount: 156,
    startingPrice: 50000,
    distance: 8.7,
    image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=400&h=300&fit=crop',
  },
  {
    id: '4',
    name: 'Capture Moments Studio',
    category: 'Photography',
    verified: true,
    rating: 4.9,
    reviewCount: 312,
    startingPrice: 25000,
    distance: 3.1,
    image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=400&h=300&fit=crop',
  },
  {
    id: '5',
    name: 'Beats & Rhythm DJ',
    category: 'Music & DJ',
    verified: true,
    rating: 4.7,
    reviewCount: 198,
    startingPrice: 18000,
    distance: 4.5,
    image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=400&h=300&fit=crop',
  },
  {
    id: '6',
    name: 'Floral Dreams Decor',
    category: 'Decoration',
    verified: false,
    rating: 4.4,
    reviewCount: 134,
    startingPrice: 12000,
    distance: 6.8,
    image: 'https://images.unsplash.com/photo-1478146896981-b80fe463b330?w=400&h=300&fit=crop',
  },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Professional Sound System - 2000W',
    price: 35000,
    condition: 'Used',
    location: 'Andheri, Mumbai',
    image: 'https://images.unsplash.com/photo-1519508234439-4f23643125c1?w=400&h=300&fit=crop',
  },
  {
    id: '2',
    name: 'LED Stage Lights Set (12 pieces)',
    price: 28000,
    condition: 'New',
    location: 'Bandra, Mumbai',
    image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&h=300&fit=crop',
  },
  {
    id: '3',
    name: 'Wedding Mandap Decoration Set',
    price: 45000,
    condition: 'New',
    location: 'Powai, Mumbai',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=300&fit=crop',
  },
  {
    id: '4',
    name: 'Portable Dance Floor (20x20 ft)',
    price: 22000,
    condition: 'Used',
    location: 'Thane, Mumbai',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=300&fit=crop',
  },
  {
    id: '5',
    name: 'Catering Chafing Dishes Set (50 pcs)',
    price: 18000,
    condition: 'New',
    location: 'Dadar, Mumbai',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop',
  },
  {
    id: '6',
    name: 'Event Chairs - Chiavari Gold (100 pcs)',
    price: 55000,
    condition: 'Used',
    location: 'Juhu, Mumbai',
    image: 'https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=400&h=300&fit=crop',
  },
];
