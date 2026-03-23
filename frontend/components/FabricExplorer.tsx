
import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';

const FabricExplorer: React.FC = () => {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const relativeX = x - rect.left;
    const percentage = Math.max(0, Math.min(100, (relativeX / rect.width) * 100));
    setSliderPos(percentage);
  };

  return (
    <section className="py-40 bg-[#10002b] overflow-hidden border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-7xl serif text-white mb-6">Molecular Mapping</h2>
          <p className="text-[#E0E7FF]/60 max-w-2xl mx-auto font-light leading-relaxed">
            Scan the intersection of tradition and technology. Drag to witness the atomic-level alignment of our <span className="text-[#e0aaff] font-black">Spectra Finish</span>.
          </p>
        </div>

        <div 
          ref={containerRef}
          onMouseMove={handleMove}
          onTouchMove={handleMove}
          className="relative aspect-video max-w-6xl mx-auto overflow-hidden cursor-col-resize rounded-none shadow-2xl border border-white/10"
        >
          {/* Enhanced State */}
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1577083288073-40892c0860a4?auto=format&fit=crop&q=80" 
              alt="Enhanced" 
              className="w-full h-full object-cover saturate-[1.5] brightness-125"
            />
            <div className="absolute top-8 right-8 bg-[#e0aaff] text-[#10002b] px-6 py-2 text-[10px] font-black uppercase tracking-[0.3em] shadow-[0_0_30px_#e0aaff]">
              SPECTRA_ENHANCED
            </div>
          </div>

          {/* Raw State */}
          <div 
            className="absolute inset-0 overflow-hidden pointer-events-none border-r border-[#e0aaff]"
            style={{ width: `${sliderPos}%` }}
          >
            <img 
              src="https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80" 
              alt="Raw" 
              className="absolute inset-0 w-[100vw] h-full object-cover grayscale brightness-50 contrast-125"
              style={{ maxWidth: 'none' }}
            />
            <div className="absolute top-8 left-8 bg-white text-[#10002b] px-6 py-2 text-[10px] font-black uppercase tracking-[0.3em]">
              RAW_STRUCTURAL
            </div>
          </div>

          {/* Slider Controls */}
          <div 
            className="absolute top-0 bottom-0 w-[4px] bg-[#e0aaff] z-10 pointer-events-none shadow-[0_0_20px_#e0aaff]"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-[#10002b] shadow-[0_0_30px_#e0aaff] rounded-none border-2 border-[#e0aaff] flex flex-col items-center justify-center space-y-1">
              <div className="w-1 h-1 bg-[#e0aaff] animate-ping" />
              <div className="flex space-x-1">
                <div className="w-1 h-4 bg-[#e0aaff]/50" />
                <div className="w-1 h-4 bg-[#e0aaff]" />
                <div className="w-1 h-4 bg-[#e0aaff]/50" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FabricExplorer;
