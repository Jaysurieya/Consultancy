import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Search, Menu, X, ChevronDown, ChevronRight, User } from 'lucide-react';
import { PRODUCT_COLLECTIONS } from '../constants';

interface SidebarProps {
  onOpenAuth: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onOpenAuth }) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCollectionsOpen, setIsCollectionsOpen] = useState(true);

  const navLinks = [
    { name: 'Blueprint', href: '#' },
    { name: 'Labs', href: '#' },
    { name: 'Archive', href: '#' },
  ];

  return (
    <div className="w-72 h-screen fixed left-0 top-0 bg-[#10002b] text-white flex flex-col border-r border-white/10 shadow-2xl z-50">
      {/* Brand Header */}
      <div className="p-8 pb-10 border-b border-white/5">
        <motion.div 
          className="flex items-center space-x-3 cursor-pointer"
          whileHover={{ scale: 1.02 }}
        >
          <div className="w-8 h-8 bg-[#e0aaff] rounded-none transform rotate-45 flex items-center justify-center shadow-[0_0_15px_rgba(224, 170, 255,0.4)] flex-shrink-0">
            <div className="w-4 h-4 bg-[#10002b] transform -rotate-45" />
          </div>
          <span className="text-xl font-black tracking-[0.2em] serif text-white leading-tight">
            LOOM <br /><span className="text-[#e0aaff]">&</span> LUSTRE
          </span>
        </motion.div>
      </div>

      {/* Navigation Areas */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-8 flex flex-col gap-8">
        
        {/* Collections Drawer */}
        <div className="space-y-4">
          <button 
            onClick={() => setIsCollectionsOpen(!isCollectionsOpen)}
            className="flex items-center justify-between w-full text-left group"
          >
            <span className="text-sm font-black tracking-[0.2em] uppercase text-white group-hover:text-[#e0aaff] transition-colors">
              Collections
            </span>
            <motion.div
              animate={{ rotate: isCollectionsOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown size={18} className="text-white/50 group-hover:text-[#e0aaff]" />
            </motion.div>
          </button>

          <AnimatePresence>
            {isCollectionsOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="flex flex-col space-y-3 pt-2 pl-2">
                  {PRODUCT_COLLECTIONS.map((collection) => (
                    <motion.a
                      key={collection.id}
                      href={`#${collection.name.toLowerCase()}`}
                      className="text-white/70 hover:text-white text-sm font-light tracking-wider flex items-center group transition-colors"
                      whileHover={{ x: 5 }}
                    >
                      <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 text-[#e0aaff] mr-2 transition-opacity" />
                      {collection.name}
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Other Links */}
        <div className="space-y-4 pt-4 border-t border-white/5">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="block text-sm font-black tracking-[0.2em] uppercase text-white/80 hover:text-[#e0aaff] transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>

      {/* Footer Actions (Search / Cart) */}
      <div className="p-8 border-t border-white/5 flex flex-col gap-6">
        {/* Search */}
        <div className="w-full">
          <div className="flex items-center space-x-3 mb-2">
             <Search size={18} className="text-[#e0aaff]" />
             <span className="text-xs uppercase tracking-widest text-[#e0aaff] font-bold">Search</span>
          </div>
          <input
            type="text"
            placeholder="ID: Search_Thread"
            className="w-full bg-white/5 border border-white/10 px-4 py-3 text-xs outline-none focus:border-[#e0aaff] font-mono text-white transition-colors"
          />
        </div>

        {/* Cart */}
        <button className="flex items-center justify-between w-full p-4 bg-white/5 hover:bg-white/10 border border-white/10 transition-all group">
          <div className="flex items-center space-x-3">
            <ShoppingCart size={18} className="text-white group-hover:text-[#e0aaff] transition-colors" />
            <span className="text-xs uppercase tracking-widest text-white font-bold">Cart</span>
          </div>
          <span className="w-6 h-6 bg-[#e0aaff] text-[#10002b] text-[10px] font-black flex items-center justify-center">
            2
          </span>
        </button>

        {/* Account / Auth */}
        <button 
          onClick={onOpenAuth}
          className="flex items-center justify-between w-full p-4 bg-white/5 hover:bg-white/10 border border-white/10 transition-all group mt-2"
        >
          <div className="flex items-center space-x-3">
            <User size={18} className="text-white group-hover:text-[#e0aaff] transition-colors" />
            <span className="text-xs uppercase tracking-widest text-white font-bold">Sign In</span>
          </div>
        </button>
      </div>

    </div>
  );
};

export default Sidebar;
