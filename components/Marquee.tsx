import React from 'react';

const Marquee: React.FC = () => {
  const content = [
    "BRAND IDENTITY",
    "DIGITAL INNOVATION", 
    "WEB EXPERIENCES", 
    "CREATIVE STRATEGY",
    "MOTION DESIGN",
    "VISUAL SYSTEMS"
  ];

  return (
    <div className="w-full bg-black border-y border-white/10 overflow-hidden py-8 md:py-12 relative z-30">
      <div className="relative w-full flex overflow-x-hidden">
        <div className="animate-marquee whitespace-nowrap flex items-center">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center">
              {content.map((item, index) => (
                <div key={index} className="flex items-center mx-8 md:mx-16">
                  <span className="text-4xl md:text-6xl lg:text-7xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-700 to-gray-400 uppercase tracking-tighter hover:text-white transition-colors duration-500 cursor-default">
                    {item}
                  </span>
                  <div className="w-3 h-3 md:w-4 md:h-4 bg-brand-accent rounded-full ml-16 md:ml-32"></div>
                </div>
              ))}
            </div>
          ))}
        </div>
        
        <div className="absolute top-0 animate-marquee2 whitespace-nowrap flex items-center">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center">
              {content.map((item, index) => (
                <div key={index} className="flex items-center mx-8 md:mx-16">
                   <span className="text-4xl md:text-6xl lg:text-7xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-700 to-gray-400 uppercase tracking-tighter hover:text-white transition-colors duration-500 cursor-default">
                    {item}
                  </span>
                  <div className="w-3 h-3 md:w-4 md:h-4 bg-brand-accent rounded-full ml-16 md:ml-32"></div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Marquee;