export interface Category {
  id: string;
  name: string;
  icon: string;
  subcategories?: string[];
}

export interface Supplier {
  id: string;
  name: string;
  logo: string;
  verified: boolean;
  country: string;
  yearsInBusiness: number;
  rating: number;
  responseRate: string;
  description: string;
}

export interface Product {
  id: string;
  title: string;
  price: string;
  minOrder: string;
  image: string;
  categoryId: string;
  supplierId: string;
  ratingCount: number;
  ratingAverage: number;
  features: string[];
}

export interface Inquiry {
  id: string;
  productId?: string;
  supplierId: string;
  buyerName: string;
  buyerEmail: string;
  message: string;
  quantity: number;
  status: 'pending' | 'responded' | 'closed';
  createdAt: string;
}
