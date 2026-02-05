import React from 'react';
import { TESTIMONIALS } from '../lib/mock-data';

export default function Testimonials() {
  return (
    <section className="py-32 px-4 overflow-hidden relative">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-display font-bold text-center mb-16 uppercase tracking-widest text-gray-500">Transmission Feed</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="glass-card p-8 rounded-2xl hover:bg-white/10 transition-all duration-300 group hover:-translate-y-1">
              <div className="flex items-center gap-4 mb-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-bionic-purple to-bionic-cyan rounded-full blur opacity-50 group-hover:opacity-100 transition-opacity"></div>
                  <img src={t.avatar} alt={t.name} className="relative w-12 h-12 rounded-full ring-2 ring-white/10 group-hover:ring-white/30 transition-all" />
                </div>
                <div>
                  <div className="font-bold text-white">{t.name}</div>
                  <div className="text-xs text-bionic-cyan font-mono">{t.handle}</div>
                </div>
              </div>
              <p className="text-gray-300 italic leading-relaxed">"{t.quote}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}