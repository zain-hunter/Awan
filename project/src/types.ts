export interface Product {
  id: number;
  name: string;
  slug: string;
  category: string;
  price: number | null;
  priceType: 'fixed' | 'starting-from' | 'contact';
  shortDescription: string;
  description: string;
  images: string[];
  material: string;
  colors: string[];
  sizes: string[];
  customizable: boolean;
  featured: boolean;
  availability: 'in-stock' | 'made-to-order' | 'contact';
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  image: string;
}
