import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <div className="max-w-[1400px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 md:py-16">
      <div className="text-center max-w-3xl mx-auto mb-16 px-4">
        <h1 className="text-4xl md:text-5xl font-serif font-bold italic text-emerald-800 mb-6 border-b border-stone-200 pb-8">Get in Touch</h1>
        <p className="text-stone-600 leading-relaxed italic">
          Have a question about an order, a custom project idea, or just want to say hi? We'd love to hear from you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Contact Info */}
        <div className="space-y-8 flex flex-col">
          <div className="aspect-video bg-stone-100 rounded-[2rem] overflow-hidden border border-stone-200 shadow-sm flex-1">
            {/* Simulated Map */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1680000000000!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col items-center text-center p-8 bg-white rounded-[2rem] border border-stone-200 hover:border-emerald-800 transition-colors">
              <div className="w-12 h-12 bg-stone-100 text-emerald-800 rounded-full flex items-center justify-center shrink-0 mb-4 border border-stone-200">
                <MapPin size={20} />
              </div>
              <div>
                <h3 className="font-bold text-[10px] uppercase tracking-widest text-emerald-800 mb-2">Visit Us</h3>
                <p className="text-stone-500 text-xs leading-relaxed italic">123 Creative Studio Blvd<br />Artisan District<br />New York, NY 10001</p>
              </div>
            </div>
            
            <div className="flex flex-col items-center text-center p-8 bg-white rounded-[2rem] border border-stone-200 hover:border-emerald-800 transition-colors">
              <div className="w-12 h-12 bg-stone-100 text-emerald-800 rounded-full flex items-center justify-center shrink-0 mb-4 border border-stone-200">
                <Clock size={20} />
              </div>
              <div>
                <h3 className="font-bold text-[10px] uppercase tracking-widest text-emerald-800 mb-2">Business Hours</h3>
                <p className="text-stone-500 text-xs leading-relaxed italic">Mon - Fri: 9am - 6pm<br />Saturday: 10am - 4pm<br />Sunday: Closed</p>
              </div>
            </div>

            <div className="flex flex-col items-center text-center p-8 bg-white rounded-[2rem] border border-stone-200 hover:border-emerald-800 transition-colors">
              <div className="w-12 h-12 bg-stone-100 text-emerald-800 rounded-full flex items-center justify-center shrink-0 mb-4 border border-stone-200">
                <Phone size={20} />
              </div>
              <div>
                <h3 className="font-bold text-[10px] uppercase tracking-widest text-emerald-800 mb-2">Call Us</h3>
                <p className="text-stone-500 text-xs leading-relaxed italic">+1 (555) 123-4567<br />Support: Ext 1</p>
              </div>
            </div>

            <div className="flex flex-col items-center text-center p-8 bg-white rounded-[2rem] border border-stone-200 hover:border-emerald-800 transition-colors">
              <div className="w-12 h-12 bg-stone-100 text-emerald-800 rounded-full flex items-center justify-center shrink-0 mb-4 border border-stone-200">
                <Mail size={20} />
              </div>
              <div>
                <h3 className="font-bold text-[10px] uppercase tracking-widest text-emerald-800 mb-2">Email Us</h3>
                <p className="text-stone-500 text-xs leading-relaxed italic">hello@smartframes.com<br />orders@smartframes.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white p-8 lg:p-12 rounded-[2rem] border border-stone-200 shadow-sm h-full flex flex-col">
          <h2 className="text-2xl font-serif font-bold italic text-emerald-800 mb-8 pb-4 border-b border-stone-100">Send a Message</h2>
          {isSubmitted ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }} 
              animate={{ opacity: 1, scale: 1 }}
              className="bg-stone-50 border border-emerald-800 text-emerald-800 p-8 rounded-[1.5rem] text-center flex-1 flex flex-col justify-center items-center"
            >
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center border border-emerald-800 mb-6">
                <Send size={24} className="text-emerald-800" />
              </div>
              <h3 className="text-xl font-serif font-bold italic mb-2">Message Sent!</h3>
              <p className="text-sm italic">Thanks for reaching out. We'll get back to you within 24 hours.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 flex-1 flex flex-col">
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
                <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-900 mb-2">Subject</label>
                <input type="text" required className="w-full px-6 py-4 rounded-full border border-stone-200 bg-stone-50 focus:ring-1 focus:ring-emerald-800 focus:border-emerald-800 outline-none transition-colors text-sm" />
              </div>

              <div className="flex-1 min-h-[150px]">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-900 mb-2">Message</label>
                <textarea 
                  required 
                  className="w-full h-full min-h-[150px] px-6 py-5 rounded-[1.5rem] border border-stone-200 bg-stone-50 focus:ring-1 focus:ring-emerald-800 focus:border-emerald-800 resize-none outline-none transition-colors text-sm"
                ></textarea>
              </div>

              <button type="submit" className="w-full mt-6 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs uppercase tracking-widest py-5 rounded-full transition-all shadow hover:shadow-lg flex justify-center items-center gap-2">
                Send Message <Send size={14} />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
