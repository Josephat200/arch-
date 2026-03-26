import React, { useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { WhatWeDo } from '@/components/WhatWeDo';
import { About } from '@/components/About';
import { Team } from '@/components/Team';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

export default function Home() {
  // Ensure we start at top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans w-full overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <WhatWeDo />
        <Team />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
