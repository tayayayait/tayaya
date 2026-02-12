import React from 'react';

// Mock UI Component for "System Report"
const ReportMock = () => (
  <div className="w-full h-full bg-[#0A0A0A] rounded-xl border border-white/5 overflow-hidden flex flex-col relative group">
    <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    <div className="p-4 border-b border-white/5 flex justify-between items-center relative z-10">
        <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
            <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
        </div>
        <div className="text-[10px] font-mono text-gray-500">SYSTEM_v2.0</div>
    </div>
    <div className="p-6 space-y-4 relative z-10">
        <div className="space-y-2">
            <div className="h-2 w-1/3 bg-white/10 rounded"></div>
            <div className="h-2 w-2/3 bg-white/5 rounded"></div>
        </div>
        <div className="flex gap-4 mt-8">
            <div className="flex-1 bg-white/5 rounded p-3 text-center">
                <div className="text-2xl font-bold text-white mb-1">98%</div>
                <div className="text-[10px] text-gray-500 uppercase">Uptime</div>
            </div>
            <div className="flex-1 bg-white/5 rounded p-3 text-center">
                <div className="text-2xl font-bold text-white mb-1">2.4s</div>
                <div className="text-[10px] text-gray-500 uppercase">Latency</div>
            </div>
        </div>
    </div>
  </div>
);

// Mock for "Secure Lock"
const SecureMock = () => (
    <div className="w-full h-full flex items-center justify-center relative">
        <div className="absolute inset-0 bg-brand-accent/5 blur-3xl rounded-full"></div>
        <div className="relative z-10 w-32 h-32 rounded-2xl bg-gradient-to-tr from-white/10 to-transparent border border-white/10 backdrop-blur-md flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
             <iconify-icon icon="iconamoon:shield-yes-fill" class="text-5xl text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]"></iconify-icon>
        </div>
    </div>
);

const GridSection: React.FC = () => {
  return (
    <div className="w-full bg-[#050505] py-24 px-4 md:px-8 relative overflow-hidden">
        {/* Decorative background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-brand-accent/5 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto relative z-10">
            <div className="mb-20 text-center">
                <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
                    ENGINEERED FOR <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-purple-500">IMPACT</span>
                </h2>
                <p className="text-gray-400 max-w-2xl mx-auto font-light text-lg">
                    Our modular architecture allows for infinite scalability, designed to grow with your ambition.
                </p>
            </div>

            {/* Grid Container */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 grid-rows-[auto_auto]">
                
                {/* 1. Large Feature */}
                <div className="md:col-span-8 bg-[#111] rounded-3xl p-8 md:p-12 relative overflow-hidden group border border-white/5 hover:border-white/10 transition-all duration-500">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="flex flex-col h-full justify-between relative z-10">
                        <div className="mb-8">
                            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10 mb-6">
                                <iconify-icon icon="iconamoon:component-light" class="text-2xl text-white"></iconify-icon>
                            </div>
                            <h3 className="text-3xl font-display font-bold text-white mb-4">Design Systems</h3>
                            <p className="text-gray-400 font-light leading-relaxed max-w-md">
                                Unified visual languages that ensure consistency across all touchpoints of your brand ecosystem.
                            </p>
                        </div>
                        <div className="w-full h-48 md:h-64 mt-auto transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                             <ReportMock />
                        </div>
                    </div>
                </div>

                {/* 2. Tall Feature */}
                <div className="md:col-span-4 bg-[#111] rounded-3xl p-8 md:p-12 relative overflow-hidden group border border-white/5 hover:border-white/10 transition-all duration-500 flex flex-col">
                     <div className="absolute top-0 right-0 p-32 bg-purple-500/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
                     <div className="mb-auto relative z-10">
                        <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10 mb-6">
                            <iconify-icon icon="iconamoon:lightning-2-light" class="text-2xl text-white"></iconify-icon>
                        </div>
                        <h3 className="text-3xl font-display font-bold text-white mb-4">Fast</h3>
                        <p className="text-gray-400 font-light">Optimized for speed and performance.</p>
                     </div>
                     <div className="mt-8 flex-grow">
                         <SecureMock />
                     </div>
                </div>

                {/* 3. Wide Feature Bottom */}
                <div className="md:col-span-12 bg-[#111] rounded-3xl p-8 md:p-12 relative overflow-hidden group border border-white/5 hover:border-white/10 transition-all duration-500">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                             <h3 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
                                Collaborative by Default
                             </h3>
                             <p className="text-gray-400 font-light text-lg mb-8">
                                Connect your teams with tools designed for synchronous work. Real-time updates, instant feedback.
                             </p>
                             <div className="flex gap-4">
                                <button className="px-6 py-3 bg-white text-black font-bold uppercase tracking-wider text-xs rounded-full hover:bg-gray-200 transition-colors">
                                    Learn More
                                </button>
                                <button className="px-6 py-3 bg-transparent border border-white/20 text-white font-bold uppercase tracking-wider text-xs rounded-full hover:bg-white/10 transition-colors">
                                    Documentation
                                </button>
                             </div>
                        </div>
                        <div className="relative h-64 bg-gradient-to-tr from-[#1a1a1a] to-[#222] rounded-xl border border-white/5 p-6 flex items-center justify-center group-hover:shadow-2xl transition-all duration-500">
                             {/* Abstract Visualization */}
                             <div className="relative w-full h-full flex items-center justify-center gap-4">
                                 {[1,2,3].map(i => (
                                     <div key={i} className={`w-16 h-32 rounded-lg bg-white/5 border border-white/10 backdrop-blur-sm transform transition-all duration-700 ${i===2 ? 'scale-110 bg-white/10 shadow-[0_0_30px_rgba(255,255,255,0.1)]' : 'scale-90 opacity-50'}`}></div>
                                 ))}
                             </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </div>
  );
};

export default GridSection;