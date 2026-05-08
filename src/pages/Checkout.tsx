import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Checkout() {
  const { items, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  const shippingCost = cartTotal > 50 || cartTotal === 0 ? 0 : 5.99;
  const taxes = cartTotal * 0.08; // 8% tax
  const total = cartTotal + shippingCost + taxes;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setOrderNumber(`SFC-${Math.floor(Math.random() * 1000000)}`);
      clearCart();
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <motion.div 
          initial={{ scale: 0 }} 
          animate={{ scale: 1 }} 
          className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8"
        >
          <CheckCircle2 size={48} />
        </motion.div>
        <h1 className="text-4xl font-serif font-bold text-stone-900 mb-4">Thank you for your order!</h1>
        <p className="text-stone-600 mb-2">We've received your order and will begin processing it right away.</p>
        <p className="text-stone-900 font-medium mb-8">Order Number: {orderNumber}</p>
        <Link 
          to="/" 
          className="inline-block bg-emerald-800 hover:bg-emerald-900 text-white px-8 py-4 rounded-md font-medium transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-3xl font-serif font-bold mb-4">Your cart is empty</h1>
        <Link to="/category/all" className="text-emerald-700 font-medium hover:underline">
          Go to Shop <ArrowLeft className="inline ml-2" size={16} />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1400px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/cart" className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-stone-500 hover:text-emerald-800 mb-8 border border-stone-200 bg-white px-4 py-2 rounded-full transition-colors">
        <ArrowLeft size={14} /> Back to Cart
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Checkout Form */}
        <div className="lg:col-span-7 xl:col-span-8 bg-white rounded-[2rem] p-8 border border-stone-200">
          <form onSubmit={handleSubmit} className="space-y-12">
            {/* Contact Info */}
            <section>
              <h2 className="text-xl font-serif font-bold italic text-emerald-800 mb-6 pb-4 border-b border-stone-100">Contact Information</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-900 mb-2">Email address</label>
                  <input type="email" required className="w-full px-6 py-4 rounded-full border border-stone-200 bg-stone-50 focus:ring-1 focus:ring-emerald-800 focus:border-emerald-800 outline-none transition-colors text-sm" />
                </div>
                <label className="flex items-center gap-3 text-stone-600 text-sm cursor-pointer ml-2">
                  <input type="checkbox" className="rounded text-emerald-800 focus:ring-emerald-800 w-4 h-4" defaultChecked />
                  Email me with news and offers
                </label>
              </div>
            </section>

            {/* Shipping Info */}
            <section>
              <h2 className="text-xl font-serif font-bold italic text-emerald-800 mb-6 pb-4 border-b border-stone-100">Shipping Address</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-900 mb-2">First name</label>
                  <input type="text" required className="w-full px-6 py-4 rounded-full border border-stone-200 bg-stone-50 focus:ring-1 focus:ring-emerald-800 focus:border-emerald-800 outline-none transition-colors text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-900 mb-2">Last name</label>
                  <input type="text" required className="w-full px-6 py-4 rounded-full border border-stone-200 bg-stone-50 focus:ring-1 focus:ring-emerald-800 focus:border-emerald-800 outline-none transition-colors text-sm" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-900 mb-2">Address</label>
                  <input type="text" required className="w-full px-6 py-4 rounded-full border border-stone-200 bg-stone-50 focus:ring-1 focus:ring-emerald-800 focus:border-emerald-800 outline-none transition-colors text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-900 mb-2">City</label>
                  <input type="text" required className="w-full px-6 py-4 rounded-full border border-stone-200 bg-stone-50 focus:ring-1 focus:ring-emerald-800 focus:border-emerald-800 outline-none transition-colors text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-900 mb-2">ZIP / Postal code</label>
                  <input type="text" required className="w-full px-6 py-4 rounded-full border border-stone-200 bg-stone-50 focus:ring-1 focus:ring-emerald-800 focus:border-emerald-800 outline-none transition-colors text-sm" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-900 mb-2">Country</label>
                  <select className="w-full px-6 py-4 rounded-full border border-stone-200 bg-stone-50 focus:ring-1 focus:ring-emerald-800 focus:border-emerald-800 outline-none transition-colors text-sm appearance-none">
                    <option>United States</option>
                    <option>Canada</option>
                    <option>United Kingdom</option>
                    <option>Australia</option>
                  </select>
                </div>
              </div>
            </section>

            {/* Payment Info */}
            <section>
              <h2 className="text-xl font-serif font-bold italic text-emerald-800 mb-6 pb-4 border-b border-stone-100">Payment Method</h2>
              <div className="space-y-4">
                <div className="border border-emerald-800 bg-stone-50 p-6 rounded-3xl flex items-center gap-3">
                  <input type="radio" name="payment" id="card" className="text-emerald-800 focus:ring-emerald-800 w-4 h-4" defaultChecked />
                  <label htmlFor="card" className="font-bold text-xs uppercase tracking-widest text-stone-900 cursor-pointer">Credit or Debit Card</label>
                </div>
                {/* Simulated Stripe/Card Input */}
                <div className="p-6 border border-stone-200 rounded-3xl bg-white space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-900 mb-2">Card number</label>
                    <input type="text" placeholder="0000 0000 0000 0000" className="w-full px-6 py-4 rounded-full border border-stone-200 bg-stone-50 focus:ring-1 focus:ring-emerald-800 focus:border-emerald-800 outline-none transition-colors text-sm font-mono" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-900 mb-2">Expiration date</label>
                      <input type="text" placeholder="MM/YY" className="w-full px-6 py-4 rounded-full border border-stone-200 bg-stone-50 focus:ring-1 focus:ring-emerald-800 focus:border-emerald-800 outline-none transition-colors text-sm font-mono" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-900 mb-2">Security code</label>
                      <input type="text" placeholder="CVC" className="w-full px-6 py-4 rounded-full border border-stone-200 bg-stone-50 focus:ring-1 focus:ring-emerald-800 focus:border-emerald-800 outline-none transition-colors text-sm font-mono" />
                    </div>
                  </div>
                </div>

                <div className="border border-stone-200 p-6 rounded-3xl flex items-center gap-3 hover:bg-stone-50 transition-colors">
                  <input type="radio" name="payment" id="paypal" className="text-emerald-800 focus:ring-emerald-800 w-4 h-4" />
                  <label htmlFor="paypal" className="font-bold text-xs uppercase tracking-widest text-stone-900 cursor-pointer">PayPal</label>
                </div>
              </div>
            </section>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className={`w-full py-5 rounded-full font-bold text-xs uppercase tracking-widest transition-all shadow hover:shadow-lg flex justify-center items-center gap-2 ${
                isSubmitting ? 'bg-stone-300 text-stone-500 cursor-not-allowed border border-stone-300' : 'bg-emerald-800 hover:bg-emerald-900 text-white'
              }`}
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }} className="w-4 h-4 border-2 border-stone-500 border-t-transparent rounded-full" />
                  Processing...
                </span>
              ) : (
                `Pay $${total.toFixed(2)}`
              )}
            </button>
            <p className="text-center text-[10px] uppercase tracking-widest font-bold text-stone-500 mt-4 flex items-center justify-center gap-1">
              <ShieldCheck size={14} className="text-emerald-800" /> Secure encrypted checkout
            </p>
          </form>
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-5 xl:col-span-4">
          <div className="bg-stone-100 p-8 rounded-[2rem] border border-stone-200 sticky top-24">
            <h2 className="text-xl font-serif font-bold italic text-emerald-800 mb-6 pb-4 border-b border-stone-200">Order Summary</h2>
            
            <div className="space-y-4 mb-6 max-h-[40vh] overflow-y-auto pr-2">
              {items.map(item => (
                <div key={item.cartItemId} className="flex gap-4 items-center bg-white p-3 rounded-[1.5rem] border border-stone-200">
                  <div className="relative w-16 h-16 shrink-0 rounded-xl overflow-hidden bg-stone-100">
                    <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                    <span className="absolute top-0 right-0 bg-stone-900 text-white w-5 h-5 rounded-bl-xl rounded-tr-xl flex items-center justify-center text-[10px] font-bold z-10">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1 flex flex-col">
                    <h3 className="font-bold text-[10px] uppercase tracking-wide text-stone-900 line-clamp-1">{item.name}</h3>
                    <div className="text-[10px] text-stone-500 mt-0.5">
                      {item.selectedOptions && Object.values(item.selectedOptions).join(' / ')}
                    </div>
                  </div>
                  <span className="font-mono font-bold text-emerald-800 text-sm ml-2">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-stone-200 pt-6 space-y-4 text-xs font-bold uppercase tracking-wider text-stone-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-stone-900 font-mono">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-stone-900 font-mono">{shippingCost === 0 ? 'Free' : `$${shippingCost.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated taxes</span>
                <span className="text-stone-900 font-mono">${taxes.toFixed(2)}</span>
              </div>
            </div>
            
            <div className="border-t border-stone-300 mt-6 pt-6 flex justify-between items-end">
              <span className="font-bold text-xs uppercase tracking-widest text-emerald-800">Total</span>
              <div className="text-right">
                <span className="text-[10px] font-bold text-stone-400 mr-2 uppercase tracking-wide">USD</span>
                <span className="font-bold font-mono text-3xl text-emerald-800">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
