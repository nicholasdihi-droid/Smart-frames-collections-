import React from 'react';

export default function ShippingReturns() {
  return (
    <div className="max-w-[800px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 md:py-16">
      <div className="bg-white p-8 md:p-12 rounded-[2rem] border border-stone-200 shadow-sm text-stone-600 prose prose-stone max-w-none">
        <h1 className="text-3xl md:text-5xl font-serif font-bold italic text-emerald-800 mb-8 pb-6 border-b border-stone-100">Shipping & Returns</h1>
        
        <h2 className="font-serif font-bold italic text-stone-900 text-2xl mt-8 mb-4">Shipping Policy</h2>
        <p className="text-sm leading-relaxed">All exact shipping charges are calculated at checkout based on the weight of your order and your location.</p>
        
        <h3 className="font-bold text-[10px] uppercase tracking-widest text-emerald-800 mt-8 mb-3">Processing Time</h3>
        <p className="text-sm leading-relaxed">Most in-stock items ship within 1-2 business days. Custom orders have varied production times which are listed on the Custom Orders page and on your quote.</p>
        
        <h3 className="font-bold text-[10px] uppercase tracking-widest text-emerald-800 mt-8 mb-3">Domestic Shipping (US)</h3>
        <ul className="space-y-2 text-sm">
          <li className="flex items-start gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-800 mt-1.5 shrink-0"></span>
            <span><strong className="text-stone-900">Standard Shipping (Free over $50):</strong> 3-5 business days</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-800 mt-1.5 shrink-0"></span>
            <span><strong className="text-stone-900">Expedited Shipping:</strong> 2 business days</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-800 mt-1.5 shrink-0"></span>
            <span><strong className="text-stone-900">Overnight:</strong> 1 business day</span>
          </li>
        </ul>

        <h3 className="font-bold text-[10px] uppercase tracking-widest text-emerald-800 mt-8 mb-3">International Shipping</h3>
        <p className="text-sm leading-relaxed">We currently ship to Canada, UK, and Australia. Transit times range from 7-21 days depending on the destination. Customers are responsible for any customs and import taxes that may apply.</p>

        <div className="h-px bg-stone-200 my-10"></div>

        <h2 className="font-serif font-bold italic text-stone-900 text-2xl mt-8 mb-4">Return Policy</h2>
        <p className="text-sm leading-relaxed">We want you to be completely satisfied with your purchase. If you are not entirely happy, we're here to help.</p>

        <h3 className="font-bold text-[10px] uppercase tracking-widest text-emerald-800 mt-8 mb-3">Standard Returns</h3>
        <p className="text-sm leading-relaxed">You have 30 calendar days to return an item from the date you received it. To be eligible for a return, your item must be unused and in the same condition that you received it. Your item must be in the original packaging.</p>

        <h3 className="font-bold text-[10px] uppercase tracking-widest text-emerald-800 mt-8 mb-3">Custom & Personalized Items</h3>
        <p className="text-sm leading-relaxed">Because of the nature of these items, unless they arrive damaged or defective, we cannot accept returns for custom or personalized orders.</p>

        <h3 className="font-bold text-[10px] uppercase tracking-widest text-emerald-800 mt-8 mb-3">Refunds</h3>
        <p className="text-sm leading-relaxed">Once we receive your item, we will inspect it and notify you that we have received your returned item. We will immediately notify you on the status of your refund after inspecting the item. If your return is approved, we will initiate a refund to your credit card (or original method of payment). You will receive the credit within a certain amount of days, depending on your card issuer's policies.</p>

        <h3 className="font-bold text-[10px] uppercase tracking-widest text-emerald-800 mt-8 mb-3">Shipping Costs for Returns</h3>
        <p className="text-sm leading-relaxed">You will be responsible for paying for your own shipping costs for returning your item. Shipping costs are non-refundable. If you receive a refund, the cost of return shipping will be deducted from your refund.</p>
      </div>
    </div>
  );
}
