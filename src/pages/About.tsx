import React from 'react';
import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="max-w-[1400px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 md:py-16 space-y-8">
      {/* Hero */}
      <section className="relative py-24 md:py-32 bg-stone-100 rounded-[2rem] flex items-center justify-center overflow-hidden border border-stone-200">
        <div className="absolute inset-0 z-0 opacity-20 hover:opacity-30 transition-opacity duration-700">
            <img src="https://images.unsplash.com/photo-1513364776144-60967db0f614?auto=format&fit=crop&w=2000&q=80" alt="Texture" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-3xl mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-serif font-bold italic text-emerald-800 mb-6 drop-shadow-sm">Our Story</h1>
          <p className="text-lg md:text-xl text-stone-700 leading-relaxed font-medium">
            Founded on the belief that everyday objects should carry personal meaning, Smart Frames Collections is dedicated to bringing your unique vision to the physical world.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="rounded-[2rem] overflow-hidden border border-stone-200 aspect-[4/3] lg:aspect-auto">
          <img 
            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1000&q=80" 
            alt="Craftsmen working" 
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
          />
        </div>
        <div className="space-y-6 text-stone-600 leading-relaxed bg-white rounded-[2rem] p-8 md:p-12 border border-stone-200 flex flex-col justify-center">
          <h2 className="text-3xl font-serif font-bold italic text-emerald-800 pb-4 border-b border-stone-100">Crafting Memories Since 2018</h2>
          <p className="text-sm">
            What started as a small framing shop has evolved into a comprehensive design and production studio. We realized that our customers weren't just looking for frames; they were looking for ways to capture, celebrate, and share their most important moments.
          </p>
          <p className="text-sm">
            Today, Smart Frames Collections encompasses apparel, stationery, bespoke décor, and business services. Whether we are printing custom t-shirts for a family reunion or hand-crafting solid oak frames for your wedding photos, our commitment to quality remains identical.
          </p>
          <div className="pt-6 border-t border-stone-100">
            <h3 className="font-bold text-[10px] uppercase tracking-widest text-emerald-800 mb-4">Our Core Values</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-800 mt-1.5 shrink-0"></span>
                <span className="text-sm"><strong className="text-stone-900 font-bold">Meticulous Quality:</strong> We don't ship anything we wouldn't proudly display in our own homes.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-800 mt-1.5 shrink-0"></span>
                <span className="text-sm"><strong className="text-stone-900 font-bold">Customer Partnership:</strong> Custom work requires communication. We work with you, not just for you.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-800 mt-1.5 shrink-0"></span>
                <span className="text-sm"><strong className="text-stone-900 font-bold">Sustainable Materials:</strong> Ethically sourced woods, eco-friendly inks, and sustainable packaging.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Team (Abstract) */}
      <section className="py-16 md:py-24 bg-emerald-900 text-white text-center rounded-[2rem] border border-emerald-950 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-serif font-bold italic mb-6">Meet the Makers</h2>
          <p className="text-emerald-100 text-lg mb-16 max-w-2xl mx-auto italic">We are a small, dedicated team of designers, woodworkers, and print specialists passionate about making beautiful things.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            <div className="bg-emerald-800 rounded-[2rem] p-6 border border-emerald-700 hover:border-emerald-500 transition-colors">
              <div className="w-24 h-24 bg-stone-700 rounded-full mx-auto mb-6 border-4 border-emerald-900 overflow-hidden">
                 <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80" alt="Sarah" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
              </div>
              <h3 className="font-bold text-lg font-serif italic mb-1">Sarah Jenkins</h3>
              <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-300">Founder & Lead Designer</p>
            </div>
            <div className="bg-emerald-800 rounded-[2rem] p-6 border border-emerald-700 hover:border-emerald-500 transition-colors">
              <div className="w-24 h-24 bg-stone-700 rounded-full mx-auto mb-6 border-4 border-emerald-900 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80" alt="Michael" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
              </div>
              <h3 className="font-bold text-lg font-serif italic mb-1">Michael Chen</h3>
              <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-300">Master Framer</p>
            </div>
            <div className="bg-emerald-800 rounded-[2rem] p-6 border border-emerald-700 hover:border-emerald-500 transition-colors sm:col-span-2 md:col-span-1 sm:w-1/2 md:w-full mx-auto">
              <div className="w-24 h-24 bg-stone-700 rounded-full mx-auto mb-6 border-4 border-emerald-900 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80" alt="Elena" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
              </div>
              <h3 className="font-bold text-lg font-serif italic mb-1">Elena Rodriguez</h3>
              <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-300">Print Specialist</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
