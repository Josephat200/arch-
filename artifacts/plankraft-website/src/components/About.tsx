import React from 'react';
import { motion } from 'framer-motion';

export function About() {
  return (
    <section id="about" className="py-32 relative bg-[#0a0a0a]">
      {/* Background Texture/Image Mock */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5"
          >
            <div className="flex items-center space-x-4 mb-6">
              <div className="h-[1px] w-12 bg-primary"></div>
              <span className="uppercase tracking-[0.2em] text-primary text-sm font-semibold">Who We Are</span>
            </div>
            <h2 className="font-display text-5xl md:text-6xl text-foreground mb-8 leading-tight">
              About <br />
              <span className="italic text-foreground/70">Plankraft</span>
            </h2>
            
            <div className="p-8 border border-white/10 bg-black/40 backdrop-blur-sm mt-12 relative">
              <div className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-primary"></div>
              <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-primary"></div>
              <h4 className="text-xl font-display text-foreground mb-2">Headquarters</h4>
              <p className="text-muted-foreground leading-relaxed">
                Masta Villa Plaza<br />
                Highpoint, Juja<br />
                Kenya
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7 lg:pl-12 border-l border-white/5"
          >
            <div className="text-2xl md:text-3xl text-foreground/90 font-light leading-relaxed font-display">
              <span className="text-6xl text-primary font-display leading-none float-left mr-3 mt-[-10px]">P</span>
              lankraft International is an emerging architectural firm that blends creativity with technical precision. We pride ourselves on delivering bespoke design solutions that cater to the unique needs of our clients, ensuring that every project is both structurally sound and visually compelling.
            </div>
            <p className="mt-8 text-muted-foreground text-lg leading-relaxed">
              We approach every site as a unique canvas. Our design philosophy revolves around sustainable practices, modern aesthetics, and creating spaces that inspire the people who inhabit them.
            </p>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
