import React from 'react';
import { GrainOverlay } from './components/GrainOverlay';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CollectionsSection } from './components/CollectionsSection';
import { StorySection } from './components/StorySection';
import { RotatingBottle } from './components/RotatingBottle';
import { CraftsmanshipSection } from './components/CraftsmanshipSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="relative min-h-screen bg-noir-600 overflow-x-hidden">
      <GrainOverlay />
      <Navbar />
      <main>
        <HeroSection />
        <CollectionsSection />
        <StorySection />
        <RotatingBottle />
        <CraftsmanshipSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
