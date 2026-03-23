
export interface ProductCollection {
  id: string;
  name: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  hoverVideo?: string;
  description: string;
  details: string[];
  isBulk?: boolean;
  moq?: number;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  video: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  image: string;
}
