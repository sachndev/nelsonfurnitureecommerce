import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-dark text-white pt-20 pb-10">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* About */}
          <div>
            <div className="text-2xl font-bold tracking-tighter mb-8">
              NEL<span className="text-primary">SON</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              Nelson is a premium furniture template designed for modern eCommerce stores. We provide high-quality furniture pieces that combine style and comfort.
            </p>
            <div className="flex items-center space-x-4">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-primary hover:border-primary transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-8 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              {['About Us', 'Shop', 'Cart', 'Checkout', 'Contact'].map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-primary transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-8 uppercase tracking-wider">Contact Us</h4>
            <ul className="space-y-6 text-sm text-gray-400">
              <li className="flex items-start gap-4">
                <MapPin size={20} className="text-primary shrink-0" />
                <span>123 Widget Street Acmeville, AC-1209</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone size={20} className="text-primary shrink-0" />
                <span>+012 345 678 102</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail size={20} className="text-primary shrink-0" />
                <span>info@example.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-bold mb-8 uppercase tracking-wider">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-6">Subscribe to our newsletter to get the latest updates and offers.</p>
            <form className="relative">
              <input 
                type="email" 
                placeholder="Your Email" 
                className="w-full bg-gray-800 border-none px-4 py-3 text-sm focus:ring-1 focus:ring-primary outline-none"
              />
              <button className="absolute right-0 top-0 h-full bg-primary px-4 hover:bg-white hover:text-primary transition-colors">
                <Mail size={18} />
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            &copy; 2026 Nelson. All Rights Reserved.
          </p>
          <div className="flex items-center space-x-4">
            <img src="https://htmldemo.net/nelson/nelson/assets/images/icons/payment.png" alt="Payment Methods" className="h-6" referrerPolicy="no-referrer" />
          </div>
        </div>
      </div>
    </footer>
  );
}
