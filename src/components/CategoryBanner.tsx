import React from 'react';
import { CATEGORIES, PRODUCTS } from '../constants';
import { Product } from '../types';

interface CategoryBannerProps {
  onProductClick: (product: Product) => void;
}

export default function CategoryBanner({ onProductClick }: CategoryBannerProps) {
  const handleCategoryClick = (categoryName: string) => {
    const product = PRODUCTS.find(p => p.category === categoryName);
    if (product) {
      onProductClick(product);
    }
  };

  return (
    <section className="section-padding">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CATEGORIES.map((cat) => (
            <div key={cat.id} className="group relative overflow-hidden h-[300px] bg-light">
              <img 
                src={cat.image} 
                alt={cat.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
              
              <div className="absolute left-10 top-1/2 -translate-y-1/2">
                <h3 className="text-2xl font-bold mb-2">{cat.name}</h3>
                <p className="text-sm text-muted mb-6">{cat.count} Items</p>
                <button 
                  onClick={() => handleCategoryClick(cat.name)}
                  className="text-sm font-bold border-b-2 border-primary pb-1 hover:text-primary transition-colors cursor-pointer"
                >
                  SHOP NOW
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
