import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';

export default function CartDrawer() {
  const { isCartOpen, setIsCartOpen, items, updateQuantity, removeFromCart, cartTotal } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate('/checkout');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white z-50 flex flex-col shadow-2xl"
          >
            <div className="p-4 border-b border-stone-200 flex items-center justify-between bg-stone-100">
              <div className="flex items-center gap-2">
                <ShoppingBag size={18} className="text-emerald-800" />
                <h2 className="font-serif italic font-bold text-stone-900">Your Cart</h2>
                <span className="bg-white border border-stone-200 text-emerald-800 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full">
                  {items.length} items
                </span>
              </div>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="p-2 text-stone-500 hover:text-stone-900 transition-colors"
                aria-label="Close cart"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-stone-400 space-y-4">
                  <ShoppingBag size={64} className="opacity-20" />
                  <p className="text-lg">Your cart is empty.</p>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="text-emerald-600 font-semibold hover:text-emerald-700"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.cartItemId} className="flex gap-4 border-b border-stone-100 pb-4">
                    <div className="w-24 h-24 rounded-md overflow-hidden bg-stone-100 shrink-0">
                      <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-bold text-xs text-stone-900 line-clamp-2 leading-tight uppercase tracking-wider mb-1 hover:text-emerald-800 transition-colors cursor-pointer">{item.name}</h3>
                        <div className="text-[10px] text-stone-500 mb-2 space-y-0.5 uppercase tracking-wide font-medium">
                          {item.selectedOptions && Object.entries(item.selectedOptions).map(([key, val]) => (
                            <p key={key}>{key}: <span className="text-emerald-800">{String(val)}</span></p>
                          ))}
                        </div>
                        <div className="text-emerald-600 font-mono font-bold text-xs">
                          ${item.price.toFixed(2)}
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center border border-stone-200 rounded-full bg-stone-50">
                          <button 
                            className="px-2.5 py-1 text-stone-500 hover:text-stone-900 transition-colors"
                            onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                          >
                            -
                          </button>
                          <span className="px-2 py-1 text-[10px] font-bold">{item.quantity}</span>
                          <button 
                            className="px-2.5 py-1 text-stone-500 hover:text-stone-900 transition-colors"
                            onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                          >
                            +
                          </button>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.cartItemId)}
                          className="text-stone-400 hover:text-red-500 transition-colors p-1"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-4 border-t bg-stone-50">
                <div className="flex justify-between items-center mb-4 text-stone-800">
                  <span className="font-medium">Subtotal</span>
                  <span className="font-bold text-xl">${cartTotal.toFixed(2)}</span>
                </div>
                <p className="text-xs text-stone-500 text-center mb-4">
                  Shipping and taxes calculated at checkout.
                </p>
                <div className="grid grid-cols-1 gap-2">
                  <button 
                    onClick={handleCheckout}
                    className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-medium py-3 rounded-md transition-colors"
                  >
                    Proceed to Checkout
                  </button>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="w-full py-3 text-emerald-800 hover:bg-emerald-100 font-medium rounded-md transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
