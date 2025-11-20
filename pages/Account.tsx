import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useProducts } from '../context/ProductContext';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, Heart } from 'lucide-react';

export const Account = () => {
  const { user, logout } = useAuth();
  const { products } = useProducts();
  const navigate = useNavigate();

  if (!user) {
    navigate('/login');
    return null;
  }

  const wishlistItems = products.filter(p => user.wishlist?.includes(p.id));

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto min-h-screen animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 border-b border-stone-200 pb-8">
        <div>
          <h1 className="text-4xl font-serif mb-2">My Account</h1>
          <p className="text-stone-500">Welcome back, {user.name}</p>
        </div>
        <button 
          onClick={handleLogout}
          className="flex items-center gap-2 text-sm uppercase tracking-widest hover:text-stone-500 transition-colors mt-4 md:mt-0"
        >
          <LogOut size={16} /> Sign Out
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Sidebar / Info */}
        <div className="space-y-8">
          <div className="bg-stone-50 p-8">
            <h2 className="text-lg font-serif mb-4">Account Details</h2>
            <div className="space-y-2 text-sm text-stone-600">
              <p><span className="uppercase tracking-widest text-xs text-stone-400 block mb-1">Name</span> {user.name}</p>
              <p><span className="uppercase tracking-widest text-xs text-stone-400 block mb-1">Email</span> {user.email}</p>
            </div>
          </div>
          
          {user.isAdmin && (
             <Link to="/admin" className="block w-full bg-[#1A1A1A] text-white py-4 text-center uppercase tracking-widest text-xs hover:bg-stone-800 transition-colors">
                Go to Admin Dashboard
             </Link>
          )}
        </div>

        {/* Wishlist */}
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-serif mb-8 flex items-center gap-3">
            <Heart size={24} className="text-[#1A1A1A]" /> Wishlist
          </h2>
          
          {wishlistItems.length === 0 ? (
            <div className="text-center py-12 bg-stone-50 text-stone-500">
              <p>Your wishlist is empty.</p>
              <Link to="/shop" className="inline-block mt-4 text-[#1A1A1A] underline underline-offset-4">
                Browse Collection
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {wishlistItems.map((product) => (
                <Link to={`/product/${product.id}`} key={product.id} className="group flex flex-col">
                  <div className="overflow-hidden mb-4 relative bg-stone-100 aspect-[3/4]">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-95 group-hover:opacity-100"
                    />
                  </div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-base font-serif text-[#1A1A1A] group-hover:text-stone-600 transition-colors">{product.name}</h3>
                      <p className="text-xs text-stone-400 mt-1 uppercase tracking-wider">{product.category}</p>
                    </div>
                    <span className="text-sm text-[#1A1A1A] font-medium">${product.price}</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
