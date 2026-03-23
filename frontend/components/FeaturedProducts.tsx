
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PRODUCTS } from '../constants';
import { ShoppingCart, Eye } from 'lucide-react';

const FeaturedProducts: React.FC = () => {
  const [allProducts, setAllProducts] = useState(PRODUCTS);

  useEffect(() => {
    const loadAllProducts = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/products');
        if (res.ok) {
          const backendProducts = await res.json();
          setAllProducts(backendProducts);
        } else {
          setAllProducts(PRODUCTS);
        }
      } catch (error) {
        setAllProducts(PRODUCTS);
      }
    };

    loadAllProducts();
    const interval = setInterval(loadAllProducts, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-40 bg-[#10002b] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#7b2cbf]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#e0aaff]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-24">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-[#e0aaff] uppercase tracking-[0.8em] text-xs font-black"
          >
            ACTIVE SPECTRA
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl serif text-white mt-6"
          >
            Tactile Fragments
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {allProducts.map((product: any, i: number) => (
            <ProductCard key={product._id || product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ProductCard: React.FC<{ product: any; index: number }> = ({ product, index }) => {
  const productId = product._id || product.id;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15 }}
      className="group relative"
    >
      <div className="relative aspect-square mb-8 overflow-hidden bg-[#240046] border border-white/5 transition-all duration-700 group-hover:border-[#e0aaff]/30 shadow-2xl">
        <motion.img
          whileHover={{ scale: 1.1, filter: "brightness(1.1) contrast(1.1)" }}
          transition={{ duration: 1.5 }}
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover mix-blend-screen opacity-80 group-hover:opacity-100"
        />

        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
          <div className="absolute inset-0 bg-[#10002b]/60 backdrop-blur-[6px]" />
          <div className="flex space-x-6 relative z-10">
            <motion.button 
              whileHover={{ scale: 1.1, backgroundColor: '#e0aaff', color: '#10002b' }}
              whileTap={{ scale: 0.9 }}
              className="w-14 h-14 bg-white/10 text-white rounded-none flex items-center justify-center transition-all border border-white/20"
            >
              <ShoppingCart size={22} />
            </motion.button>
            <motion.a 
              href={`/product/${productId}`}
              whileHover={{ scale: 1.1, backgroundColor: '#7b2cbf', color: 'white' }}
              whileTap={{ scale: 0.9 }}
              className="w-14 h-14 bg-[#e0aaff] text-[#10002b] rounded-none flex items-center justify-center transition-all shadow-[0_0_20px_#e0aaff]"
            >
              <Eye size={22} />
            </motion.a>
          </div>
        </div>

        <div className="absolute top-6 left-6 bg-[#e0aaff] text-[#10002b] px-4 py-1 text-[10px] font-black uppercase tracking-widest shadow-xl">
          {product.category}
        </div>
      </div>

      <div className="text-left px-2">
        <a href={`/product/${productId}`} className="block">
          <h3 className="text-xl serif text-white mb-2 group-hover:text-[#e0aaff] transition-colors duration-300">{product.name}</h3>
        </a>
        <p className="text-sm text-[#e0aaff] mb-4 font-black tracking-widest">₹{product.price}.00</p>
        <div className="flex space-x-3">
          {['#e0aaff', '#7b2cbf', '#FFFFFF'].map((color, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ scale: 1.5, borderColor: '#e0aaff' }}
              className="w-4 h-4 rounded-none border border-white/20 cursor-pointer shadow-lg"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default FeaturedProducts;
