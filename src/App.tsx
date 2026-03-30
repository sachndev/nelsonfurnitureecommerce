import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryBanner from './components/CategoryBanner';
import ProductGrid from './components/ProductGrid';
import SpecialOffer from './components/SpecialOffer';
import BlogSection from './components/BlogSection';
import Footer from './components/Footer';
import SingleProduct from './components/SingleProduct';
import { Product } from './types';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<{ product: Product; quantity: number }[]>([]);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    window.scrollTo(0, 0);
  };

  const handleBackToHome = () => {
    setSelectedProduct(null);
    window.scrollTo(0, 0);
  };

  const handleAddToCart = (product: Product, quantity: number) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.product.id === product.id);
      if (existingItem) {
        return prevCart.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevCart, { product, quantity }];
    });
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        onLogoClick={handleBackToHome} 
        cartCount={cartCount}
        cartTotal={cartTotal}
      />
      <main className="flex-grow pt-[80px]">
        {selectedProduct ? (
          <SingleProduct 
            product={selectedProduct} 
            onBack={handleBackToHome} 
            onProductClick={handleProductClick}
            onAddToCart={handleAddToCart}
          />
        ) : (
          <>
            <Hero />
            <CategoryBanner onProductClick={handleProductClick} />
            <ProductGrid 
              onProductClick={handleProductClick} 
              onAddToCart={handleAddToCart}
            />
            <SpecialOffer />
            <BlogSection />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
