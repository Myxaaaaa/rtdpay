import React from 'react';
import { Header, HeroSection, AboutSection, ServicesSection, StatsSection, ContactSection, Footer } from '../../widgets';
import { ParticleBackground } from '../../features/animations';

export const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Particle Background */}
      <ParticleBackground />
      
      {/* Header */}
      <Header />
      
      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <HeroSection />
        
        {/* About Section */}
        <AboutSection />
        
        {/* Services Section */}
        <ServicesSection />
        
        {/* Stats Section */}
        <StatsSection />
        
        {/* Contact Section */}
        <ContactSection />
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  );
};
