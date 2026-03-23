
import React from 'react';
import { motion } from 'framer-motion';

const VideoShowcase: React.FC = () => {
  return (
    <section className="bg-[#240046]/30 py-40 border-y border-white/5 relative overflow-hidden">
      {/* Decorative glow */}
      <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-[#7b2cbf]/10 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[3/4] overflow-hidden rounded-none shadow-[0_0_50px_rgba(0,0,0,0.5)] relative border-2 border-white/5 group">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover saturate-[1.2] brightness-110"
              >
                <source src="https://cdn.pixabay.com/video/2018/04/18/15694-266185852_large.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-[#7b2cbf]/10 mix-blend-color transition-opacity group-hover:opacity-0" />
              <div className="absolute inset-0 border-[10px] border-transparent transition-all group-hover:border-[#e0aaff]/20" />
            </div>
            
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-16 -left-16 w-56 h-56 border-2 border-[#e0aaff] border-dashed rounded-full flex items-center justify-center backdrop-blur-[4px] shadow-[0_0_30px_rgba(224, 170, 255,0.2)]"
            >
              <div className="text-[11px] uppercase tracking-[0.4em] text-[#e0aaff] font-black text-center p-8">
                QUANTUM_FIBER <br /> CERTIFIED
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[#e0aaff] uppercase tracking-[0.8em] text-xs font-black block mb-8 flex items-center">
              <span className="w-12 h-[2px] bg-[#e0aaff] mr-4" /> THE LAB REPORT
            </span>
            <h2 className="text-5xl md:text-7xl serif text-white mb-10 leading-[1.1]">Architecting <br /> Infinite Flow</h2>
            <p className="text-xl text-[#E0E7FF]/70 mb-12 font-light leading-relaxed">
              Our weaving processors utilize <span className="text-white font-bold">Kinetic-Thread Logic</span>. We don't just create clothing; we engineer a second skin that processes light and temperature with robotic precision.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-14">
              {[
                { title: 'Plasma Warp', val: '99.9% Purity' },
                { title: 'Chroma Flux', val: 'Active Reaction' },
                { title: 'Thermal Shield', val: 'Cryo-Grade' },
                { title: 'Zero Friction', val: 'Atomic Weave' }
              ].map((item, i) => (
                <div key={i} className="border-l-2 border-[#7b2cbf] pl-6 py-2">
                  <h4 className="text-[#e0aaff] font-black text-xs uppercase tracking-widest mb-1">{item.title}</h4>
                  <p className="text-white/40 text-[10px] font-bold tracking-widest uppercase">{item.val}</p>
                </div>
              ))}
            </div>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px #7b2cbf" }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#7b2cbf] text-white px-12 py-6 rounded-none tracking-widest uppercase text-xs font-black"
            >
              Initialize Lab Tour
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VideoShowcase;
