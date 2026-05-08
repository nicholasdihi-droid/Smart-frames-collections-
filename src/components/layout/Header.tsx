import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Search, Menu, X, User } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { motion, AnimatePresence } from 'motion/react';
import { CATEGORIES } from '../../data/products';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { itemCount, setIsCartOpen } = useCart();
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
  }, [location.pathname]);

  return (
    <>
      <div className="bg-emerald-800 text-stone-50 text-xs py-2 px-6 flex justify-center sm:justify-between items-center tracking-wider font-semibold uppercase">
        <span>Free Shipping on Orders Over $50</span>
        <span className="hidden sm:inline">Currency: USD</span>
      </div>
      
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled ? 'bg-white shadow-sm border-b border-stone-200 py-3' : 'bg-white border-b border-stone-200 py-4'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-4 lg:hidden">
            <button onClick={() => setIsMobileMenuOpen(true)} className="p-2 text-stone-900">
              <Menu size={24} />
            </button>
          </div>

          <Link to="/" className="flex-shrink-0 flex items-center">
            <span className="font-serif font-bold text-2xl tracking-tighter italic text-emerald-800">
              SmartFrames.
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            <div className="group relative">
              <button className="text-stone-600 font-medium hover:text-emerald-800 border-b-2 border-transparent hover:border-emerald-800 pb-1 transition-all">
                Shop by Category
              </button>
              <div className="absolute top-10 left-0 w-64 bg-white shadow-xl rounded-lg py-2 border border-stone-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                {CATEGORIES.map(category => (
                  <Link
                    key={category}
                    to={`/category/${encodeURIComponent(category.toLowerCase())}`}
                    className="block px-4 py-2 text-sm text-stone-600 hover:bg-stone-50 hover:text-emerald-800"
                  >
                    {category}
                  </Link>
                ))}
              </div>
            </div>
            <Link to="/custom-orders" className="text-stone-600 font-medium hover:text-emerald-800 border-b-2 border-transparent hover:border-emerald-800 pb-1 transition-all">
              Custom Orders
            </Link>
            <Link to="/about" className="text-stone-600 font-medium hover:text-emerald-800 border-b-2 border-transparent hover:border-emerald-800 pb-1 transition-all">
              About Us
            </Link>
            <Link to="/contact" className="text-stone-600 font-medium hover:text-emerald-800 border-b-2 border-transparent hover:border-emerald-800 pb-1 transition-all">
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <button className="hidden sm:flex items-center justify-center p-2 text-stone-600 hover:text-emerald-800 transition">
              <Search size={20} />
            </button>
            <button className="hidden sm:flex items-center justify-center p-2 text-stone-600 hover:text-emerald-800 transition">
              <User size={20} />
            </button>
            <button 
              className="flex items-center justify-center p-2 text-stone-900 hover:text-emerald-800 transition relative"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingCart size={20} />
              {itemCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center w-[18px] h-[18px] text-[10px] font-bold text-white bg-emerald-600 rounded-full shrink-0">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/50 z-50 lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-4/5 max-w-sm bg-white z-50 flex flex-col shadow-2xl lg:hidden"
            >
              <div className="p-4 border-b flex items-center justify-between">
                <span className="font-serif font-bold text-xl text-emerald-900">Menu</span>
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-gray-500 hover:bg-gray-100 rounded-full">
                  <X size={24} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto py-4">
                <div className="px-4 mb-4">
                  <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Categories</h3>
                  <div className="space-y-1">
                    {CATEGORIES.map(category => (
                      <Link
                        key={category}
                        to={`/category/${encodeURIComponent(category.toLowerCase())}`}
                        className="block px-3 py-2 -mx-3 rounded-md text-base text-gray-800 hover:bg-emerald-50 hover:text-emerald-800"
                      >
                        {category}
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="px-4 border-t pt-4">
                  <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Pages</h3>
                  <div className="space-y-1">
                    <Link to="/custom-orders" className="block px-3 py-2 -mx-3 rounded-md text-base text-gray-800 hover:bg-emerald-50">Custom Orders</Link>
                    <Link to="/about" className="block px-3 py-2 -mx-3 rounded-md text-base text-gray-800 hover:bg-emerald-50">About</Link>
                    <Link to="/contact" className="block px-3 py-2 -mx-3 rounded-md text-base text-gray-800 hover:bg-emerald-50">Contact</Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
