
import React from 'react';
import { motion } from 'framer-motion';
import { TESTIMONIALS } from '../constants';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section className="py-32 bg-[#F8FAFC]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <Quote className="mx-auto text-[#2563EB]/10 w-16 h-16 mb-6" />
          <h2 className="text-4xl md:text-5xl serif text-[#0F172A]">Elite Endorsements</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-white p-10 shadow-lg shadow-[#0F172A]/5 border border-[#F1F5F9] group hover:border-[#2563EB]/30 transition-all duration-500 rounded-sm"
            >
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, idx) => (
                  <motion.div
                    key={idx}
                    animate={{ scale: idx < t.rating ? [1, 1.2, 1] : 1 }}
                    transition={{ delay: idx * 0.1, duration: 2, repeat: Infinity, repeatDelay: 5 }}
                  >
                    <Star 
                      size={18} 
                      className={idx < t.rating ? 'text-[#2563EB] fill-[#2563EB]' : 'text-[#E2E8F0]'} 
                    />
                  </motion.div>
                ))}
              </div>
              <p className="text-[#64748B] font-light italic text-center mb-8 leading-relaxed text-sm">
                "{t.quote}"
              </p>
              <div className="flex items-center justify-center">
                <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full mr-4 object-cover border border-[#F1F5F9] group-hover:border-[#2563EB]/50 transition-colors" />
                <div className="text-left">
                  <h4 className="text-sm font-bold text-[#0F172A] uppercase tracking-widest">{t.name}</h4>
                  <p className="text-[10px] text-[#2563EB] uppercase tracking-widest font-bold">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
