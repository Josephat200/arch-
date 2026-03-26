import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send } from 'lucide-react';
import { Button } from './ui/button';
import { useToast } from '@/hooks/use-toast';

export function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Message sent successfully",
        description: "We will get back to you as soon as possible.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <section id="contact" className="py-32 relative bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center space-x-4 mb-6">
              <div className="h-[1px] w-12 bg-primary"></div>
              <span className="uppercase tracking-[0.2em] text-primary text-sm font-semibold">Get In Touch</span>
            </div>
            <h2 className="font-display text-4xl md:text-6xl text-foreground mb-8">
              Let's discuss your <br />
              <span className="italic text-foreground/70">next project</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-12">
              Ready to bring your vision to life? Contact us to schedule a consultation with our architectural team.
            </p>

            <div className="space-y-8">
              <div className="flex items-start space-x-6 group">
                <div className="w-14 h-14 border border-white/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-background transition-colors duration-300 shrink-0">
                  <MapPin size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-display text-xl text-foreground mb-2">Location</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Masta Villa Plaza, Highpoint<br />
                    Juja, Kenya
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-6 group">
                <div className="w-14 h-14 border border-white/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-background transition-colors duration-300 shrink-0">
                  <Phone size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-display text-xl text-foreground mb-2">Call Us</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    0708 717 207 <br />
                    0759 303 710
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-6 group">
                <div className="w-14 h-14 border border-white/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-background transition-colors duration-300 shrink-0">
                  <Mail size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-display text-xl text-foreground mb-2">Email</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    plankraft.intl@gmail.com
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-card border border-white/5 p-8 md:p-12 relative"
          >
             {/* Decorative corners */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary/50 -translate-x-1 -translate-y-1"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-primary/50 translate-x-1 translate-y-1"></div>

            <h3 className="font-display text-2xl text-foreground mb-8">Send an Inquiry</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-wider text-muted-foreground">First Name</label>
                  <input 
                    required 
                    className="w-full bg-transparent border-b border-white/20 pb-2 text-foreground focus:outline-none focus:border-primary transition-colors" 
                    placeholder="John"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-wider text-muted-foreground">Last Name</label>
                  <input 
                    required 
                    className="w-full bg-transparent border-b border-white/20 pb-2 text-foreground focus:outline-none focus:border-primary transition-colors" 
                    placeholder="Doe"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-muted-foreground">Email Address</label>
                <input 
                  type="email" 
                  required 
                  className="w-full bg-transparent border-b border-white/20 pb-2 text-foreground focus:outline-none focus:border-primary transition-colors" 
                  placeholder="john@example.com"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-muted-foreground">Message</label>
                <textarea 
                  required 
                  rows={4} 
                  className="w-full bg-transparent border-b border-white/20 pb-2 text-foreground focus:outline-none focus:border-primary transition-colors resize-none" 
                  placeholder="Tell us about your project..."
                />
              </div>
              <Button type="submit" disabled={isSubmitting} className="w-full group">
                {isSubmitting ? "Sending..." : "Send Message"}
                {!isSubmitting && <Send className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />}
              </Button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
