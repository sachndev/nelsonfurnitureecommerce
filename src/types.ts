export interface Product {
  id: number;
  name: string;
  price: number;
  oldPrice?: number;
  image: string;
  category: string;
  isNew?: boolean;
  isSale?: boolean;
  rating: number;
}

export interface BlogPost {
  id: number;
  title: string;
  date: string;
  author: string;
  image: string;
  excerpt: string;
}

export interface Category {
  id: number;
  name: string;
  image: string;
  count: number;
}
