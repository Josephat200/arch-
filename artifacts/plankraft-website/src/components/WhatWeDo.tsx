import React from 'react';
import { motion } from 'framer-motion';
import { PenTool, Briefcase, Box, TreePine } from 'lucide-react';

const services = [
  {
    icon: <PenTool size={32} strokeWidth={1.5} />,
    title: "Architectural Design",
    description: "Creating innovative and functional building blueprints that push the boundaries of modern aesthetics."
  },
  {
    icon: <Briefcase size={32} strokeWidth={1.5} />,
    title: "Project Management",
    description: "Overseeing construction timelines, budgets and quality control to ensure seamless execution."
  },
  {
    icon: <Box size={32} strokeWidth={1.5} />,
    title: "Model Making",
    description: "Producing highly detailed physical scale models to perfectly visualize complex designs before construction."
  },
  {
    icon: <TreePine size={32} strokeWidth={1.5} />,
    title: "Interior & Landscaping",
    description: "Enhancing the aesthetic and functional value of spaces, blending the built environment with nature."
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

export function WhatWeDo() {
  return (
    <section id="services" className="py-32 bg-background relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="flex items-center space-x-4 mb-6">
              <div className="h-[1px] w-12 bg-primary"></div>
              <span className="uppercase tracking-[0.2em] text-primary text-sm font-semibold">Our Expertise</span>
            </div>
            <h2 className="font-display text-4xl md:text-6xl text-foreground">
              What We <span className="italic text-foreground/70">Do</span>
            </h2>
          </motion.div>
          <motion.p 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-muted-foreground max-w-md text-lg"
          >
            PlanKraft International is a multi-disciplinary firm focused on the built environment, delivering excellence across every phase.
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              variants={itemVariants}
              className="group relative bg-card/50 border border-white/5 p-10 md:p-14 hover:bg-card transition-all duration-500 overflow-hidden"
            >
              {/* Hover effect gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="text-primary mb-8 transform group-hover:scale-110 group-hover:-translate-y-2 transition-transform duration-500">
                  {service.icon}
                </div>
                <h3 className="font-display text-2xl md:text-3xl text-foreground mb-4">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mt-auto">
                  {service.description}
                </p>
                
                {/* Decorative line */}
                <div className="w-0 h-[2px] bg-primary mt-8 transition-all duration-500 group-hover:w-12" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
