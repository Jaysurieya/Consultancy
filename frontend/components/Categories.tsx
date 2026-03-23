
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CATEGORIES } from '../constants';

const Categories: React.FC = () => {
  return (
    <section className="py-32 bg-[#F8FAFC]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 space-y-4 md:space-y-0">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl serif text-[#0F172A] mb-4">Precision Textures</h2>
            <p className="text-[#64748B] max-w-md font-light leading-relaxed">A curation of technical and natural fibers designed for architectural fluidity and refined comfort.</p>
          </motion.div>
          <motion.a 
            href="#"
            whileHover={{ x: 10 }}
            className="text-sm font-bold uppercase tracking-widest text-[#2563EB] flex items-center group"
          >
            Full Catalog <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {CATEGORIES.map((cat, i) => (
            <CategoryCard key={cat.id} category={cat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

const CategoryCard: React.FC<{ category: any; index: number }> = ({ category, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative aspect-[3/4] overflow-hidden group cursor-pointer border border-[#E2E8F0]"
    >
      <motion.div 
        animate={{ scale: isHovered ? 1.05 : 1 }}
        transition={{ duration: 0.6 }}
        className="absolute inset-0 z-0"
      >
        <img 
          src={category.image} 
          alt={category.name} 
          className={`w-full h-full object-cover transition-opacity duration-700 ${isHovered ? 'opacity-0' : 'opacity-100'}`}
        />
        {isHovered && (
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-100 transition-opacity duration-700 brightness-[0.7]"
          >
            <source src={category.video} type="video/mp4" />
          </video>
        )}
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-transparent to-transparent z-[1]" />

      <div className="absolute bottom-0 left-0 w-full p-8 z-10 text-white">
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 10 }}
          className="text-[10px] uppercase tracking-[0.4em] mb-2 text-[#94A3B8]"
        >
          PREMIUM SELECT
        </motion.p>
        <h3 className="text-2xl serif mb-2">{category.name}</h3>
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: isHovered ? 'auto' : 0, opacity: isHovered ? 1 : 0 }}
          className="overflow-hidden"
        >
          <p className="text-sm font-light text-white/60 mb-4">{category.description}</p>
        </motion.div>
      </div>

      <motion.div
        animate={{ opacity: isHovered ? 1 : 0 }}
        className="absolute inset-4 border border-white/20 pointer-events-none z-20"
      />
    </motion.div>
  );
};

export default Categories;
