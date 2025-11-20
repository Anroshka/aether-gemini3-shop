import React from 'react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-[#1A1A1A] text-[#F5F4F2] py-16">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="text-2xl font-serif font-medium tracking-tighter block mb-6">
              AETHER
            </Link>
            <p className="text-stone-400 text-sm leading-relaxed max-w-xs">
              Curated goods for the intentional home. Designed to elevate everyday living with silence and form.
            </p>
          </div>

          <div>
            <h4 className="uppercase tracking-widest text-xs font-bold mb-6 text-stone-500">Shop</h4>
            <ul className="space-y-4 text-sm text-stone-300">
              <li><Link to="/shop" className="hover:text-white transition-colors">All Products</Link></li>
              <li><Link to="/shop" className="hover:text-white transition-colors">New Arrivals</Link></li>
              <li><Link to="/shop" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/shop" className="hover:text-white transition-colors">Wellness</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="uppercase tracking-widest text-xs font-bold mb-6 text-stone-500">Company</h4>
            <ul className="space-y-4 text-sm text-stone-300">
              <li><Link to="/about" className="hover:text-white transition-colors">Our Story</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><span className="text-stone-500 cursor-not-allowed">Careers</span></li>
              <li><span className="text-stone-500 cursor-not-allowed">Terms</span></li>
            </ul>
          </div>

          <div>
            <h4 className="uppercase tracking-widest text-xs font-bold mb-6 text-stone-500">Newsletter</h4>
            <div className="flex flex-col space-y-4">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-transparent border-b border-stone-700 py-2 text-sm focus:outline-none focus:border-white transition-colors placeholder:text-stone-600"
              />
              <button className="text-xs uppercase tracking-widest text-left hover:text-stone-300 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center text-xs text-stone-500">
          <p>&copy; {new Date().getFullYear()} Aether Goods. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span>Instagram</span>
            <span>Pinterest</span>
            <span>Twitter</span>
          </div>
        </div>
      </div>
    </footer>
  );
};