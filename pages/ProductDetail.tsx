import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { ChevronDown, ArrowLeft, Heart } from 'lucide-react';

export const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products } = useProducts();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useAuth();
  const product = products.find(p => p.id === id);
  const [quantity, setQuantity] = useState(1);
  const [activeAccordion, setActiveAccordion] = useState<string | null>('details');

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) return <div className="pt-32 text-center">Product not found</div>;

  return (
    <div className="pt-32 pb-24 min-h-screen animate-fade-in">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <button onClick={() => navigate(-1)} className="flex items-center text-stone-500 hover:text-[#1A1A1A] mb-8 text-sm uppercase tracking-wide">
          <ArrowLeft size={16} className="mr-2" /> Back
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
          {/* Image Gallery */}
          <div className="space-y-4">
             <div className="bg-stone-100 aspect-[4/5] overflow-hidden relative">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                <button 
                  onClick={() => toggleWishlist(product.id)}
                  className="absolute top-4 right-4 p-3 bg-white/80 hover:bg-white rounded-full transition-colors z-10"
                >
                  <Heart 
                    size={20} 
                    className={isInWishlist(product.id) ? "fill-[#1A1A1A] text-[#1A1A1A]" : "text-[#1A1A1A]"} 
                  />
                </button>
             </div>
             <div className="grid grid-cols-2 gap-4">
                <div className="bg-stone-100 aspect-square overflow-hidden">
                    <img src={`https://picsum.photos/seed/${product.id}_detail1/600/600`} alt="Detail 1" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="bg-stone-100 aspect-square overflow-hidden">
                    <img src={`https://picsum.photos/seed/${product.id}_detail2/600/600`} alt="Detail 2" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
             </div>
          </div>

          {/* Info */}
          <div className="flex flex-col sticky top-32 h-fit">
            <span className="text-stone-500 text-sm uppercase tracking-widest mb-2">{product.category}</span>
            <h1 className="text-4xl md:text-5xl font-serif mb-4 text-[#1A1A1A]">{product.name}</h1>
            <p className="text-2xl text-[#1A1A1A] font-light mb-8">${product.price}</p>
            
            <p className="text-stone-600 leading-relaxed mb-8 font-light">
              {product.description}
            </p>

            <div className="border-y border-stone-200 py-8 mb-8">
              <div className="flex items-center justify-between mb-6">
                <span className="text-sm uppercase tracking-widest text-stone-500">Quantity</span>
                <div className="flex items-center border border-stone-300">
                  <button 
                    className="px-4 py-2 hover:bg-stone-100"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    -
                  </button>
                  <span className="px-4 py-2 min-w-[3rem] text-center">{quantity}</span>
                  <button 
                    className="px-4 py-2 hover:bg-stone-100"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    +
                  </button>
                </div>
              </div>

              <button 
                onClick={() => addToCart(product, quantity)}
                className="w-full bg-[#1A1A1A] text-white py-4 uppercase tracking-widest hover:bg-stone-700 transition-all active:scale-[0.99]"
              >
                Add to Cart — ${(product.price * quantity).toFixed(2)}
              </button>
            </div>

            {/* Accordions */}
            <div className="space-y-2">
              <div className="border-b border-stone-200">
                <button 
                  onClick={() => setActiveAccordion(activeAccordion === 'details' ? null : 'details')}
                  className="w-full py-4 flex justify-between items-center text-left"
                >
                  <span className="font-serif text-lg">Product Details</span>
                  <ChevronDown className={`transition-transform ${activeAccordion === 'details' ? 'rotate-180' : ''}`} size={18} />
                </button>
                <div className={`overflow-hidden transition-[max-height] duration-300 ${activeAccordion === 'details' ? 'max-h-48' : 'max-h-0'}`}>
                  <ul className="pb-4 list-disc list-inside text-stone-600 text-sm space-y-1">
                    {product.details.map((detail, i) => <li key={i}>{detail}</li>)}
                  </ul>
                </div>
              </div>
              
              <div className="border-b border-stone-200">
                <button 
                  onClick={() => setActiveAccordion(activeAccordion === 'shipping' ? null : 'shipping')}
                  className="w-full py-4 flex justify-between items-center text-left"
                >
                  <span className="font-serif text-lg">Shipping & Returns</span>
                  <ChevronDown className={`transition-transform ${activeAccordion === 'shipping' ? 'rotate-180' : ''}`} size={18} />
                </button>
                <div className={`overflow-hidden transition-[max-height] duration-300 ${activeAccordion === 'shipping' ? 'max-h-48' : 'max-h-0'}`}>
                  <p className="pb-4 text-stone-600 text-sm leading-relaxed">
                    Free standard shipping on all orders over $150. Returns accepted within 30 days of delivery in original packaging.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};