import React from 'react';
import Hero from './components/Hero';
import GridSection from './components/GridSection';
import Marquee from './components/Marquee';

function App() {
  return (
    <div className="w-full min-h-screen bg-[#050505] text-white selection:bg-white selection:text-black">
      <main>
        <Hero />
        <Marquee />
        <GridSection />
        
        {/* Simple Footer */}
        <footer className="bg-[#050505] border-t border-white/5 py-20 px-6">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="text-2xl font-display font-bold tracking-tight">LUMINA</div>
                <div className="text-gray-600 text-xs tracking-widest uppercase">
                    &copy; 2024 Lumina Creative Studio. All rights reserved.
                </div>
            </div>
        </footer>
      </main>
    </div>
  );
}

export default App;