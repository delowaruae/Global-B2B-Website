import { Category, Product, Supplier } from '../types';

export const categories: Category[] = [
  { 
    id: 'electronics', 
    name: 'Electronics', 
    icon: 'Smartphone',
    subcategories: ['Mobile Phones', 'Laptops', 'Wearables', 'Audio Devices']
  },
  { 
    id: 'fashion', 
    name: 'Fashion & Apparel', 
    icon: 'Shirt',
    subcategories: ['Men\'s Wear', 'Women\'s Wear', 'Shoes', 'Accessories']
  },
  { 
    id: 'home', 
    name: 'Home & Garden', 
    icon: 'Home',
    subcategories: ['Furniture', 'Kitchenware', 'Decor', 'Garden Tools']
  },
  { 
    id: 'machinery', 
    name: 'Industrial Machinery', 
    icon: 'Cpu',
    subcategories: ['CNC Machines', 'Packaging', 'Textile Machinery', 'Parts']
  },
  { 
    id: 'auto', 
    name: 'Auto Parts', 
    icon: 'Car',
    subcategories: ['Engine Parts', 'Body Parts', 'Tires', 'Electronics']
  },
];

export const suppliers: Supplier[] = [
  {
    id: 'sup1',
    name: 'Shenzhen Tech Solutions Co., Ltd.',
    logo: 'https://picsum.photos/seed/tech/100/100',
    verified: true,
    country: 'China',
    yearsInBusiness: 12,
    rating: 4.8,
    responseRate: '95%',
    description: 'A leading manufacturer of high-quality consumer electronics and smart devices.'
  },
  {
    id: 'sup2',
    name: 'Global Textiles Exports',
    logo: 'https://picsum.photos/seed/textile/100/100',
    verified: true,
    country: 'India',
    yearsInBusiness: 25,
    rating: 4.5,
    responseRate: '88%',
    description: 'Specializing in sustainable cotton apparel and home textiles for global brands.'
  }
];

export const products: Product[] = [
  {
    id: 'p1',
    title: 'Ultra-Slim 14-inch Laptop with 16GB RAM',
    price: '$450 - $550',
    minOrder: '50 Pieces',
    image: 'https://picsum.photos/seed/laptop/400/400',
    categoryId: 'electronics',
    supplierId: 'sup1',
    ratingCount: 1240,
    ratingAverage: 4.7,
    features: ['Intel Core i7', '512GB SSD', 'Full HD Display', 'Backlit Keyboard']
  },
  {
    id: 'p2',
    title: 'Wireless Noise Cancelling Headphones',
    price: '$45 - $65',
    minOrder: '100 Pieces',
    image: 'https://picsum.photos/seed/headphones/400/400',
    categoryId: 'electronics',
    supplierId: 'sup1',
    ratingCount: 850,
    ratingAverage: 4.9,
    features: ['Active Noise Cancelling', '40h Battery Life', 'Bluetooth 5.2']
  },
  {
    id: 'p3',
    title: 'Premium Organic Cotton T-Shirt',
    price: '$3.50 - $5.50',
    minOrder: '500 Pieces',
    image: 'https://picsum.photos/seed/tshirt/400/400',
    categoryId: 'fashion',
    supplierId: 'sup2',
    ratingCount: 3200,
    ratingAverage: 4.6,
    features: ['100% Organic', 'Eco-friendly Dyes', 'Customizable Logo']
  }
];
