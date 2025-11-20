import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, User } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const Navbar = () => {
  const { toggleCart, cartCount } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navClasses = `fixed top-0 left-0 right-0 z-40 transition-all duration-300 border-b ${
    isScrolled || isMobileMenuOpen ? 'bg-[#F5F4F2]/95 backdrop-blur-sm border-stone-200 py-4' : 'bg-transparent border-transparent py-6'
  }`;

  const NavLink = ({ to, children }: React.PropsWithChildren<{ to: string }>) => (
    <Link
      to={to}
      className="text-sm uppercase tracking-widest hover:text-stone-500 transition-colors duration-200 font-medium"
    >
      {children}
    </Link>
  );

  return (
    <nav className={navClasses}>
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 -ml-2" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Desktop Links (Left) */}
        <div className="hidden md:flex items-center space-x-8">
          <NavLink to="/shop">Shop</NavLink>
          <NavLink to="/about">About</NavLink>
        </div>

        {/* Logo */}
        <Link to="/" className="text-2xl md:text-3xl font-serif tracking-tighter font-semibold absolute left-1/2 transform -translate-x-1/2">
          AETHER
        </Link>

        {/* Icons (Right) */}
        <div className="flex items-center space-x-6">
          <Link to="/account" className="hidden md:block p-2 hover:text-stone-500 transition-colors">
            <User size={22} strokeWidth={1.5} />
          </Link>
          <button onClick={toggleCart} className="relative group p-2 -mr-2">
            <ShoppingBag size={22} strokeWidth={1.5} className="group-hover:stroke-stone-500 transition-colors" />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-stone-800 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-[#F5F4F2] border-b border-stone-200 py-8 px-6 flex flex-col space-y-6 shadow-xl fade-in">
          <Link to="/" className="text-xl font-serif">Home</Link>
          <Link to="/shop" className="text-xl font-serif">Shop</Link>
          <Link to="/about" className="text-xl font-serif">About</Link>
          <Link to="/account" className="text-xl font-serif">Account</Link>
          <Link to="/contact" className="text-xl font-serif">Contact</Link>
        </div>
      )}
    </nav>
  );
};