import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Mail } from 'lucide-react';

const team = [
  {
    name: "Kisia Julius Kibiyi",
    role: "Co-founder, Lead Operations",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1000&auto=format&fit=crop", // Professional architect placeholder
    initials: "KK"
  },
  {
    name: "Mangiti Christopher Mwita",
    role: "Co-founder, Lead Strategy",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop", // Professional architect placeholder
    initials: "MM"
  }
];

export function Team() {
  return (
    <section id="team" className="py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center space-x-4 mb-6"
          >
            <div className="h-[1px] w-8 bg-primary"></div>
            <span className="uppercase tracking-[0.2em] text-primary text-sm font-semibold">Leadership</span>
            <div className="h-[1px] w-8 bg-primary"></div>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl md:text-6xl text-foreground"
          >
            Meet the <span className="italic text-foreground/70">Team</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-muted-foreground max-w-2xl mx-auto text-lg"
          >
            Led by a duo of visionary co-founders bringing a collaborative approach to architecture and project execution.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-5xl mx-auto">
          {team.map((member, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="group flex flex-col items-center text-center"
            >
              <div className="relative mb-8 w-64 h-64 md:w-80 md:h-80 overflow-hidden">
                {/* Abstract shape background */}
                <div className="absolute inset-0 bg-secondary transform rotate-3 group-hover:rotate-6 transition-transform duration-500"></div>
                <div className="absolute inset-0 bg-card border border-white/10 z-10 flex items-center justify-center overflow-hidden">
                   {/* architecture portrait */}
                   <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 grayscale group-hover:grayscale-0"
                   />
                </div>
                {/* Decorative corner */}
                <div className="absolute bottom-0 right-0 w-12 h-12 bg-primary z-20 translate-x-6 translate-y-6 group-hover:translate-x-4 group-hover:translate-y-4 transition-transform duration-300"></div>
              </div>
              
              <h3 className="font-display text-2xl md:text-3xl text-foreground mb-2">{member.name}</h3>
              <p className="text-primary tracking-widest uppercase text-sm font-medium mb-6">{member.role}</p>
              
              <div className="flex items-center space-x-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -translate-y-4 group-hover:translate-y-0">
                <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-foreground hover:bg-primary hover:border-primary transition-colors">
                  <Linkedin size={18} />
                </button>
                <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-foreground hover:bg-primary hover:border-primary transition-colors">
                  <Mail size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
