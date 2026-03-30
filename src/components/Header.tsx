import React, { useState, useEffect } from 'react';
import { Search, ShoppingCart, User, Menu, X } from 'lucide-react';

interface HeaderProps {
  onLogoClick?: () => void;
  cartCount?: number;
  cartTotal?: number;
}

export default function Header({ onLogoClick, cartCount = 0, cartTotal = 0 }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Shop', href: '#' },
    { name: 'New Arrivals', href: '#' },
    { name: 'Pages', href: '#' },
    { name: 'Contact', href: '#' },
  ];

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-sm py-4' : 'bg-white py-6'}`}>
      <div className="px-6 md:px-12 flex items-center justify-between max-w-[1440px] mx-auto">
        {/* Logo (Left) */}
        <button 
          onClick={onLogoClick}
          className="text-2xl font-bold text-black tracking-[-0.5px] hover:opacity-70 transition-opacity"
        >
          Nelson.
        </button>

        {/* Desktop Navigation (Center) */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-normal text-black hover:text-gray-500 transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Utility Group (Right) */}
        <div className="flex items-center space-x-6">
          <button className="text-black hover:text-gray-500 transition-colors">
            <Search size={20} strokeWidth={1.5} />
          </button>
          <button className="text-black hover:text-gray-500 transition-colors hidden sm:block">
            <User size={20} strokeWidth={1.5} />
          </button>
          <div className="flex items-center space-x-2">
            <button className="text-black hover:text-gray-500 transition-colors relative">
              <ShoppingCart size={20} strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <span className="hidden sm:block text-sm font-medium text-black">
              ${cartTotal.toFixed(2)}({cartCount})
            </span>
          </div>
          <button 
            className="md:hidden text-black"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-white z-[60] p-6 flex flex-col">
          <div className="flex justify-end mb-8">
            <button onClick={() => setMobileMenuOpen(false)}>
              <X size={30} />
            </button>
          </div>
          <nav className="flex flex-col space-y-6 text-center">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-xl font-bold text-black hover:text-gray-500"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
