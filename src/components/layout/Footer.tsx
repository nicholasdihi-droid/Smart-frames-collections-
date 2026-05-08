import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="max-w-[1400px] mx-auto w-full px-4 pb-4 mt-auto">
      <div className="bg-stone-100 rounded-[2rem] border border-stone-200 p-8 lg:p-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          <div>
            <h3 className="font-serif text-2xl font-bold italic text-emerald-800 mb-6">SmartFrames.</h3>
            <p className="text-stone-600 mb-6 leading-relaxed italic">
              Transforming memories into timeless treasures. Your premier destination for personalized gifts, bespoke frames, and custom designs.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white border border-stone-200 flex items-center justify-center text-stone-600 hover:bg-emerald-800 hover:text-white transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white border border-stone-200 flex items-center justify-center text-stone-600 hover:bg-emerald-800 hover:text-white transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white border border-stone-200 flex items-center justify-center text-stone-600 hover:bg-emerald-800 hover:text-white transition-colors">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-stone-900 font-bold mb-6 tracking-wider uppercase text-xs">Quick Links</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link to="/about" className="text-stone-600 hover:text-emerald-800 transition-colors">About Us</Link></li>
              <li><Link to="/category/photo frames" className="text-stone-600 hover:text-emerald-800 transition-colors">Shop Frames</Link></li>
              <li><Link to="/custom-orders" className="text-stone-600 hover:text-emerald-800 transition-colors">Custom Orders</Link></li>
              <li><Link to="/contact" className="text-stone-600 hover:text-emerald-800 transition-colors">Contact Us</Link></li>
              <li><a href="#" className="text-stone-600 hover:text-emerald-800 transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-stone-900 font-bold mb-6 tracking-wider uppercase text-xs">Customer Service</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link to="/shipping-returns" className="text-stone-600 hover:text-emerald-800 transition-colors">Shipping & Delivery</Link></li>
              <li><Link to="/shipping-returns" className="text-stone-600 hover:text-emerald-800 transition-colors">Returns & Exchanges</Link></li>
              <li><a href="#" className="text-stone-600 hover:text-emerald-800 transition-colors">Track Order</a></li>
              <li><a href="#" className="text-stone-600 hover:text-emerald-800 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-stone-600 hover:text-emerald-800 transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-stone-900 font-bold mb-6 tracking-wider uppercase text-xs">Contact Info</h4>
            <ul className="space-y-4 text-sm font-medium text-stone-600">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-emerald-800 shrink-0 mt-0.5" />
                <span>123 Creative Studio Blvd,<br />Artisan District, NY 10001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-emerald-800 shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-emerald-800 shrink-0" />
                <span>hello@smartframes.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-stone-200 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs font-bold uppercase tracking-widest text-stone-500">
            &copy; {new Date().getFullYear()} SmartFrames. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-stone-500">
            <div className="w-10 h-7 bg-white border border-stone-200 flex items-center justify-center text-[10px] font-bold">VISA</div>
            <div className="w-10 h-7 bg-white border border-stone-200 flex items-center justify-center text-[10px] font-bold">MC</div>
            <div className="w-10 h-7 bg-white border border-stone-200 flex items-center justify-center text-[10px] font-bold">AMEX</div>
            <div className="w-10 h-7 bg-white border border-stone-200 flex items-center justify-center text-[10px] font-bold">PAYPAL</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
