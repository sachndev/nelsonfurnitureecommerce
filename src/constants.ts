import { Product, BlogPost, Category } from './types';

import productimg1 from './assets/FAssets/productimg1.jpg';
import productimg2 from './assets/FAssets/productimg2.jpg';
import productimg3 from './assets/FAssets/productimg3.jpg';
import productimg4 from './assets/FAssets/productimg4.jpg';
import productimg5 from './assets/FAssets/productimg5.jpg';
import productimg6 from './assets/FAssets/productimg6.jpg';
import productimg7 from './assets/FAssets/productimg7.jpg';

import blogImg1 from './assets/FAssets/Latest_Post_From_Blog1.jpg';
import blogImg2 from './assets/FAssets/Latest_Post_From_Blog2.jpg';
import blogImg3 from './assets/FAssets/Latest_Post_From_Blog3.jpg';

import ofcfImg from './assets/FAssets/ofcf.jpg';
import homefImg from './assets/FAssets/homef.jpg';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Stylish Design Chair",
    price: 120.00,
    oldPrice: 150.00,
    image: productimg1,
    category: "Chair",
    isNew: true,
    rating: 4
  },
  {
    id: 2,
    name: "Miro Dining Table",
    price: 250.00,
    image: productimg2,
    category: "Table",
    isSale: true,
    rating: 5
  },
  {
    id: 3,
    name: "Janus Table Lamp",
    price: 85.00,
    image: productimg3,
    category: "Lamp",
    rating: 4
  },
  {
    id: 4,
    name: "Discus Floor and Table",
    price: 110.00,
    oldPrice: 130.00,
    image: productimg4,
    category: "Lamp",
    isNew: true,
    rating: 3
  },
  {
    id: 5,
    name: "Sled Mini Sideboard",
    price: 320.00,
    image: productimg5,
    category: "Storage",
    rating: 5
  },
  {
    id: 6,
    name: "Mega 2 Seater Sofa",
    price: 450.00,
    oldPrice: 500.00,
    image: productimg6,
    category: "Sofa",
    isSale: true,
    rating: 4
  },
  {
    id: 7,
    name: "Sentei Pruning Shears",
    price: 45.00,
    image: productimg7,
    category: "Tools",
    rating: 4
  },
  {
    id: 8,
    name: "Affordances Side Table",
    price: 95.00,
    image: productimg1,
    category: "Table",
    isNew: true,
    rating: 5
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    title: "Latest Fashion Trend for Women new trends, new fashion",
    date: "March 29, 2026",
    author: "Admin",
    image: blogImg1,
    excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  },
  {
    id: 2,
    title: "Latest Fashion Trend for Women new trends, new fashion",
    date: "March 28, 2026",
    author: "Admin",
    image: blogImg2,
    excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  },
  {
    id: 3,
    title: "Latest Fashion Trend for Women new trends, new fashion",
    date: "March 27, 2026",
    author: "Admin",
    image: blogImg3,
    excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  }
];

export const CATEGORIES: Category[] = [
  { id: 1, name: "OFFICE FURNITURE", image: ofcfImg, count: 12 },
  { id: 2, name: "HOME FURNITURE", image: homefImg, count: 24 }
];
