
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle } from 'lucide-react';

const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setTimeout(() => setIsSubscribed(false), 5000);
      setEmail('');
    }
  };

  return (
    <section className="relative py-32 overflow-hidden">
      <motion.div 
        animate={{ 
          background: [
            'linear-gradient(135deg, #10002b 0%, #240046 100%)',
            'linear-gradient(135deg, #240046 0%, #5a189a 100%)',
            'linear-gradient(135deg, #10002b 0%, #240046 100%)',
          ] 
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 z-0"
      />

      {/* Glowing elements */}
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-[#7b2cbf]/20 blur-[150px] animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#e0aaff]/10 blur-[150px] animate-pulse" />

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto bg-white/5 backdrop-blur-[100px] p-16 rounded-none border border-white/10 shadow-2xl"
        >
          <h2 className="text-5xl serif text-white mb-8">Synchronize with Us</h2>
          <p className="text-[#E0E7FF]/60 mb-12 font-light max-w-xl mx-auto leading-relaxed text-lg">
            Be the first to access the <span className="text-[#e0aaff] font-black">Ultraviolet Drop</span>. Rare textiles and early blueprint releases, delivered directly to your terminal.
          </p>

          <AnimatePresence mode="wait">
            {!isSubscribed ? (
              <motion.form 
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                onSubmit={handleSubmit}
                className="flex flex-col md:flex-row gap-6 max-w-2xl mx-auto"
              >
                <input
                  type="email"
                  required
                  placeholder="USER@TERMINAL_ID"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-grow bg-[#10002b]/50 border border-white/20 focus:border-[#e0aaff] px-8 py-5 outline-none rounded-none transition-all font-mono text-white placeholder:text-white/20"
                />
                <motion.button
                  whileHover={{ scale: 1.05, backgroundColor: '#FFFFFF', color: '#10002b' }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  className="bg-[#e0aaff] text-[#10002b] px-12 py-5 rounded-none tracking-[0.4em] uppercase text-xs font-black shadow-[0_0_40px_rgba(224, 170, 255,0.4)]"
                >
                  INITIALIZE
                </motion.button>
              </motion.form>
            ) : (
              <motion.div 
                key="success"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center py-6"
              >
                <CheckCircle size={72} className="text-[#e0aaff] mb-6 drop-shadow-[0_0_20px_#e0aaff]" />
                <h3 className="text-3xl serif text-white tracking-widest">TRANSMISSION_COMPLETE</h3>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Newsletter;
