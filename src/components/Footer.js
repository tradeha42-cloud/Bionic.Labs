import React from 'react';
import { Zap, Twitter, Instagram, Github, ArrowRight, ShieldCheck } from 'lucide-react';
import { IS_MOCK_MODE } from '../lib/env';

export default function Footer() {
  return (
    <footer className="bg-black/60 border-t border-white/5 pt-20 pb-10 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Zap className="w-6 h-6 text-bionic-purple" />
              <span className="font-display font-bold text-xl tracking-tight">Bionic.labs</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Constructing the digital infrastructure for the post-web era. 
              Owned by the community. Built for the future.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2.5 bg-white/5 rounded-full hover:bg-bionic-purple hover:text-white text-gray-400 transition-all hover:-translate-y-1"><Twitter size={18} /></a>
              <a href="#" className="p-2.5 bg-white/5 rounded-full hover:bg-pink-600 hover:text-white text-gray-400 transition-all hover:-translate-y-1"><Instagram size={18} /></a>
              <a href="#" className="p-2.5 bg-white/5 rounded-full hover:bg-white hover:text-black text-gray-400 transition-all hover:-translate-y-1"><Github size={18} /></a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-white tracking-wide">Products</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li className="hover:text-bionic-cyan cursor-pointer transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-bionic-purple"></span>VibeCard</li>
              <li className="hover:text-bionic-cyan cursor-pointer transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-bionic-cyan"></span>BionicAI</li>
              <li className="hover:text-bionic-cyan cursor-pointer transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-bionic-green"></span>Ride or Die</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-white tracking-wide">Legal</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li className="hover:text-bionic-cyan cursor-pointer transition-colors">Privacy Protocol</li>
              <li className="hover:text-bionic-cyan cursor-pointer transition-colors">Terms of Service</li>
              <li className="hover:text-bionic-cyan cursor-pointer transition-colors">Cookie Policy</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-white tracking-wide">Stay Connected</h4>
            <p className="text-xs text-gray-500 mb-4">Join the newsletter. We only ship value, no spam.</p>
            <div className="relative group">
               <input type="email" placeholder="email@address.com" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-bionic-purple text-white transition-all group-hover:bg-white/10" />
               <button className="absolute right-2 top-2 p-1.5 bg-bionic-purple rounded-lg text-white hover:bg-bionic-purple/80 transition-colors shadow-lg shadow-bionic-purple/20">
                 <ArrowRight size={16} />
               </button>
            </div>
          </div>
        </div>
        <div className="text-center text-gray-700 text-xs pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <span>© 2024 Bionic.labs. Crafted with <span className="text-red-500">❤</span> and code.</span>
          {IS_MOCK_MODE() && (
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-yellow-500/5 text-yellow-600/80 border border-yellow-500/10 font-mono text-[10px]">
              <ShieldCheck size={12} /> ENV: PREVIEW_MOCK
            </span>
          )}
        </div>
      </div>
    </footer>
  );
}