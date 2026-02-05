import React from 'react';
import AppCard from './AppCard';
import { PRODUCTS } from '../lib/mock-data';

export default function AppShowcase() {
  return (
    <section id="showcase" className="py-32 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center">
           <h2 className="text-5xl md:text-7xl font-display font-black mb-6 tracking-tighter text-white/90">THE ARSENAL</h2>
           <p className="text-xl text-gray-400 max-w-2xl mx-auto">Tools designed to upgrade your digital existence.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {PRODUCTS.map((product, index) => (
            <AppCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}