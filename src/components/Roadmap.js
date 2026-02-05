import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { ROADMAP } from '../lib/mock-data';

export default function Roadmap() {
  return (
    <section id="roadmap" className="py-32 px-4 bg-gradient-to-b from-transparent to-black/40 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-bionic-purple/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Master Plan</h2>
          <p className="text-gray-400">The path to digital domination.</p>
        </div>

        <div className="relative">
          <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-bionic-cyan via-bionic-purple to-transparent md:-translate-x-1/2"></div>

          <div className="space-y-16">
            {ROADMAP.map((item, i) => (
              <div key={i} className={`relative flex flex-col md:flex-row gap-8 md:gap-0 items-center ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className="absolute left-[20px] md:left-1/2 md:-translate-x-1/2 w-10 h-10 rounded-full bg-bionic-dark border-2 border-bionic-purple flex items-center justify-center shadow-[0_0_15px_rgba(124,58,237,0.5)] z-20">
                  <span className="text-lg">{item.icon}</span>
                </div>

                <div className="w-full md:w-1/2 pl-16 md:pl-0 md:px-12">
                  <div className={`glass-card p-8 rounded-2xl border border-white/5 hover:border-bionic-cyan/30 transition-all duration-300 group ${item.done ? 'bg-bionic-purple/5' : ''}`}>
                    <div className="flex items-center justify-between mb-4">
                      <span className={`text-2xl font-bold font-display ${item.done ? 'text-bionic-cyan' : 'text-white'}`}>{item.title}</span>
                      <span className={`text-xs font-mono px-2 py-1 rounded ${item.done ? 'bg-bionic-cyan/10 text-bionic-cyan' : 'bg-white/5 text-gray-400'}`}>
                        {item.quarter}
                      </span>
                    </div>
                    <p className="text-gray-400 leading-relaxed mb-4">{item.description}</p>
                    {item.done && (
                      <div className="flex items-center gap-2 text-xs text-bionic-green font-bold uppercase tracking-wider">
                        <CheckCircle2 size={14} /> Completed
                      </div>
                    )}
                  </div>
                </div>
                <div className="hidden md:block w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}