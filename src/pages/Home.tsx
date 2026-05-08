import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Truck, ShieldCheck, Palette, Tag, ShoppingCart } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../data/products';
import { useCart } from '../context/CartContext';

export default function Home() {
  const bestSellers = PRODUCTS.filter(p => p.isBestSeller).slice(0, 4);
  const { addToCart } = useCart();

  const heroImages = [
    'https://images.unsplash.com/photo-1513161455079-7dc1de15ef3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
    'https://images.unsplash.com/photo-1544967082-d9d25d867d66?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80'
  ];

  return (
    <div className="max-w-[1400px] mx-auto w-full px-4 py-4 space-y-4">
      {/* Hero & Best Sellers Section (Bento Grid Left Column) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        
        {/* Left column spans 7 */}
        <section className="lg:col-span-12 xl:col-span-8 flex flex-col gap-4">
          <div className="bg-stone-100 rounded-[2rem] p-8 md:p-12 lg:p-14 flex flex-col justify-center relative overflow-hidden border border-stone-200 min-h-[500px]">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-600 opacity-10 rounded-full -mr-20 -mt-20"></div>
            
            <div className="relative z-10 flex flex-col">
              <span className="text-emerald-600 font-bold text-xs uppercase tracking-[0.2em] mb-4">New Collection Available</span>
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-4xl md:text-5xl lg:text-6xl font-serif leading-tight text-emerald-800 mb-6"
              >
                Transform Memories into <br/><span className="italic">Timeless Treasures</span>
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-stone-600 max-w-md mb-8 leading-relaxed italic"
              >
                From custom t-shirts to artisanal mirrors, we create personalized gifts that speak from the heart.
              </motion.p>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
              >
                <Link to="/category/all" className="bg-emerald-800 hover:bg-emerald-900 text-white px-8 py-3 rounded-full font-bold text-sm transition-all shadow hover:shadow-lg text-center">
                  Shop Now
                </Link>
                <Link to="/custom-orders" className="bg-transparent border-2 border-emerald-800 text-emerald-800 hover:bg-emerald-800 hover:text-white px-8 py-3 rounded-full font-bold text-sm transition-all text-center">
                  Custom Orders
                </Link>
              </motion.div>
            </div>
          </div>

          {/* Mini Best Sellers underneath hero */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {bestSellers.map(product => (
              <div key={product.id} className="bg-white rounded-2xl p-3 border border-stone-200 shadow-sm flex flex-col">
                <Link to={`/product/${product.id}`} className="bg-stone-100 h-40 rounded-xl mb-3 flex items-center justify-center font-serif italic text-stone-400 overflow-hidden relative">
                  <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                  {product.originalPrice && <div className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">SALE</div>}
                </Link>
                <div className="flex justify-between items-start px-1 mt-auto">
                  <div className="flex flex-col">
                    <Link to={`/product/${product.id}`}>
                      <h3 className="text-xs font-bold text-stone-900 line-clamp-1 hover:text-emerald-800">{product.name}</h3>
                    </Link>
                    <span className="text-emerald-600 text-xs font-bold font-mono mt-1">${product.price.toFixed(2)}</span>
                  </div>
                  <button 
                    onClick={(e) => { e.preventDefault(); addToCart(product, 1); }}
                    className="bg-emerald-800 rounded-full p-2 text-white hover:bg-emerald-900 transition flex-shrink-0"
                  >
                    <ShoppingCart size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Bento Categories Right side */}
        <section className="lg:col-span-12 xl:col-span-4 grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-2 gap-4">
          <Link to="/category/t-shirts" className="bg-emerald-800 text-white rounded-2xl p-5 flex flex-col justify-end border border-emerald-800 relative overflow-hidden group min-h-[160px] xl:min-h-0">
            <span className="text-[10px] uppercase font-bold tracking-widest opacity-60 z-10">Apparel</span>
            <div className="font-serif text-xl font-bold italic z-10 group-hover:scale-105 transition-transform origin-bottom-left">T-Shirts</div>
          </Link>
          
          <Link to="/category/wedding%20cards" className="bg-emerald-600 text-white rounded-2xl p-5 flex flex-col justify-end border border-emerald-600 relative overflow-hidden group min-h-[160px] xl:min-h-0">
            <span className="text-[10px] uppercase font-bold tracking-widest opacity-60 z-10">Events</span>
            <div className="font-serif text-xl font-bold italic z-10 group-hover:scale-105 transition-transform origin-bottom-left">Wedding Cards</div>
          </Link>

          <Link to="/category/birthday%20cards" className="bg-[#1A3A32] text-white rounded-2xl p-5 flex flex-col justify-end border border-[#1A3A32] relative overflow-hidden group min-h-[160px] xl:min-h-0">
            <span className="text-[10px] uppercase font-bold tracking-widest opacity-60 z-10">Personal</span>
            <div className="font-serif text-xl font-bold italic z-10 group-hover:scale-105 transition-transform origin-bottom-left">Birthday Cards</div>
          </Link>

          <Link to="/category/signage%20%26%20stamps" className="bg-stone-100 text-emerald-800 rounded-2xl p-5 flex flex-col justify-end border border-stone-200 relative overflow-hidden group min-h-[160px] xl:min-h-0">
            <span className="text-[10px] uppercase font-bold tracking-widest opacity-50 z-10">Business</span>
            <div className="font-serif text-xl font-bold italic z-10 group-hover:scale-105 transition-transform origin-bottom-left">Custom Stamps</div>
          </Link>

          <Link to="/category/photo%20frames" className="bg-white text-stone-900 rounded-2xl p-5 flex flex-col justify-end border border-stone-200 relative overflow-hidden group min-h-[160px] xl:min-h-0">
            <span className="text-[10px] uppercase font-bold tracking-widest opacity-50 z-10">Decor</span>
            <div className="font-serif text-xl font-bold italic z-10 group-hover:scale-105 transition-transform origin-bottom-left">Photo Frames</div>
          </Link>

          <Link to="/category/face%20caps" className="bg-emerald-800 text-white rounded-2xl p-5 flex flex-col justify-end border border-emerald-800 relative overflow-hidden group min-h-[160px] xl:min-h-0">
            <span className="text-[10px] uppercase font-bold tracking-widest opacity-60 z-10">Apparel</span>
            <div className="font-serif text-xl font-bold italic z-10 group-hover:scale-105 transition-transform origin-bottom-left">Face Caps</div>
          </Link>

          <Link to="/category/fancy%20mirrors" className="bg-stone-100 text-stone-900 rounded-2xl p-6 flex flex-col justify-end border border-stone-200 relative overflow-hidden col-span-2 group min-h-[160px] xl:min-h-0">
            <div className="flex justify-between items-end">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest opacity-50 block mb-1">Premium</span>
                <div className="font-serif text-2xl font-bold italic group-hover:scale-105 transition-transform origin-bottom-left">Fancy Mirrors</div>
              </div>
              <button className="bg-white border border-stone-200 rounded-full px-4 py-1.5 text-xs font-bold uppercase hover:bg-stone-50">Explore</button>
            </div>
          </Link>
        </section>
      </div>

      {/* Trust Bar (Value Props) */}
      <section className="bg-white rounded-[2rem] border border-stone-200 py-8 px-8 mt-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-wrap justify-center gap-12">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-emerald-800">
                <Star size={18} />
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-stone-500">Quality<br/>Craftsmanship</div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-emerald-800">
                <Truck size={18} />
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-stone-500">Fast<br/>Delivery</div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-emerald-800">
                <Palette size={18} />
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-stone-500">Customization<br/>Expert</div>
            </div>
          </div>
          
          <div className="flex items-center gap-4 md:border-l border-stone-200 md:pl-12 w-full md:w-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 whitespace-nowrap">Get 10% Off</span>
            <form className="relative w-full sm:w-64" onSubmit={e => e.preventDefault()}>
              <input type="email" placeholder="Email address" className="bg-stone-100 rounded-full px-5 py-3 text-sm w-full border-none focus:ring-1 focus:ring-emerald-600 outline-none" required />
              <button type="submit" className="absolute right-1 top-1 bottom-1 bg-emerald-800 hover:bg-emerald-900 text-white text-[10px] px-4 rounded-full font-bold transition-colors">JOIN</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
