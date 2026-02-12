import React, { useState } from 'react';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Work', href: '#' },
    { name: 'Studio', href: '#' },
    { name: 'Services', href: '#' },
    { name: 'Insights', href: '#' },
    { name: 'Contact', href: '#' },
  ];

  return (
    <nav className="absolute top-0 left-0 right-0 z-50 w-full pt-6 px-6 md:px-12">
      <div className="max-w-[1600px] mx-auto flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-white rounded-full"></div>
            <div className="text-2xl font-display font-extrabold tracking-tighter leading-none text-white">
            LUMINA
            </div>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-1 bg-white/5 backdrop-blur-lg border border-white/5 rounded-full px-2 py-2">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="px-6 py-2 text-xs font-semibold uppercase tracking-widest text-gray-300 hover:text-white hover:bg-white/10 rounded-full transition-all duration-300">
              {link.name}
            </a>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <button className="hidden sm:flex items-center gap-2 px-4 py-2 bg-white text-black rounded-full hover:bg-gray-200 transition-colors">
            <span className="text-xs font-bold uppercase tracking-wider">Book Call</span>
          </button>
          
          <button className="lg:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <iconify-icon icon="iconamoon:menu-burger-horizontal-bold" width="32" height="32"></iconify-icon>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center space-y-8 animate-fade-in p-6">
          <button className="absolute top-6 right-6 text-white" onClick={() => setIsMenuOpen(false)}>
            <iconify-icon icon="iconamoon:close-bold" width="32"></iconify-icon>
          </button>
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-4xl font-display font-bold text-white hover:text-gray-400 transition-colors">
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;