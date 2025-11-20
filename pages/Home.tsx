import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data';
import { ArrowRight } from 'lucide-react';

export const Home = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden">
        <img 
          src="https://picsum.photos/seed/hero_minimal/1920/1080" 
          alt="Hero" 
          className="absolute inset-0 w-full h-full object-cover filter brightness-[0.85]"
        />
        <div className="absolute inset-0 flex items-center justify-center flex-col text-center px-4">
          <h1 className="text-5xl md:text-7xl font-serif text-white mb-6 tracking-tight font-light animate-slide-up">
            Silence & Form
          </h1>
          <p className="text-stone-200 text-lg md:text-xl max-w-lg mb-10 font-light animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Essential objects for the modern sanctuary.
          </p>
          <Link 
            to="/shop" 
            className="bg-white text-[#1A1A1A] px-8 py-4 uppercase tracking-widest text-sm hover:bg-stone-200 transition-colors animate-slide-up"
            style={{ animationDelay: '0.2s' }}
          >
            Shop Collection
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-3xl font-serif mb-2">Curated Arrivals</h2>
            <p className="text-stone-500">New additions to elevate your space.</p>
          </div>
          <Link to="/shop" className="hidden md:flex items-center gap-2 text-sm uppercase tracking-widest hover:text-stone-500 transition-colors">
            View All <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {products.slice(0, 3).map((product) => (
            <Link to={`/product/${product.id}`} key={product.id} className="group">
              <div className="overflow-hidden mb-4 relative bg-stone-200 aspect-[3/4]">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {product.isNew && (
                  <span className="absolute top-4 left-4 bg-white/90 px-3 py-1 text-[10px] uppercase tracking-widest">New</span>
                )}
              </div>
              <div className="flex justify-between items-start">
                <h3 className="text-lg font-serif font-medium group-hover:text-stone-600 transition-colors">{product.name}</h3>
                <span className="text-sm text-stone-500">${product.price}</span>
              </div>
              <p className="text-xs text-stone-400 mt-1 uppercase tracking-wide">{product.category}</p>
            </Link>
          ))}
        </div>
        
        <div className="mt-12 md:hidden text-center">
             <Link to="/shop" className="inline-flex items-center gap-2 text-sm uppercase tracking-widest hover:text-stone-500 transition-colors">
            View All <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Philosophy / Image Break */}
      <section className="grid grid-cols-1 md:grid-cols-2 md:h-[80vh]">
        <div className="bg-[#E6E4DF] flex flex-col justify-center p-12 md:p-24">
          <span className="text-xs uppercase tracking-widest text-stone-500 mb-4">Our Philosophy</span>
          <h2 className="text-4xl md:text-5xl font-serif leading-tight mb-8 text-[#1A1A1A]">
            We believe in fewer, better things. Objects that age with grace and serve a purpose.
          </h2>
          <Link to="/about" className="text-sm underline underline-offset-8 decoration-stone-400 hover:text-stone-600 hover:decoration-stone-600 transition-all self-start">
            Read our story
          </Link>
        </div>
        <div className="h-full">
             <img 
                src="https://picsum.photos/seed/interior_zen/1000/1200" 
                alt="Interior"
                className="w-full h-full object-cover"
             />
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-32 px-6 text-center bg-[#F5F4F2] relative z-10">
        <h2 className="text-3xl font-serif mb-6">Join the List</h2>
        <p className="text-stone-500 mb-8 max-w-md mx-auto">Sign up for early access to new collections and editorial content.</p>
        <form onSubmit={(e) => e.preventDefault()} className="max-w-sm mx-auto flex flex-col gap-4" aria-label="newsletter-form">
          {/* Simple controlled input with basic validation handler below when enabling */}
          <input 
            type="email" 
            name="email"
            placeholder="Your email address" 
            className="bg-transparent border-b border-stone-300 py-3 px-2 text-center focus:outline-none focus:border-[#1A1A1A] transition-colors"
            aria-label="email"
          />
          <button type="submit" className="bg-[#1A1A1A] text-white py-4 uppercase tracking-widest text-xs hover:bg-stone-800 transition-colors mt-4">
            Subscribe
          </button>
        </form>
      </section>
    </div>
  );
};