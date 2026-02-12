import React from 'react';
import UnicornBackground from './UnicornBackground';
import Navbar from './Navbar';

const Hero: React.FC = () => {
  return (
    <div className="relative w-full h-screen min-h-[700px] flex flex-col text-white overflow-hidden bg-black">
      {/* Background */}
      <UnicornBackground />

      {/* Overlay Gradient for readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-black/40 z-10 pointer-events-none" />

      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <div className="relative z-20 flex-grow flex flex-col items-center justify-center px-4 text-center mt-0">
        
        {/* Badge */}
        <div className="mb-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <span className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-[10px] md:text-xs font-semibold tracking-[0.2em] uppercase text-gray-300">
                Lumina Creative Studio v2.0
            </span>
        </div>

        {/* Title */}
        <h1 className="font-display font-extrabold text-6xl md:text-8xl lg:text-9xl tracking-tighter leading-[0.9] mb-8 animate-fade-in-up mix-blend-screen text-transparent bg-clip-text bg-gradient-to-b from-white to-white/70">
          DIGITAL<br />
          REALITY
        </h1>

        {/* Subtitle */}
        <p className="font-sans text-sm md:text-base lg:text-lg font-normal tracking-wide text-gray-400 mb-12 max-w-xl mx-auto animate-fade-in-up opacity-0" style={{ animationDelay: '0.2s' }}>
          We craft immersive digital experiences that blur the line between imagination and reality. Enter the new era of design.
        </p>

        {/* CTA Button */}
        <button className="group relative px-10 py-4 bg-white text-black font-bold text-xs md:text-sm tracking-[0.15em] uppercase transition-all duration-300 hover:bg-brand-accent hover:text-white hover:border-brand-accent border border-white opacity-0 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <span className="flex items-center gap-3">
            Start Project
            <iconify-icon icon="iconamoon:arrow-right-up-light" width="20" class="group-hover:rotate-45 transition-transform duration-300"></iconify-icon>
          </span>
        </button>

        {/* Floating Abstract Elements */}
        <div className="absolute top-1/3 left-10 lg:left-20 hidden lg:block opacity-60 mix-blend-overlay">
             <div className="w-px h-32 bg-gradient-to-b from-transparent via-white to-transparent"></div>
        </div>
        <div className="absolute bottom-1/3 right-10 lg:right-20 hidden lg:block opacity-60 mix-blend-overlay">
             <div className="w-px h-32 bg-gradient-to-b from-transparent via-white to-transparent"></div>
        </div>

      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center gap-2 opacity-50 animate-bounce">
        <span className="text-[10px] tracking-[0.2em] uppercase">Scroll</span>
        <iconify-icon icon="iconamoon:arrow-down-light" width="16"></iconify-icon>
      </div>
    </div>
  );
};

export default Hero;