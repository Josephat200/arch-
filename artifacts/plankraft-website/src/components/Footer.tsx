import React from 'react';
import { Twitter, Instagram, ArrowUp } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black pt-20 pb-10 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
          
          <div className="md:col-span-2">
             <div className="flex flex-col mb-6">
              <span className="font-display text-3xl font-semibold tracking-widest text-foreground">
                PLANKRAFT
              </span>
              <span className="text-xs tracking-[0.3em] text-primary uppercase mt-1">
                International
              </span>
            </div>
            <p className="text-muted-foreground max-w-sm mb-8 leading-relaxed">
              Creating innovative and sustainable experiences. Blending creativity with technical precision in the built environment.
            </p>
            <div className="flex items-center space-x-4">
              <a href="https://x.com/PlanKraft_Intl" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all">
                <Twitter size={18} />
              </a>
              <a href="https://www.instagram.com/plankraft.intl" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all">
                <Instagram size={18} />
              </a>
              <a href="https://tiktok.com/@plankraft.intl" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all">
                 <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg text-foreground mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><button onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })} className="text-muted-foreground hover:text-primary transition-colors">Who We Are</button></li>
              <li><button onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })} className="text-muted-foreground hover:text-primary transition-colors">What We Do</button></li>
              <li><button onClick={() => document.querySelector('#team')?.scrollIntoView({ behavior: 'smooth' })} className="text-muted-foreground hover:text-primary transition-colors">Our Team</button></li>
              <li><button onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })} className="text-muted-foreground hover:text-primary transition-colors">Contact Us</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg text-foreground mb-6">Contact</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li>Masta Villa Plaza, Juja</li>
              <li>0708 717 207</li>
              <li>0759 303 710</li>
              <li>plankraft.intl@gmail.com</li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between">
          <p className="text-sm text-white/40 mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} PlanKraft International. All rights reserved.
          </p>
          <button 
            onClick={scrollToTop}
            className="flex items-center space-x-2 text-sm text-white/40 hover:text-primary transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
