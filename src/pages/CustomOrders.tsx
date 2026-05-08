import React from 'react';
import { Palette, Clock, Upload, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function CustomOrders() {
  return (
    <div className="max-w-[1400px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 md:py-16">
      <div className="text-center max-w-3xl mx-auto mb-16 px-4">
        <h1 className="text-4xl md:text-5xl font-serif font-bold italic text-emerald-800 mb-6">Create Something Unique</h1>
        <p className="text-stone-600 leading-relaxed max-w-xl mx-auto italic">
          Looking for something completely tailored to you? Our team of artisans will bring your vision to life. From custom wedding suites to bespoke signage for your business.
        </p>
      </div>

      {/* Process Steps */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-16 relative">
        <div className="bg-stone-100 rounded-[2rem] p-8 border border-stone-200 text-center flex flex-col justify-center items-center group hover:border-emerald-800 transition-colors">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-6 text-emerald-800 font-mono font-bold text-xl border border-stone-200 group-hover:bg-emerald-800 group-hover:text-white transition-colors">
            1
          </div>
          <h3 className="font-bold text-[10px] uppercase tracking-widest text-stone-900 mb-3">Submit Request</h3>
          <p className="text-xs text-stone-500 leading-relaxed">Fill out the form with your ideas, dimensions, and inspiration.</p>
        </div>
        
        <div className="bg-stone-100 rounded-[2rem] p-8 border border-stone-200 text-center flex flex-col justify-center items-center group hover:border-emerald-800 transition-colors">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-6 text-emerald-800 font-mono font-bold text-xl border border-stone-200 group-hover:bg-emerald-800 group-hover:text-white transition-colors">
            2
          </div>
          <h3 className="font-bold text-[10px] uppercase tracking-widest text-stone-900 mb-3">Quote & Design</h3>
          <p className="text-xs text-stone-500 leading-relaxed">We'll review your scope and provide a custom quote within 48 hours.</p>
        </div>
        
        <div className="bg-stone-100 rounded-[2rem] p-8 border border-stone-200 text-center flex flex-col justify-center items-center group hover:border-emerald-800 transition-colors">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-6 text-emerald-800 font-mono font-bold text-xl border border-stone-200 group-hover:bg-emerald-800 group-hover:text-white transition-colors">
            3
          </div>
          <h3 className="font-bold text-[10px] uppercase tracking-widest text-stone-900 mb-3">Refine</h3>
          <p className="text-xs text-stone-500 leading-relaxed">Work with our team to make adjustments until the design is exactly what you want.</p>
        </div>

        <div className="bg-stone-100 rounded-[2rem] p-8 border border-stone-200 text-center flex flex-col justify-center items-center group hover:border-emerald-800 transition-colors">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-6 text-emerald-800 font-mono font-bold text-xl border border-stone-200 group-hover:bg-emerald-800 group-hover:text-white transition-colors">
            4
          </div>
          <h3 className="font-bold text-[10px] uppercase tracking-widest text-stone-900 mb-3">Production</h3>
          <p className="text-xs text-stone-500 leading-relaxed">Once approved, we begin crafting your custom piece.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Form */}
        <div className="bg-white p-8 lg:p-12 rounded-[2rem] border border-stone-200 shadow-sm">
          <h2 className="text-2xl font-serif font-bold italic text-emerald-800 mb-8 pb-4 border-b border-stone-100">Request a Quote</h2>
          <form className="space-y-6" onSubmit={e => { e.preventDefault(); alert('Request submitted successfully!'); }}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-900 mb-2">First Name</label>
                <input type="text" required className="w-full px-6 py-4 rounded-full border border-stone-200 bg-stone-50 focus:ring-1 focus:ring-emerald-800 focus:border-emerald-800 outline-none transition-colors text-sm" />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-900 mb-2">Last Name</label>
                <input type="text" required className="w-full px-6 py-4 rounded-full border border-stone-200 bg-stone-50 focus:ring-1 focus:ring-emerald-800 focus:border-emerald-800 outline-none transition-colors text-sm" />
              </div>
            </div>
            
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-900 mb-2">Email Address</label>
              <input type="email" required className="w-full px-6 py-4 rounded-full border border-stone-200 bg-stone-50 focus:ring-1 focus:ring-emerald-800 focus:border-emerald-800 outline-none transition-colors text-sm" />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-900 mb-2">Project Type</label>
              <select className="w-full px-6 py-4 rounded-full border border-stone-200 bg-stone-50 focus:ring-1 focus:ring-emerald-800 focus:border-emerald-800 outline-none transition-colors text-sm appearance-none">
                <option>Custom Apparel</option>
                <option>Bespoke Signage</option>
                <option>Custom Framing</option>
                <option>Wedding/Event Stationery</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-900 mb-2">Project Details</label>
              <textarea 
                rows={5} 
                className="w-full px-6 py-5 rounded-[1.5rem] border border-stone-200 bg-stone-50 focus:ring-1 focus:ring-emerald-800 focus:border-emerald-800 resize-none outline-none transition-colors text-sm"
                placeholder="Please describe your vision, including sizes, colors, materials, and quantities..."
                required
              ></textarea>
            </div>

            <div className="border border-dashed border-stone-300 p-8 rounded-[1.5rem] text-center bg-stone-50 hover:bg-stone-100 transition-colors cursor-pointer flex flex-col items-center justify-center group">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center border border-stone-200 mb-4 group-hover:scale-110 transition-transform">
                <Upload className="text-emerald-800" size={20} />
              </div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-stone-900 mb-1">Upload inspiration files or logos</p>
              <p className="text-xs text-stone-500 italic">PNG, JPG, PDF up to 10MB</p>
            </div>

            <button type="submit" className="w-full bg-emerald-800 hover:bg-emerald-900 text-white py-5 rounded-full font-bold text-xs uppercase tracking-widest transition-all shadow hover:shadow-lg mt-4">
              Submit Request
            </button>
          </form>
        </div>

        {/* Gallery/Info */}
        <div className="space-y-8">
          <div className="bg-stone-100 rounded-[2rem] p-8 border border-stone-200">
            <h2 className="text-xl font-serif font-bold italic text-emerald-800 mb-6 pb-4 border-b border-stone-200">Recent Custom Work</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-[1.5rem] overflow-hidden aspect-square border border-stone-200 bg-white">
                <img src="https://images.unsplash.com/photo-1558236714-d0a644e5d61d?auto=format&fit=crop&w=400&q=80" alt="Custom Sign" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="rounded-[1.5rem] overflow-hidden aspect-square border border-stone-200 bg-white">
                <img src="https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=400&q=80" alt="Custom Cards" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="rounded-[1.5rem] overflow-hidden aspect-square border border-stone-200 bg-white">
                <img src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=400&q=80" alt="Custom Shirt" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="rounded-[1.5rem] overflow-hidden aspect-square border border-stone-200 bg-white">
                <img src="https://images.unsplash.com/photo-1544967082-d9d25d867d66?auto=format&fit=crop&w=400&q=80" alt="Custom Frame" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
            </div>
          </div>

          <div className="bg-emerald-800 p-8 rounded-[2rem] border border-emerald-900 text-white">
            <h3 className="text-xl font-serif font-bold italic mb-6 pb-4 border-b border-emerald-700">Turnaround Times</h3>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-emerald-700 flex items-center justify-center shrink-0">
                  <Clock size={16} />
                </div>
                <div>
                  <h4 className="font-bold text-[10px] uppercase tracking-widest mb-1">Apparel & Stamps</h4>
                  <p className="text-emerald-100 text-sm italic">5-7 business days</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-emerald-700 flex items-center justify-center shrink-0">
                  <Clock size={16} />
                </div>
                <div>
                  <h4 className="font-bold text-[10px] uppercase tracking-widest mb-1">Stationery & Cards</h4>
                  <p className="text-emerald-100 text-sm italic">2-3 weeks (includes printing)</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-emerald-700 flex items-center justify-center shrink-0">
                  <Clock size={16} />
                </div>
                <div>
                  <h4 className="font-bold text-[10px] uppercase tracking-widest mb-1">Wood & Acrylic Pieces</h4>
                  <p className="text-emerald-100 text-sm italic">3-4 weeks</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
