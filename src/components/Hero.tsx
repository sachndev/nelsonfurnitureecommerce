import React from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import heroImg from '../assets/FAssets/hero.jpg';

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[700px] w-full overflow-hidden bg-[#F4F5F5] pt-[80px]">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImg} 
          alt="Modern Furniture" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        {/* Subtle overlay to ensure text readability if needed, though spec implies photographic clarity */}
        <div className="absolute inset-0 bg-black/5" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-[14px] md:text-[16px] font-medium text-black mb-4 block uppercase tracking-[2px]"
        >
          Creative Design
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-[48px] md:text-[64px] font-bold text-black leading-[1.1] tracking-[-1px] mb-8 max-w-[900px]"
        >
          Modern & Exclusive Furniture
        </motion.h1>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        >
          <button className="h-[48px] px-10 bg-black text-white text-[14px] font-bold uppercase tracking-[1px] rounded-full hover:bg-gray-800 transition-all duration-300">
            SHOP NOW
          </button>
        </motion.div>
      </div>

      {/* Carousel Navigation Arrows */}
      <div className="absolute inset-x-6 top-1/2 -translate-y-1/2 z-20 flex justify-between pointer-events-none">
        <button className="w-10 h-10 flex items-center justify-center border border-black/50 text-black hover:bg-black hover:text-white transition-all duration-300 pointer-events-auto">
          <ChevronLeft size={20} strokeWidth={1.5} />
        </button>
        <button className="w-10 h-10 flex items-center justify-center border border-black/50 text-black hover:bg-black hover:text-white transition-all duration-300 pointer-events-auto">
          <ChevronRight size={20} strokeWidth={1.5} />
        </button>
      </div>
    </section>
  );
}
