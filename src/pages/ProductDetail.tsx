import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import { Star, ShieldCheck, Truck, RefreshCw, Plus, Minus, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion } from 'motion/react';

export default function ProductDetail() {
  const { productId } = useParams<{ productId: string }>();
  const product = PRODUCTS.find(p => p.id === productId);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});

  useEffect(() => {
    window.scrollTo(0, 0);
    // Set default options when product changes
    if (product?.options) {
      const defaults: Record<string, string> = {};
      product.options.forEach(opt => {
        defaults[opt.name] = opt.values[0];
      });
      setSelectedOptions(defaults);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="py-32 text-center">
        <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
        <button onClick={() => navigate('/')} className="text-emerald-600 hover:underline">
          Return to Home
        </button>
      </div>
    );
  }

  const handleOptionChange = (optionName: string, value: string) => {
    setSelectedOptions(prev => ({ ...prev, [optionName]: value }));
  };

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedOptions);
  };

  // Find related products (same category, different id)
  const relatedProducts = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="max-w-[1400px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumbs */}
      <div className="text-[10px] uppercase tracking-widest font-bold text-stone-500 mb-6 bg-stone-100 inline-block px-4 py-1.5 rounded-full">
        <Link to="/" className="hover:text-emerald-800 transition-colors">Home</Link>
        <span className="mx-2">/</span>
        <Link to={`/category/${product.category.toLowerCase()}`} className="hover:text-emerald-800 transition-colors">{product.category}</Link>
        <span className="mx-2">/</span>
        <span className="text-emerald-800">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
        {/* Product Images (Left side) */}
        <div className="lg:col-span-7 bg-stone-100 rounded-[2rem] p-4 border border-stone-200">
          <div className="aspect-square bg-white rounded-[1.5rem] overflow-hidden relative group mb-4">
            <img 
              src={product.images[activeImage]} 
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-4 overflow-x-auto pb-2 px-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`w-20 h-20 shrink-0 rounded-xl overflow-hidden border-2 transition-all ${
                    activeImage === idx ? 'border-emerald-800' : 'border-transparent'
                  }`}
                >
                  <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info (Right Side) */}
        <div className="lg:col-span-5 flex flex-col bg-white rounded-[2rem] p-8 border border-stone-200 shadow-sm">
          <div className="mb-6">
            <div className="flex justify-between items-start mb-4">
              <h1 className="text-3xl sm:text-4xl font-serif font-bold italic text-stone-900 leading-tight">
                {product.name}
              </h1>
            </div>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1 text-emerald-600">
                <Star className="fill-current w-4 h-4" />
                <Star className="fill-current w-4 h-4" />
                <Star className="fill-current w-4 h-4" />
                <Star className="fill-current w-4 h-4" />
                <Star className="fill-current w-4 h-4 opacity-30" />
              </div>
              <span className="text-stone-500 text-[10px] font-bold uppercase tracking-wider hover:text-emerald-800 cursor-pointer transition-colors">
                {product.reviewCount} Reviews
              </span>
              <span className="text-stone-300">|</span>
              <span className="text-stone-500 text-[10px] font-bold uppercase tracking-wider">SKU: {product.sku}</span>
            </div>

            <div className="flex items-end gap-3 mb-6">
              <span className="text-3xl font-mono font-bold text-emerald-800">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <span className="text-lg font-mono text-stone-400 line-through mb-1">${product.originalPrice.toFixed(2)}</span>
              )}
            </div>

            <p className="text-stone-600 leading-relaxed text-sm italic border-l-2 border-emerald-800 pl-4">
              {product.description}
            </p>
          </div>

          <div className="border-t border-b border-stone-100 py-6 mb-6 space-y-6">
            {/* Options (Size, Color, etc) */}
            {product.options?.map(option => (
              <div key={option.name}>
                <h3 className="font-bold text-[10px] uppercase tracking-widest text-stone-900 mb-3">{option.name}</h3>
                <div className="flex flex-wrap gap-2">
                  {option.values.map(val => (
                    <button
                      key={val}
                      onClick={() => handleOptionChange(option.name, val)}
                      className={`px-6 py-2 border rounded-full transition-all text-xs font-bold uppercase tracking-wider ${
                        selectedOptions[option.name] === val 
                          ? 'border-emerald-800 bg-emerald-800 text-white' 
                          : 'border-stone-200 text-stone-600 hover:border-emerald-800 hover:text-emerald-800 bg-stone-50 hover:bg-white'
                      }`}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            {/* Quantity */}
            <div>
              <h3 className="font-bold text-[10px] uppercase tracking-widest text-stone-900 mb-3">Quantity</h3>
              <div className="flex items-center w-32 border border-stone-200 rounded-full bg-stone-100">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 text-stone-500 hover:text-emerald-800 transition-colors"
                >
                  <Minus size={14} />
                </button>
                <div className="flex-1 text-center font-bold text-sm">{quantity}</div>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-3 text-stone-500 hover:text-emerald-800 transition-colors"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3 mb-8 mt-auto">
            <button 
              onClick={handleAddToCart}
              className="w-full bg-stone-100 border border-stone-200 text-emerald-800 hover:border-emerald-800 hover:bg-white py-4 px-8 rounded-full font-bold text-xs uppercase tracking-widest transition-colors flex justify-center items-center gap-2"
            >
              Add to Cart
            </button>
            <button 
              onClick={() => {
                handleAddToCart();
                navigate('/checkout');
              }}
              className="w-full bg-emerald-800 hover:bg-emerald-900 text-white py-4 px-8 rounded-full font-bold text-xs uppercase tracking-widest transition-all shadow hover:shadow-lg"
            >
              Buy it Now
            </button>
          </div>

          {/* Value Props */}
          <div className="grid grid-cols-1 gap-4 bg-stone-100 p-6 rounded-3xl border border-stone-200">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-emerald-800 shrink-0 border border-stone-200">
                <Truck size={16} />
              </div>
              <div>
                <h4 className="font-bold text-[10px] uppercase tracking-wider text-stone-900">Free Shipping</h4>
                <p className="text-stone-500 text-[10px]">On orders over $50</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-emerald-800 shrink-0 border border-stone-200">
                <RefreshCw size={16} />
              </div>
              <div>
                <h4 className="font-bold text-[10px] uppercase tracking-wider text-stone-900">Easy Returns</h4>
                <p className="text-stone-500 text-[10px]">30 day return policy</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-emerald-800 shrink-0 border border-stone-200">
                <ShieldCheck size={16} />
              </div>
              <div>
                <h4 className="font-bold text-[10px] uppercase tracking-wider text-stone-900">Secure Checkout</h4>
                <p className="text-stone-500 text-[10px]">SSL Encrypted payments</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs description */}
      <div className="mt-8 bg-stone-100 rounded-[2rem] p-8 border border-stone-200">
        <div className="border-b border-stone-300">
          <nav className="-mb-px flex gap-8">
            <button className="border-b-2 border-emerald-800 py-4 px-2 text-[10px] font-bold uppercase tracking-widest text-emerald-800">
              Details & Features
            </button>
            <button className="border-b-2 border-transparent py-4 px-2 text-[10px] font-bold uppercase tracking-widest text-stone-500 hover:text-stone-900 hover:border-stone-400 transition-colors">
              Shipping & Returns
            </button>
          </nav>
        </div>
        <div className="py-8 prose prose-stone max-w-none text-sm text-stone-600">
          <ul className="space-y-3">
            {product.features.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-800 mt-1.5 shrink-0"></span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 space-y-4 pt-8 border-t border-stone-200">
            {product.materials && (
              <p className="flex items-center gap-2"><strong className="text-stone-900 text-[10px] uppercase tracking-widest">Materials:</strong> {product.materials}</p>
            )}
            {product.dimensions && (
              <p className="flex items-center gap-2"><strong className="text-stone-900 text-[10px] uppercase tracking-widest">Dimensions:</strong> {product.dimensions}</p>
            )}
            {product.careInstructions && (
              <p className="flex items-center gap-2"><strong className="text-stone-900 text-[10px] uppercase tracking-widest">Care:</strong> {product.careInstructions}</p>
            )}
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-8">
          <div className="flex items-center justify-between mb-6 px-4">
            <h2 className="text-2xl font-serif font-bold italic text-stone-900">You May Also Like</h2>
            <Link to={`/category/${product.category.toLowerCase()}`} className="text-[10px] font-bold uppercase tracking-widest text-emerald-800 hover:text-stone-900 flex items-center gap-1 transition-colors">
              View Collection <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedProducts.map(relProduct => (
               <div key={relProduct.id} className="bg-white rounded-[2rem] p-4 border border-stone-200 shadow-sm flex flex-col hover:border-emerald-800 transition-colors group">
               <Link to={`/product/${relProduct.id}`} className="bg-stone-100 h-48 rounded-[1.5rem] mb-4 flex items-center justify-center overflow-hidden relative">
                 <img 
                   src={relProduct.images[0]} 
                   alt={relProduct.name} 
                   className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                 />
               </Link>
               <div className="flex flex-col flex-1 px-2">
                 <Link to={`/product/${relProduct.id}`}>
                   <h3 className="font-bold text-xs uppercase tracking-wide text-stone-900 hover:text-emerald-800 transition-colors line-clamp-1 mb-2">
                     {relProduct.name}
                   </h3>
                 </Link>
                 <span className="font-mono font-bold text-emerald-600 text-sm mt-auto border-t border-stone-100 pt-3">${relProduct.price.toFixed(2)}</span>
               </div>
             </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
