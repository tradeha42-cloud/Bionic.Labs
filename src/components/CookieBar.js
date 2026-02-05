'use client';
import React, { useState } from 'react';
import { Lock } from 'lucide-react';

export default function CookieBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-sm w-[calc(100%-3rem)] bg-bionic-dark/90 backdrop-blur-2xl border border-white/10 p-6 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.5)] animate-fade-in-up">
      <div className="flex items-start gap-4">
          <div className="p-3 bg-bionic-purple/20 rounded-xl">
            <Lock className="w-5 h-5 text-bionic-purple" />
          </div>
          <div>
            <h4 className="font-bold text-sm mb-2 text-white">Privacy Protocol</h4>
            <p className="text-xs text-gray-400 mb-4 leading-relaxed">
              We use cookies to enhance your neural link to our servers. No personal data is sold to corporate overlords.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setVisible(false)} className="text-xs bg-white text-black px-4 py-2 rounded-lg font-bold hover:bg-gray-200 transition-colors">Accept</button>
              <button onClick={() => setVisible(false)} className="text-xs text-gray-400 hover:text-white px-4 py-2 transition-colors">Ignore</button>
            </div>
          </div>
      </div>
    </div>
  );
}