import React, { useState } from 'react';
import { ShoppingCart, Heart, Eye, Star, Plus } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';

interface ProductGridProps {
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export default function ProductGrid({ onProductClick, onAddToCart }: ProductGridProps) {
  const [activeTab, setActiveTab] = useState('All');
  const categories = ['All', 'Chair', 'Table', 'Lamp', 'Sofa'];

  const filteredProducts = activeTab === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeTab);

  return (
    <section className="section-padding bg-white">
      <div className="container text-center">
        <h2 className="text-4xl mb-4">Popular Furniture</h2>
        <div className="w-16 h-1 bg-primary mx-auto mb-12" />

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-6 py-2 text-sm font-bold transition-all border-2 ${
                activeTab === cat 
                  ? 'border-primary text-primary' 
                  : 'border-transparent text-muted hover:text-primary'
              }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-items-center">
          {filteredProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onClick={() => onProductClick(product)}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface ProductCardProps {
  product: Product;
  onClick: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  key?: React.Key;
}

export function ProductCard({ product, onClick, onAddToCart }: ProductCardProps) {
  const discount = product.oldPrice 
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) 
    : null;

  return (
    <div className="group flex flex-col bg-white w-[320px] cursor-pointer" onClick={onClick}>
      {/* Image Container */}
      <div className="relative w-[320px] h-[320px] bg-[#F8F9FA] overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85%] object-contain transition-transform duration-700 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        
        {/* Discount Badge */}
        {discount && (
          <div className="absolute top-6 right-6 text-[#EF4444] font-medium text-[14px] leading-none tracking-[0.5px]">
            -{discount}%
          </div>
        )}

        {/* Action Buttons */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 flex flex-col gap-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
          <ActionButton 
            icon={<Plus size={18} strokeWidth={2} />} 
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product, 1);
            }}
          />
          <ActionButton icon={<Eye size={18} strokeWidth={2} />} />
          <ActionButton icon={<Heart size={18} strokeWidth={2} />} />
        </div>
      </div>

      {/* Text Details Container */}
      <div className="pt-6 pb-4 flex flex-col items-center">
        <h3 className="text-[#111827] font-medium text-[20px] leading-[1.4] mb-3 text-center transition-colors group-hover:text-primary">
          {product.name}
        </h3>
        <div className="flex items-center gap-3">
          <span className="text-[#EF4444] font-normal text-[16px] leading-[1.5] tracking-[0.5px]">
            ${product.price.toFixed(2)}
          </span>
          {product.oldPrice && (
            <span className="text-[#9CA3AF] font-normal text-[16px] leading-[1.5] line-through">
              ${product.oldPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function ActionButton({ icon, onClick }: { icon: React.ReactNode; onClick?: (e: React.MouseEvent) => void }) {
  return (
    <button 
      className="w-[44px] h-[44px] rounded-full bg-white shadow-[0_4px_12px_rgba(0,0,0,0.06)] flex items-center justify-center text-[#1F2937] hover:bg-[#111827] hover:text-white transition-all duration-200 hover:scale-[1.05]"
      onClick={onClick || ((e) => e.stopPropagation())}
    >
      {icon}
    </button>
  );
}
