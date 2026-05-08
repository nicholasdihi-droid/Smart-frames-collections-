import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS, CATEGORIES } from '../data/products';
import { Star, ArrowRight, Filter } from 'lucide-react';

export default function ProductList() {
  const { categorySlug } = useParams<{ categorySlug?: string }>();
  const isAll = !categorySlug || categorySlug === 'all';
  
  const currentCategory = isAll 
    ? 'All Products' 
    : CATEGORIES.find(c => c.toLowerCase() === categorySlug?.toLowerCase()) || 'Products';

  const [sortBy, setSortBy] = useState('featured');
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    let prods = isAll 
      ? PRODUCTS 
      : PRODUCTS.filter(p => p.category.toLowerCase() === categorySlug?.toLowerCase());
    
    switch(sortBy) {
      case 'price-low':
        return [...prods].sort((a, b) => a.price - b.price);
      case 'price-high':
        return [...prods].sort((a, b) => b.price - a.price);
      case 'newest':
        // Mock newest
        return [...prods].reverse();
      default:
        return prods;
    }
  }, [isAll, categorySlug, sortBy]);

  return (
    <div className="max-w-[1400px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumbs */}
      <div className="text-[10px] uppercase tracking-widest font-bold text-stone-500 mb-6 bg-stone-100 inline-block px-4 py-1.5 rounded-full">
        <Link to="/" className="hover:text-emerald-800 transition-colors">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-emerald-800">{currentCategory}</span>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4 bg-stone-100 p-8 rounded-[2rem] border border-stone-200">
        <div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold italic text-emerald-800 mb-2">{currentCategory}</h1>
          <p className="text-stone-500 text-sm font-medium">{filteredProducts.length} Results Available</p>
        </div>
        
        <div className="flex items-center gap-4 w-full md:w-auto">
          <button 
            className="md:hidden flex items-center gap-2 px-6 py-3 border border-stone-200 rounded-full bg-white w-full justify-center text-xs font-bold uppercase tracking-wider text-stone-600 hover:bg-stone-50"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter size={14} />
            Filters
          </button>
          
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-6 py-3 border border-stone-200 rounded-full bg-white text-xs font-bold uppercase tracking-wider text-stone-600 focus:outline-none focus:border-emerald-800 focus:ring-1 focus:ring-emerald-800 w-full md:w-auto appearance-none cursor-pointer"
          >
            <option value="featured">Sort by: Featured</option>
            <option value="newest">Sort by: Newest</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <div className={`w-full lg:w-64 shrink-0 transition-all ${showFilters ? 'block' : 'hidden lg:block'}`}>
          <div className="bg-white p-6 rounded-3xl border border-stone-200 sticky top-24">
            <h3 className="font-bold text-xs uppercase tracking-widest mb-4 text-stone-900">Categories</h3>
            <ul className="space-y-3 font-medium text-sm">
              <li>
                <Link 
                  to="/category/all" 
                  className={`block transition-colors ${isAll ? 'text-emerald-800 italic font-bold' : 'text-stone-600 hover:text-emerald-800'}`}
                >
                  All Products
                </Link>
              </li>
              {CATEGORIES.map(cat => (
                <li key={cat}>
                  <Link 
                    to={`/category/${encodeURIComponent(cat.toLowerCase())}`} 
                    className={`block transition-colors ${cat === currentCategory ? 'text-emerald-800 italic font-bold' : 'text-stone-600 hover:text-emerald-800'}`}
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="w-full h-px bg-stone-200 my-6"></div>

            {/* Mock Price Filter */}
            <h3 className="font-bold text-xs uppercase tracking-widest mt-8 mb-4 text-stone-900">Price Range</h3>
            <div className="space-y-3 text-[13px] font-medium text-stone-600">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded text-emerald-600 focus:ring-emerald-500" />
                Under $25
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded text-emerald-600 focus:ring-emerald-500" />
                $25 - $50
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded text-emerald-600 focus:ring-emerald-500" />
                $50 - $100
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded text-emerald-600 focus:ring-emerald-500" />
                Over $100
              </label>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-stone-100 rounded-[2rem] border border-stone-200">
              <h2 className="text-sm font-bold uppercase tracking-widest text-stone-500">No products found in this category.</h2>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
              {filteredProducts.map(product => (
                <div key={product.id} className="bg-white rounded-[2rem] p-4 border border-stone-200 shadow-sm flex flex-col hover:border-emerald-800 transition-colors group">
                  <Link to={`/product/${product.id}`} className="bg-stone-100 h-56 rounded-[1.5rem] mb-4 flex items-center justify-center overflow-hidden relative">
                    <img 
                      src={product.images[0]} 
                      alt={product.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {product.originalPrice && (
                      <div className="absolute top-4 left-4 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded tracking-wider uppercase">
                        SALE
                      </div>
                    )}
                  </Link>
                  <div className="flex flex-col flex-1 px-2">
                    <div className="flex items-center gap-1 mb-2">
                      <Star className="w-3 h-3 text-emerald-600 fill-emerald-600" />
                      <span className="text-[10px] font-bold text-stone-900">{product.rating}</span>
                      <span className="text-[10px] text-stone-400 font-medium">({product.reviewCount})</span>
                    </div>
                    <Link to={`/product/${product.id}`}>
                      <h3 className="font-bold text-xs uppercase tracking-wide leading-relaxed text-stone-900 hover:text-emerald-800 transition-colors line-clamp-2 mb-4">
                        {product.name}
                      </h3>
                    </Link>
                    <div className="mt-auto pt-4 border-t border-stone-100 flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="font-mono font-bold text-emerald-600 text-sm">${product.price.toFixed(2)}</span>
                        {product.originalPrice && (
                          <span className="text-[10px] font-mono text-stone-400 line-through">${product.originalPrice.toFixed(2)}</span>
                        )}
                      </div>
                      <Link to={`/product/${product.id}`} className="w-8 h-8 rounded-full bg-stone-100 text-stone-600 flex items-center justify-center group-hover:bg-emerald-800 group-hover:text-white transition-colors">
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
