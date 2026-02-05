import React from 'react';
import { CreditCard, TrendingUp, Car, CheckCircle2, ArrowRight } from 'lucide-react';

export default function AppCard({ product, index }) {
  const Icon = product.icon === 'card' ? CreditCard : product.icon === 'chart' ? TrendingUp : Car;

  // Extract gradient colors for shadow construction
  const shadowColor = product.gradient.includes('purple') ? 'purple' : 
                      product.gradient.includes('emerald') ? 'emerald' : 'orange';

  return (
    <div
      className={`group relative opacity-0 animate-fade-in-up flex flex-col`}
      style={{ animationDelay: `${index * 200}ms`, animationFillMode: 'forwards' }}
    >
      <div className={`absolute -inset-0.5 bg-gradient-to-r ${product.gradient} rounded-2xl blur opacity-30 group-hover:opacity-100 transition duration-500`}></div>
      <div className="relative glass-card p-8 rounded-2xl h-full hover:bg-black/60 transition-all duration-300 transform hover:-translate-y-2 flex flex-col">
        <div className="flex justify-between items-start mb-6">
          <div className={`p-3 rounded-lg bg-gradient-to-br ${product.gradient} bg-opacity-10 shadow-lg`}>
            <Icon className="w-8 h-8 text-white" />
          </div>
          
          <div className="flex gap-2">
            {product.badges ? (
              product.badges.map((badge, i) => (
                <span key={i} className={`px-3 py-1 rounded-full text-[10px] font-bold border tracking-wider ${
                  badge.includes('LIVE') ? 'border-green-500 text-green-400 bg-green-500/10 shadow-[0_0_10px_rgba(16,185,129,0.3)]' :
                  badge.includes('SOON') ? 'border-purple-500 text-purple-400 bg-purple-500/10' :
                  'border-gray-500 text-gray-400'
                }`}>
                  {badge}
                </span>
              ))
            ) : (
              <span className={`px-3 py-1 rounded-full text-[10px] font-bold border tracking-wider ${
                product.status === 'LIVE' ? 'border-green-500 text-green-400 bg-green-500/10' :
                product.status === 'BETA' ? 'border-yellow-500 text-yellow-400 bg-yellow-500/10' :
                'border-pink-500 text-pink-400 bg-pink-500/10'
              }`}>
                {product.status}
              </span>
            )}
          </div>
        </div>
        
        <h3 className="text-3xl font-display font-bold mb-2 tracking-tight">{product.name}</h3>
        <p className="text-gray-400 mb-8 font-light leading-relaxed">{product.description}</p>
        
        <ul className="space-y-4 mb-8 flex-grow">
          {product.features.map((feature, i) => (
            <li key={i} className="flex items-start text-sm text-gray-300">
              <CheckCircle2 className="w-5 h-5 mr-3 text-bionic-cyan flex-shrink-0" />
              {feature}
            </li>
          ))}
        </ul>
        
        <button className="w-full py-4 px-6 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/30 transition-all flex items-center justify-center group-hover:scale-[1.02] group-hover:shadow-lg">
          <span className="font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 text-sm tracking-widest uppercase">
            {product.cta}
          </span>
          <ArrowRight className="w-4 h-4 ml-2 text-white group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
}