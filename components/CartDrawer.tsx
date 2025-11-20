import React from 'react';
import { useCart } from '../context/CartContext';
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export const CartDrawer = () => {
  const { isCartOpen, toggleCart, cart, removeFromCart, updateQuantity, cartTotal } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/20 backdrop-blur-sm transition-opacity duration-300"
        onClick={toggleCart}
      />
      
      {/* Drawer */}
      <div className="relative w-full max-w-md bg-[#F5F4F2] h-full shadow-2xl flex flex-col transform transition-transform duration-300 animate-slide-in-right border-l border-stone-200">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-stone-200">
          <h2 className="text-lg font-serif font-medium">Your Selection</h2>
          <button onClick={toggleCart} className="p-2 hover:bg-stone-200 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 text-stone-500">
              <span className="text-lg font-serif">Your cart is empty.</span>
              <button 
                onClick={toggleCart}
                className="text-sm underline underline-offset-4 hover:text-stone-800"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex gap-4">
                <div className="w-20 h-24 bg-stone-200 overflow-hidden rounded-sm flex-shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <h3 className="font-medium text-stone-900 line-clamp-1">{item.name}</h3>
                      <span className="text-sm font-serif">${item.price * item.quantity}</span>
                    </div>
                    <p className="text-xs text-stone-500 mt-1">{item.category}</p>
                  </div>
                  
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center border border-stone-300 rounded-sm">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 hover:bg-stone-100 transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="px-2 text-xs font-medium w-6 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 hover:bg-stone-100 transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-stone-400 hover:text-red-500 transition-colors text-xs border-b border-transparent hover:border-red-500"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-stone-200 bg-white/50 space-y-4">
            <div className="flex justify-between items-end">
              <span className="text-sm text-stone-500 uppercase tracking-wider">Subtotal</span>
              <span className="text-xl font-serif">${cartTotal.toFixed(2)}</span>
            </div>
            <p className="text-xs text-stone-400 text-center">Shipping & taxes calculated at checkout.</p>
            <Link 
              to="/checkout" 
              onClick={toggleCart}
              className="block w-full bg-[#1A1A1A] text-white text-center py-4 text-sm uppercase tracking-widest hover:bg-stone-800 transition-colors"
            >
              Checkout
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};