import Hero from '../components/Hero';
import AppShowcase from '../components/AppShowcase';
import Roadmap from '../components/Roadmap';
import Testimonials from '../components/Testimonials';
import Footer from '../components/Footer';
import CookieBar from '../components/CookieBar';
import { Rocket } from 'lucide-react';

export default function HomePage() {
  return (
    <main className="min-h-screen">
       {/* Navbar simulated */}
      <nav className="fixed top-0 w-full z-50 bg-bionic-dark/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 h-24 flex items-center justify-between">
          <div className="font-display font-bold text-2xl tracking-tighter">Bionic.labs</div>
        </div>
      </nav>

      <Hero />
      
      <div className="container mx-auto px-4">
        <AppShowcase />
        <Roadmap />
        <Testimonials />
        
        {/* Newsletter / CTA */}
        <section className="py-24 px-4">
          <div className="max-w-4xl mx-auto relative rounded-[2rem] overflow-hidden p-12 md:p-20 text-center border border-white/10 glass-card group">
            <div className="absolute inset-0 bg-gradient-to-r from-bionic-purple/20 via-bionic-cyan/10 to-bionic-purple/20 blur-xl pointer-events-none group-hover:opacity-75 transition-opacity duration-1000"></div>
            <div className="relative z-10">
              <div className="inline-flex items-center justify-center p-3 bg-white/5 rounded-full mb-8 animate-float">
                <Rocket className="w-6 h-6 text-bionic-cyan" />
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-black mb-6 text-white drop-shadow-lg">Ready to Upgrade?</h2>
              <div className="flex justify-center">
                <button className="px-8 py-4 bg-white text-black font-bold rounded-xl hover:bg-bionic-cyan transition-all">
                  Initialize >
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
      <CookieBar />
    </main>
  )
}