'use client';
import React, { useEffect, useState } from 'react';

export default function Hero() {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // Generate particles only on the client to avoid hydration mismatch ("Base64 error")
    setParticles(
      Array.from({ length: 20 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 3,
        duration: 3 + Math.random() * 4
      }))
    );
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 pt-20">
      <div className="relative z-10 max-w-6xl mx-auto text-center">
        {/* Badge */}
        <div className="opacity-0 animate-fade-in-up animate-delay-100 mb-8 flex justify-center">
          <div className="py-1.5 px-4 rounded-full bg-white/5 border border-white/10 text-cyan-400 text-sm font-medium backdrop-blur-md flex items-center gap-2 shadow-[0_0_20px_rgba(6,182,212,0.15)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
            </span>
            SYSTEM V2.0 ONLINE
          </div>
        </div>

        {/* Main Heading */}
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none mb-8 opacity-0 animate-fade-in-up animate-delay-200">
          <span className="block bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">
            BIONIC
          </span>
          <span className="block bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400 bg-clip-text text-transparent animate-pulse">
            .LABS
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed opacity-0 animate-fade-in-up animate-delay-300">
          We build the digital artifacts that{' '}
          <span className="text-white font-bold">define your status</span> in the metaverse.
          <span className="block mt-2 text-gray-500">
            Identity. Finance. Entertainment. Reimagined.
          </span>
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center opacity-0 animate-fade-in-up animate-delay-500">
          <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-bold hover:opacity-90 transition-all flex items-center justify-center gap-2 text-lg group">
            Explore Ecosystem
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </button>
          <button className="px-8 py-4 bg-transparent border border-white/20 text-white rounded-full font-bold hover:bg-white/5 transition-all text-lg">
            View Roadmap
          </button>
        </div>
      </div>
      
      {/* Gradient overlay */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-gray-950 to-transparent z-20 pointer-events-none"></div>
      
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute w-1 h-1 bg-cyan-400/30 rounded-full animate-float"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`
            }}
          />
        ))}
      </div>
    </section>
  );
}