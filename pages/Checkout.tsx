import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export const Checkout = () => {
  const { cart, cartTotal } = useCart();
  const [step, setStep] = useState(1); // 1: Info, 2: Payment, 3: Success

  if (cart.length === 0 && step !== 3) {
    return (
      <div className="min-h-screen pt-32 flex flex-col items-center justify-center">
        <h1 className="text-2xl font-serif mb-4">Your cart is empty</h1>
        <Link to="/shop" className="text-sm underline">Continue Shopping</Link>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="min-h-screen pt-32 flex flex-col items-center justify-center animate-fade-in px-4 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6 text-green-600">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
        </div>
        <h1 className="text-4xl font-serif mb-4">Order Confirmed</h1>
        <p className="text-stone-500 mb-8">Thank you for your purchase. Order #AE-{Math.floor(Math.random() * 10000)}</p>
        <Link to="/" className="bg-[#1A1A1A] text-white px-8 py-3 uppercase tracking-widest text-sm hover:bg-stone-700">Return Home</Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#F5F4F2]">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Left Column: Form */}
        <div className="animate-fade-in">
          <h2 className="text-2xl font-serif mb-8">
            {step === 1 ? 'Shipping Information' : 'Payment Details'}
          </h2>

          {step === 1 && (
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
              <div className="grid grid-cols-2 gap-4">
                <input required type="text" placeholder="First Name" className="w-full bg-transparent border border-stone-300 p-3 focus:border-[#1A1A1A] outline-none" />
                <input required type="text" placeholder="Last Name" className="w-full bg-transparent border border-stone-300 p-3 focus:border-[#1A1A1A] outline-none" />
              </div>
              <input required type="email" placeholder="Email Address" className="w-full bg-transparent border border-stone-300 p-3 focus:border-[#1A1A1A] outline-none" />
              <input required type="text" placeholder="Address" className="w-full bg-transparent border border-stone-300 p-3 focus:border-[#1A1A1A] outline-none" />
              <div className="grid grid-cols-2 gap-4">
                <input required type="text" placeholder="City" className="w-full bg-transparent border border-stone-300 p-3 focus:border-[#1A1A1A] outline-none" />
                <input required type="text" placeholder="Postal Code" className="w-full bg-transparent border border-stone-300 p-3 focus:border-[#1A1A1A] outline-none" />
              </div>
              <button type="submit" className="w-full bg-[#1A1A1A] text-white py-4 uppercase tracking-widest hover:bg-stone-800 transition-colors mt-6">
                Continue to Payment
              </button>
            </form>
          )}

          {step === 2 && (
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setStep(3); }}>
              <div className="border border-stone-300 p-4 rounded-sm bg-white/50">
                <p className="text-xs uppercase text-stone-500 mb-1">Contact</p>
                <p className="text-sm">user@example.com</p>
              </div>
              
              <div className="space-y-4 pt-4">
                <input required type="text" placeholder="Card Number" className="w-full bg-transparent border border-stone-300 p-3 focus:border-[#1A1A1A] outline-none" />
                <div className="grid grid-cols-2 gap-4">
                  <input required type="text" placeholder="MM / YY" className="w-full bg-transparent border border-stone-300 p-3 focus:border-[#1A1A1A] outline-none" />
                  <input required type="text" placeholder="CVC" className="w-full bg-transparent border border-stone-300 p-3 focus:border-[#1A1A1A] outline-none" />
                </div>
              </div>

              <div className="flex gap-4 mt-6">
                <button type="button" onClick={() => setStep(1)} className="w-1/3 text-stone-500 text-sm hover:text-[#1A1A1A] underline">Back</button>
                <button type="submit" className="w-2/3 bg-[#1A1A1A] text-white py-4 uppercase tracking-widest hover:bg-stone-800 transition-colors">
                  Pay ${cartTotal.toFixed(2)}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Right Column: Order Summary */}
        <div className="bg-white p-8 h-fit sticky top-32 shadow-sm border border-stone-100">
          <h3 className="font-serif text-lg mb-6 border-b border-stone-100 pb-4">Order Summary</h3>
          <div className="space-y-4 mb-6 max-h-80 overflow-y-auto pr-2">
            {cart.map(item => (
              <div key={item.id} className="flex gap-4">
                 <div className="w-16 h-20 bg-stone-100 overflow-hidden shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                 </div>
                 <div className="flex-1">
                    <p className="text-sm font-medium">{item.name}</p>
                    <p className="text-xs text-stone-500">Qty: {item.quantity}</p>
                 </div>
                 <p className="text-sm font-medium">${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>
          <div className="space-y-2 pt-4 border-t border-stone-100 text-sm">
            <div className="flex justify-between text-stone-500">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-stone-500">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between text-lg font-serif font-medium pt-4 border-t border-stone-100 mt-4">
              <span>Total</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};