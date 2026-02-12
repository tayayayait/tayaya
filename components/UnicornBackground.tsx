import React, { useEffect, useRef } from 'react';

const UnicornBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check if script is already loaded
    const scriptId = 'unicorn-studio-script';
    let script = document.getElementById(scriptId) as HTMLScriptElement;

    const init = () => {
      if (window.UnicornStudio && window.UnicornStudio.init) {
        window.UnicornStudio.init();
      }
    };

    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.src = "https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v2.0.5/dist/unicornStudio.umd.js";
      script.onload = init;
      document.body.appendChild(script);
    } else {
      // If script exists, try to init immediately in case it's already loaded
      init();
    }

    // Cleanup isn't strictly possible with this external lib's structure effectively, 
    // but we ensure we don't duplicate scripts.
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-black">
      {/* 
        The snippet provided by user has fixed width/height. 
        We use w-full h-full to make it responsive for the Hero container.
        data-us-scale="1" ensures it scales to fill if supported by the project settings,
        otherwise CSS object-fit equivalent behavior relies on the canvas.
      */}
      <div 
        data-us-project="8bHyjiAyDv2LFh4At3ze" 
        style={{ width: '100%', height: '100%' }}
      ></div>
    </div>
  );
};

export default UnicornBackground;
