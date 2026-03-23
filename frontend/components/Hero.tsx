
import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-40 mix-blend-screen"
      >
        <source src="https://cdn.pixabay.com/video/2018/10/24/19002-296495147_large.mp4" type="video/mp4" />
      </video>

      {/* Dynamic Gradient Overlay */}
      <div className="absolute inset-0 bg-[#10002b] z-0" />
      <div className="absolute inset-0 bg-gradient-to-br from-[#7b2cbf]/30 via-transparent to-[#e0aaff]/10 z-[1]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="text-[#e0aaff] uppercase tracking-[0.6em] text-xs font-black mb-6 block drop-shadow-[0_0_8px_rgba(224, 170, 255,0.6)]">
              EST. 1924 | THE FUTURE OF FIBER
            </span>
            <h1 className="text-6xl md:text-9xl serif text-white leading-tight mb-8 drop-shadow-2xl">
              Architectural <br />
              <motion.span 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5, delay: 0.8 }}
                className="bg-clip-text text-transparent bg-gradient-to-r from-[#7b2cbf] via-white to-[#e0aaff]"
              >
                Etherealism
              </motion.span>
            </h1>
            <p className="text-xl text-[#E0E7FF] mb-12 max-w-xl font-light leading-relaxed opacity-80">
              Merging cosmic color theory with heritage weaving. Fabrics designed not just for wear, but for existence.
            </p>
            <div className="flex flex-wrap gap-8">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(224, 170, 255,0.5)" }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#e0aaff] text-[#10002b] px-12 py-6 rounded-none tracking-widest uppercase text-xs font-black transition-all"
              >
                Shop Neon Line
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, borderColor: '#7b2cbf', backgroundColor: "rgba(123, 44, 191,0.1)" }}
                whileTap={{ scale: 0.95 }}
                className="border border-white/20 text-white px-12 py-6 rounded-none tracking-widest uppercase text-xs font-bold transition-all backdrop-blur-xl"
              >
                Blueprint Book
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div 
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center z-10"
      >
        <span className="text-[#e0aaff] text-[9px] uppercase tracking-[0.5em] mb-4 font-black">Scroll Down</span>
        <div className="w-[2px] h-16 bg-gradient-to-b from-[#e0aaff] via-[#7b2cbf] to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;
