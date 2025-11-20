import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { useAuth } from '../context/AuthContext';
import { Search, SlidersHorizontal, Heart } from 'lucide-react';

export const Shop = () => {
  const { products, getCategories } = useProducts();
  const { toggleWishlist, isInWishlist } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  const categories = useMemo(() => getCategories(), [products]);

  const [sort, setSort] = useState<'newest' | 'price-asc' | 'price-desc'>('newest');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState<{min: number, max: number}>({ min: 0, max: 1000 });

  const filteredProducts = useMemo(() => {
    let items = products;

    // Search
    if (searchQuery) {
      const lowerQuery = searchQuery.toLowerCase();
      items = items.filter(p => 
        p.name.toLowerCase().includes(lowerQuery) || 
        p.category.toLowerCase().includes(lowerQuery)
      );
    }

    // Category
    if (selectedCategory !== 'All') {
      items = items.filter(p => p.category === selectedCategory);
    }

    // Price Range
    items = items.filter(p => p.price >= priceRange.min && p.price <= priceRange.max);
    
    // Sort
    if (sort === 'price-asc') {
      items = [...items].sort((a, b) => a.price - b.price);
    } else if (sort === 'price-desc') {
      items = [...items].sort((a, b) => b.price - a.price);
    } else {
      items = [...items].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    }
    return items;
  }, [products, selectedCategory, sort, searchQuery, priceRange]);

  return (
    <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto min-h-screen animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
        <div>
          <h1 className="text-4xl font-serif mb-4">Shop Collection</h1>
          <p className="text-stone-500">Thoughtfully designed objects for modern living.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center w-full md:w-auto">
          <div className="relative group w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 group-focus-within:text-[#1A1A1A] transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-stone-50 border-b border-stone-200 py-2 pl-10 pr-4 focus:outline-none focus:border-[#1A1A1A] transition-colors"
            />
          </div>
          
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className="lg:hidden flex items-center gap-2 text-sm uppercase tracking-widest hover:text-stone-500 transition-colors"
          >
            <SlidersHorizontal size={16} /> Filters
          </button>

          <div className="relative">
            <select 
              value={sort}
              onChange={(e) => setSort(e.target.value as any)}
              className="appearance-none bg-transparent border-b border-stone-200 pl-2 pr-8 py-2 text-sm text-[#1A1A1A] font-medium focus:outline-none cursor-pointer hover:border-[#1A1A1A] transition-colors"
            >
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-stone-500">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar Filters */}
        <div className={`lg:w-64 flex-shrink-0 space-y-8 ${showFilters ? 'block' : 'hidden lg:block'}`}>
          <div>
            <h3 className="text-sm font-serif mb-4 border-b border-stone-200 pb-2">Categories</h3>
            <div className="flex flex-col gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-sm text-left transition-colors ${
                    selectedCategory === cat 
                      ? 'text-[#1A1A1A] font-medium' 
                      : 'text-stone-400 hover:text-stone-600'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-serif mb-4 border-b border-stone-200 pb-2">Price Range</h3>
            <div className="flex items-center gap-2 text-sm">
              <input 
                type="number" 
                value={priceRange.min}
                onChange={(e) => setPriceRange({...priceRange, min: Number(e.target.value)})}
                className="w-20 p-2 bg-stone-50 border border-stone-200 focus:outline-none focus:border-[#1A1A1A]"
                placeholder="Min"
              />
              <span className="text-stone-400">-</span>
              <input 
                type="number" 
                value={priceRange.max}
                onChange={(e) => setPriceRange({...priceRange, max: Number(e.target.value)})}
                className="w-20 p-2 bg-stone-50 border border-stone-200 focus:outline-none focus:border-[#1A1A1A]"
                placeholder="Max"
              />
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-grow">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-24 text-stone-500">
              <p>No products found matching your criteria.</p>
              <button 
                onClick={() => {
                  setSearchQuery(''); 
                  setSelectedCategory('All');
                  setPriceRange({ min: 0, max: 1000 });
                }}
                className="mt-4 text-[#1A1A1A] underline underline-offset-4"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {filteredProducts.map((product) => (
                <div key={product.id} className="group flex flex-col h-full relative">
                  <Link to={`/product/${product.id}`} className="block overflow-hidden mb-4 relative bg-stone-100 aspect-[3/4]">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-95 group-hover:opacity-100"
                    />
                    {product.isNew && (
                      <span className="absolute top-3 left-3 bg-white/90 px-2 py-1 text-[10px] uppercase tracking-widest">New</span>
                    )}
                  </Link>
                  
                  <button 
                    onClick={(e) => {
                      e.preventDefault();
                      toggleWishlist(product.id);
                    }}
                    className="absolute top-3 right-3 p-2 bg-white/80 hover:bg-white rounded-full transition-colors z-10 opacity-0 group-hover:opacity-100"
                  >
                    <Heart 
                      size={16} 
                      className={isInWishlist(product.id) ? "fill-[#1A1A1A] text-[#1A1A1A]" : "text-[#1A1A1A]"} 
                    />
                  </button>

                  <Link to={`/product/${product.id}`} className="flex justify-between items-start mt-auto">
                    <div>
                      <h3 className="text-base font-serif text-[#1A1A1A] group-hover:text-stone-600 transition-colors">{product.name}</h3>
                      <p className="text-xs text-stone-400 mt-1 uppercase tracking-wider">{product.category}</p>
                    </div>
                    <span className="text-sm text-[#1A1A1A] font-medium">${product.price}</span>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};