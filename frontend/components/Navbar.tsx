import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, User, Heart, ShoppingBag } from 'lucide-react';
import { COLORS } from '../constants';
import { useCart } from './CartContext';

interface NavbarProps {
  onNavigateAuth: () => void;
  user?: any;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigateAuth, user }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  
  // Use try/catch or optional chaining in case Navbar is used outside CartProvider (e.g. in some isolated test or route)
  // However, we plan to wrap the entire App in CartProvider, so it should be fine.
  const cartContext = useCart();
  const cartCount = cartContext?.getCartItemsCount() || 0;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'HOME', key: 'home' },
    { name: 'MEN', key: 'men' },
    { name: 'WOMEN', key: 'women' },
    { name: 'BULK ORDERS', key: 'bulk-orders' },
  ];

  // Hover menu lists based on text file data
  const megaMenuData: Record<string, { title: string, items: string[] }[]> = {
    men: [
      {
        title: 'Men',
        items: ['White Shirt', 'Coloured Shirt', 'Dhotis']
      }
    ],
    women: [
      {
        title: 'Women',
        items: [
          'Sarees', 
          'Chudidhar / Salwar (material)', 
          'Chudidhar / Salwar (ready made)', 
          'Kurti', 
          'Tops', 
          'Leggings', 
          'Lehenga', 
          'Half Saree', 
          'Patiala Suit', 
          'Nighties'
        ]
      }
    ],
    'bulk-orders': [
      {
        title: 'Bulk Orders',
        items: ['Traditional Pure Cotton Dhotis', 'WHITE SHIRTS', 'Towels', 'Bedsheets']
      }
    ]
  };
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 w-full z-[100] transition-colors duration-300 ${
        isScrolled || activeMenu ? 'bg-white shadow-md' : 'bg-white/95'
      }`}
      onMouseLeave={() => setActiveMenu(null)}
    >
      <div className="max-w-[1600px] mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div className="flex-shrink-0 flex items-center mr-12 cursor-pointer group">
          <span className="text-xl lg:text-2xl font-black tracking-widest uppercase bg-gradient-to-r from-pink-600 to-orange-500 bg-clip-text text-transparent group-hover:from-orange-500 group-hover:to-pink-600 transition-all duration-500 font-serif">
            J S TEXTILES
          </span>
        </div>
        {/* Navigation Links */}
        <nav className="hidden lg:flex items-center h-full">
          {navLinks.map((link) => (
            <div
              key={link.key}
              className="h-full flex items-center relative"
              onMouseEnter={() => setActiveMenu(link.key)}
            >
              <a
                href={link.key === 'home' ? '/' : (link.key === 'bulk-orders' ? '/bulk-orders' : `#${link.key}`)}
                className={`relative px-4 text-[13px] font-bold tracking-wider text-[#282c3f] hover:text-[#ff3f6c] transition-colors h-full flex items-center ${
                  activeMenu === link.key ? 'border-b-4 border-[#ff3f6c]' : 'border-b-4 border-transparent'
                }`}
              >
                {link.name}
              </a>

              {/* Mega Menu Dropdown */}
              <AnimatePresence>
                {activeMenu === link.key && megaMenuData[link.key] && (
                  <motion.div
                    initial={{ opacity: 0, scaleY: 0.95, y: -5 }}
                    animate={{ opacity: 1, scaleY: 1, y: 0 }}
                    exit={{ opacity: 0, scaleY: 0.95, y: -5 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 w-max bg-white border-t border-gray-100 shadow-[0_10px_40px_rgba(0,0,0,0.08)] rounded-b-2xl origin-top z-40"
                  >
                    <div className="py-6 px-8 flex justify-center">
                      <div className="flex gap-x-16">
                        {megaMenuData[link.key].map((section, idx) => (
                          <div key={idx} className="flex flex-col min-w-[150px]">
                            <h3 className="font-bold text-[14px] tracking-wider mb-4 text-[#ff3f6c] uppercase border-b border-gray-100 pb-2">
                              {section.title}
                            </h3>
                            <ul className="space-y-3">
                              {section.items.map((item, i) => (
                                <li key={i}>
                                  <a 
                                    href={link.key === 'bulk-orders' ? '/bulk-orders' : `/category/${item.toLowerCase().replace(/[\s/()]+/g, '-')}`}
                                    className="text-[13px] text-gray-600 hover:text-[#ff3f6c] hover:font-bold transition-all relative group flex items-center"
                                  >
                                    <span className="w-0 group-hover:w-2 transition-all duration-300 overflow-hidden text-[#ff3f6c] inline-block">›</span>
                                    <span className="group-hover:ml-1 transition-all duration-300">{item}</span>
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>

        {/* Search Bar */}
        <div className="flex-1 max-w-xl mx-8 hidden lg:block">
          <div className="relative flex items-center w-full h-10 bg-[#f5f5f6] rounded border border-transparent focus-within:border-gray-200 focus-within:bg-white transition-all">
            <div className="pl-4 pr-3 text-gray-500">
              <Search size={16} />
            </div>
            <input
              type="text"
              placeholder="Search for products, brands and more"
              className="w-full h-full bg-transparent text-sm outline-none placeholder-gray-500 text-[#282c3f]"
            />
          </div>
        </div>

        {/* Action Icons */}
        <div className="flex items-center space-x-6">
          <button 
            onClick={onNavigateAuth}
            className="flex flex-col items-center justify-center group"
          >
            <User size={20} className="text-[#282c3f] group-hover:text-[#ff3f6c] transition-colors" />
            <span className="text-[11px] font-semibold text-[#282c3f] mt-1 group-hover:text-[#ff3f6c] transition-colors">
              {user ? (user.firstName || 'Profile') : 'Profile'}
            </span>
          </button>
          
          <button className="flex flex-col items-center justify-center group relative">
            <Heart size={20} className="text-[#282c3f] group-hover:text-[#ff3f6c] transition-colors" />
            <span className="text-[11px] font-semibold text-[#282c3f] mt-1 group-hover:text-[#ff3f6c] transition-colors">Wishlist</span>
          </button>
          
        <a href="/cart" className="flex flex-col items-center justify-center group relative">
            <ShoppingBag size={20} className="text-[#282c3f] group-hover:text-[#ff3f6c] transition-colors" />
            <span className="text-[11px] font-semibold text-[#282c3f] mt-1 group-hover:text-[#ff3f6c] transition-colors">Bag</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-2 bg-[#ff3f6c] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {cartCount}
              </span>
            )}
          </a>
        </div>

      </div>


    </motion.header>
  );
};

export default Navbar;
