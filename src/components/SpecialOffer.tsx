import React from 'react';
import discountedImg from '../assets/FAssets/DISCOUNTED.jpg';

export default function SpecialOffer() {
  return (
    <section className="relative h-[500px] flex items-center bg-dark overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src={discountedImg} 
          alt="Special Offer" 
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="container relative z-10 text-center text-white">
        <h3 className="text-primary font-bold tracking-[0.3em] uppercase mb-6">Zigzag King Chair</h3>
        <h2 className="text-5xl md:text-7xl font-bold mb-8 text-white">Special Offer For You</h2>
        <p className="text-lg text-gray-300 mb-10 max-w-2xl mx-auto">
          Get up to 50% off on our premium collection of designer chairs. Limited time offer only.
        </p>
        <button className="btn-primary">
          SHOP NOW
        </button>
      </div>
    </section>
  );
}
