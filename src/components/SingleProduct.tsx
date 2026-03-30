import React, { useState, useEffect } from 'react';
import { Star, Heart, Plus, Minus, ChevronRight, Facebook, Twitter, Instagram, Youtube, Maximize2, RefreshCw, ShoppingBag } from 'lucide-react';
import { Product } from '../types';
import { PRODUCTS } from '../constants';
import { ProductCard } from './ProductGrid';

interface SingleProductProps {
  product: Product;
  onBack: () => void;
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

const CountdownBox = ({ value, label }: { value: string; label: string }) => (
  <div className="flex flex-col items-center justify-center w-[60px] h-[60px] bg-[#222222] text-white rounded-sm">
    <span className="text-[20px] font-bold leading-none">{value}</span>
    <span className="text-[10px] uppercase opacity-80 mt-1">{label}</span>
  </div>
);

export default function SingleProduct({ product, onBack, onProductClick, onAddToCart }: SingleProductProps) {
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [mainImage, setMainImage] = useState(product.image);
  const [timeLeft, setTimeLeft] = useState({
    days: 25,
    hours: 12,
    minutes: 45,
    seconds: 8
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    setMainImage(product.image);
  }, [product]);

  const relatedProducts = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="bg-white">
      {/* Page Title / Breadcrumb */}
      <div className="bg-[#F8F8F8] py-[60px] relative overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-4 flex items-center justify-between">
          <div className="flex flex-col">
            <h1 className="text-[36px] font-medium text-[#222222] mb-2">Single Product</h1>
            <nav className="flex items-center text-[14px] text-[#666666] space-x-2">
              <button onClick={onBack} className="hover:text-black transition-colors">Home</button>
              <span>/</span>
              <span className="capitalize">Single Product</span>
            </nav>
          </div>
          {/* Decorative images */}
          <div className="hidden lg:flex items-end absolute right-0 bottom-0 h-full">
            <img 
              src="https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=300" 
              alt="Decorative Chair" 
              className="h-[80%] object-contain translate-y-10 opacity-50"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4">
        {/* Main Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[30px] mt-[80px] mb-[60px]">
          {/* Left: Gallery */}
          <div className="flex flex-col gap-4">
            <div className="relative bg-[#F8F8F8] aspect-square flex items-center justify-center overflow-hidden">
              <img 
                src={mainImage} 
                alt={product.name} 
                className="w-[85%] object-contain"
                referrerPolicy="no-referrer"
              />
              <button className="absolute bottom-4 right-4 w-[40px] h-[40px] bg-black text-white flex items-center justify-center hover:bg-[#333333] transition-colors">
                <Maximize2 size={18} />
              </button>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[product.image, "https://picsum.photos/seed/alt1/600/800", "https://picsum.photos/seed/alt2/600/800", "https://picsum.photos/seed/alt3/600/800"].map((img, i) => (
                <button 
                  key={i}
                  onClick={() => setMainImage(img)}
                  className={`bg-[#F8F8F8] aspect-square flex items-center justify-center overflow-hidden border transition-all ${mainImage === img ? 'border-black' : 'border-transparent'}`}
                >
                  <img src={img} alt={`Thumbnail ${i}`} className="w-[85%] object-contain" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Details */}
          <div className="flex flex-col gap-6">
            <h2 className="text-[28px] font-medium text-[#222222]">{product.name}</h2>
            
            <div className="flex items-center gap-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    className={i < product.rating ? 'fill-[#F59E0B] text-[#F59E0B]' : 'text-gray-300'} 
                  />
                ))}
              </div>
              <span className="text-[15px] text-[#666666]">(10 customer reviews)</span>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-[20px] font-semibold text-[#222222]">${product.price.toFixed(2)}</span>
              {product.oldPrice && (
                <span className="text-[16px] text-[#999999] line-through">${product.oldPrice.toFixed(2)}</span>
              )}
            </div>

            <p className="text-[15px] text-[#666666] leading-[1.7]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam ac rhoncus quam. Fringilla quam urna. Cras pellentesque elit ac porta hendrerit. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae.
            </p>

            {/* Countdown Timer */}
            <div className="flex gap-2">
              <CountdownBox value={timeLeft.days.toString().padStart(2, '0')} label="DAYS" />
              <CountdownBox value={timeLeft.hours.toString().padStart(2, '0')} label="HOURS" />
              <CountdownBox value={timeLeft.minutes.toString().padStart(2, '0')} label="MINS" />
              <CountdownBox value={timeLeft.seconds.toString().padStart(2, '0')} label="SECS" />
            </div>

            {/* Action Row */}
            <div className="flex items-center gap-4 pt-4">
              <div className="flex items-center border border-gray-200 h-[48px] w-[100px]">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="flex-1 flex items-center justify-center hover:text-black transition-colors"
                >
                  <Minus size={14} />
                </button>
                <span className="w-8 text-center font-medium text-[#222222]">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="flex-1 flex items-center justify-center hover:text-black transition-colors"
                >
                  <Plus size={14} />
                </button>
              </div>
              <button 
                onClick={() => onAddToCart(product, quantity)}
                className="h-[48px] px-8 bg-black text-white text-[14px] font-medium rounded-full flex items-center gap-2 hover:bg-[#333333] transition-all"
              >
                <ShoppingBag size={16} />
                ADD TO CART
              </button>
            </div>

            {/* Secondary Actions */}
            <div className="flex items-center gap-6 pt-2">
              <button className="flex items-center gap-2 text-[14px] font-medium text-[#222222] hover:text-black transition-colors">
                <Heart size={18} />
                Add to Wishlist
              </button>
              <button className="flex items-center gap-2 text-[14px] font-medium text-[#222222] hover:text-black transition-colors">
                <RefreshCw size={18} />
                Compare
              </button>
            </div>

            {/* Meta Info */}
            <div className="flex flex-col gap-4 pt-6 border-t border-gray-100">
              <div className="flex gap-2 text-[14px]">
                <span className="font-medium text-[#222222] uppercase min-w-[120px]">SKU:</span>
                <span className="text-[#666666]">N/A-012</span>
              </div>
              <div className="flex gap-2 text-[14px]">
                <span className="font-medium text-[#222222] uppercase min-w-[120px]">CATEGORIES:</span>
                <span className="text-[#666666]">{product.category}, Furniture</span>
              </div>
              <div className="flex gap-2 text-[14px]">
                <span className="font-medium text-[#222222] uppercase min-w-[120px]">TAGS:</span>
                <span className="text-[#666666]">Furniture, Modern, Design</span>
              </div>
              <div className="flex gap-2 text-[14px]">
                <span className="font-medium text-[#222222] uppercase min-w-[120px]">SHARE THIS PRODUCT:</span>
                <div className="flex gap-4">
                  {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                    <a key={i} href="#" className="text-[#666666] hover:text-black transition-colors">
                      <Icon size={16} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="my-[60px]">
          <div className="flex justify-center border-t border-gray-200">
            {['description', 'reviews (3)'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-10 py-4 text-[15px] font-medium capitalize transition-all relative ${
                  activeTab === tab ? 'bg-[#F8F8F8] text-[#222222]' : 'text-[#666666] hover:text-black'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          
          <div className="pt-[40px] text-[15px] text-[#666666] leading-[1.7]">
            {activeTab === 'description' ? (
              <div className="space-y-4">
                <p>Nelson is a premium furniture template designed for modern eCommerce stores. We provide high-quality furniture pieces that combine style and comfort. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam ac rhoncus quam. Fringilla quam urna. Cras pellentesque elit ac porta hendrerit. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae.</p>
                <p>Donec nec justo eget felis facilisis fermentum. Aliquam porttitor mauris sit amet orci. Aenean dignissim pellentesque felis. Vivamus quis mi. Phasellus a diam sit amet quam egestas convallis.</p>
              </div>
            ) : (
              <div className="space-y-4">
                <p>No reviews yet. Be the first to review "{product.name}"</p>
              </div>
            )}
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div className="mt-[80px] mb-[100px]">
            <h2 className="text-[32px] font-semibold text-[#222222] text-center mb-[40px]">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[30px]">
              {relatedProducts.map((p) => (
                <ProductCard 
                  key={p.id} 
                  product={p} 
                  onClick={() => onProductClick(p)} 
                  onAddToCart={onAddToCart}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Newsletter Section */}
      <section className="bg-[#F4F3ED] py-[80px]">
        <div className="max-w-[1200px] mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col max-w-lg">
            <h2 className="text-[32px] font-semibold text-[#222222] mb-2">Subscribe Our Newsletter</h2>
            <p className="text-[15px] text-[#666666]">Get the latest updates on new products and upcoming sales.</p>
          </div>
          <form className="flex w-full md:w-[400px] border-b-2 border-[#222222] pb-2">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-grow bg-transparent outline-none text-[15px] text-[#222222] placeholder:text-[#999999]"
            />
            <button type="submit" className="text-[14px] font-bold text-[#222222] uppercase tracking-wider hover:opacity-70 transition-opacity">
              SUBSCRIBE
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
