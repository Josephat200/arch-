import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';

const slides = [
  {
    image: `${import.meta.env.BASE_URL}images/hero-1.png`,
    title: "Creating innovative",
    subtitle: "and sustainable experiences.",
  },
  {
    image: `${import.meta.env.BASE_URL}images/hero-2.png`,
    title: "Bespoke design",
    subtitle: "tailored to your unique vision.",
  },
  {
    image: `${import.meta.env.BASE_URL}images/hero-3.png`,
    title: "Technical precision",
    subtitle: "meeting absolute creativity.",
  }
];

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="relative w-full h-screen overflow-hidden bg-background">
      {/* Slides */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background/90 z-10" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)] z-10" />
          <img
            src={slides[currentSlide].image}
            alt="Architecture Hero"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-20 h-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-center">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            key={`title-${currentSlide}`}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="overflow-hidden"
          >
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[1.1] text-foreground font-medium">
              {slides[currentSlide].title} <br />
              <span className="text-gradient-gold italic pr-4">
                {slides[currentSlide].subtitle}
              </span>
            </h1>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-10"
          >
            <Button 
              variant="outline" 
              onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Explore Our Work
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Absolute Overlays */}
      <div className="absolute z-20 bottom-12 left-6 md:left-12 flex items-center space-x-6">
        <a href="https://x.com/PlanKraft_Intl" target="_blank" rel="noreferrer" className="text-white/60 hover:text-primary transition-colors">
          <Twitter size={20} />
        </a>
        <a href="https://www.instagram.com/plankraft.intl" target="_blank" rel="noreferrer" className="text-white/60 hover:text-primary transition-colors">
          <Instagram size={20} />
        </a>
        <a href="https://tiktok.com/@plankraft.intl" target="_blank" rel="noreferrer" className="text-white/60 hover:text-primary transition-colors">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
          </svg>
        </a>
      </div>

      <div className="absolute z-20 bottom-12 right-6 md:right-12 flex items-center space-x-4">
        <button 
          onClick={prevSlide}
          className="w-12 h-12 flex items-center justify-center border border-white/20 hover:border-primary hover:bg-primary hover:text-background transition-all duration-300"
        >
          <ChevronLeft size={24} />
        </button>
        <button 
          onClick={nextSlide}
          className="w-12 h-12 flex items-center justify-center border border-white/20 hover:border-primary hover:bg-primary hover:text-background transition-all duration-300"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      <div className="absolute z-20 bottom-16 left-1/2 -translate-x-1/2 flex items-center space-x-3">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={cn(
              "w-2 h-2 rounded-full transition-all duration-300",
              currentSlide === idx ? "w-8 bg-primary" : "bg-white/30 hover:bg-white/60"
            )}
          />
        ))}
      </div>
      
      {/* Circular Indicator (Left center) */}
      <div className="hidden md:flex absolute z-20 top-1/2 -translate-y-1/2 left-12 flex-col items-center">
        <span className="text-primary font-display text-xl mb-4">0{currentSlide + 1}</span>
        <div className="w-[1px] h-24 bg-white/20 relative">
          <motion.div 
            className="absolute top-0 w-full bg-primary"
            initial={{ height: 0 }}
            animate={{ height: `${((currentSlide + 1) / slides.length) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
        <span className="text-white/40 font-display text-sm mt-4">0{slides.length}</span>
      </div>
    </section>
  );
}
