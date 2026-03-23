
import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Facebook, Twitter, Mail, MapPin, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#10002b] text-white py-32 border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#7b2cbf]/5 blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          <div className="md:col-span-1 border-l border-[#e0aaff]/20 pl-6">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-8 bg-[#e0aaff] rotate-45 flex items-center justify-center">
                <div className="w-4 h-4 bg-[#10002b] -rotate-45" />
              </div>
              <span className="text-xl font-black tracking-[0.2em] font-serif text-white">
                J S TEXTILES
              </span>
            </div>
            <p className="text-[#E0E7FF]/40 font-light leading-relaxed mb-10 text-sm max-w-xs uppercase tracking-widest text-[10px]">
              ENGINEERING TEXTILE SUPREMACY FOR THE DIGITAL AVANT-GARDE. BEYOND FABRIC. BEYOND ART.
            </p>
            <div className="flex space-x-6">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <motion.a 
                  key={i}
                  href="#" 
                  whileHover={{ y: -8, color: '#e0aaff', borderColor: '#e0aaff' }}
                  className="w-12 h-12 border border-white/10 rounded-none flex items-center justify-center transition-all duration-500 shadow-xl"
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.5em] mb-10 text-[#e0aaff]">Blueprint</h4>
            <ul className="space-y-5 text-[#E0E7FF]/40 text-xs font-bold tracking-[0.2em] uppercase">
              {['Vortex Line', 'Ultraviolet Drop', 'Kinetic Weave', 'Plasma Core', 'Obsidian Series'].map((item) => (
                <li key={item}>
                  <motion.a href="#" whileHover={{ x: 10, color: '#7b2cbf' }} className="transition-all block">
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.5em] mb-10 text-[#e0aaff]">Labs</h4>
            <ul className="space-y-5 text-[#E0E7FF]/40 text-xs font-bold tracking-[0.2em] uppercase">
              {['Spectra Analysis', 'Fiber Forensics', 'Trade Terminal', 'Virtual Showroom', 'Node Tracking'].map((item) => (
                <li key={item}>
                  <motion.a href="#" whileHover={{ x: 10, color: '#7b2cbf' }} className="transition-all block">
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.5em] mb-10 text-[#e0aaff]">HQ_COORDS</h4>
            <ul className="space-y-8 text-[#E0E7FF]/40 text-xs font-bold tracking-[0.2em] uppercase">
              <li className="flex items-start">
                <MapPin size={20} className="mr-5 text-[#e0aaff] shrink-0" />
                <span>Sector_88 <br />ZURICH_NODE, CH-8001</span>
              </li>
              <li className="flex items-center">
                <Phone size={20} className="mr-5 text-[#e0aaff] shrink-0" />
                <span>+41_VIRTUAL_0000</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-[#e0aaff]" />
                <span className="text-[#e0aaff]">SYNCHRONIZE@JSTEXTILES.IO</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[#E0E7FF]/20 text-[9px] uppercase tracking-[0.6em] font-black">
          <p>© 2024 LOOM_LUSTRE_SYSTEMS. ROOT_AUTH_REQUIRED.</p>
          <div className="flex space-x-12 mt-8 md:mt-0">
            <a href="#" className="hover:text-[#e0aaff] transition-colors">ENCRYPTION</a>
            <a href="#" className="hover:text-[#e0aaff] transition-colors">PROTOCOL</a>
            <a href="#" className="hover:text-[#e0aaff] transition-colors">UPLINK</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
