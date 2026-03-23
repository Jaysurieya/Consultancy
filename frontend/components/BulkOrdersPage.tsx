import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, ChevronDown, Check, Truck, ShieldCheck, Mail } from 'lucide-react';
import toast from 'react-hot-toast';
import Navbar from './Navbar';
import Footer from './Footer';
import { useCart } from './CartContext';

interface BulkProduct {
  _id: string;
  name: string;
  description: string;
  image: string;
  moq: number;
  tiers?: { min: number; max: number; price: number }[];
  inStock: boolean;
  price: number;
}

const BulkOrdersPage: React.FC = () => {
  const { addToCart } = useCart();
  const [bulkProducts, setBulkProducts] = useState<BulkProduct[]>([]);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchBulkProducts = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/products');
        if (res.ok) {
          const allProducts = await res.json();
          const bulk = allProducts.filter((p: any) => p.isBulk);
          setBulkProducts(bulk);
          
          const initialQuantities: Record<string, number> = {};
          bulk.forEach((p: any) => {
            initialQuantities[p._id] = p.moq;
          });
          setQuantities(initialQuantities);
        }
      } catch (error) {
        console.error('Failed to fetch bulk products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchBulkProducts();
  }, []);

  const handleQuantityChange = (id: string, value: string, moq: number) => {
    const num = parseInt(value);
    if (isNaN(num)) return;
    setQuantities(prev => ({ ...prev, [id]: Math.max(moq, num) }));
  };

  const calculateCurrentPrice = (productId: string) => {
    const product = bulkProducts.find(p => p._id === productId);
    if (!product) return 0;
    
    const currentQ = quantities[productId] || product.moq;
    const applicableTier = product.tiers?.find(t => currentQ >= t.min && currentQ <= t.max);
    
    return applicableTier ? applicableTier.price : (product.tiers && product.tiers.length > 0 ? product.tiers[product.tiers.length - 1].price : product.price);
  };

  const handleAddBulkToCart = (product: BulkProduct) => {
    const productId = product._id;
    const quantity = quantities[productId] || product.moq;
    const price = calculateCurrentPrice(productId);
    
    addToCart({
      id: productId,
      name: `[BULK] ${product.name}`,
      price: price,
      quantity: quantity,
      image: product.image
    });
    
    toast.success(`${quantity} x ${product.name} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col pt-20">
      <Navbar onNavigateAuth={() => window.location.href = '/'} />

      {/* Hero Section */}
      <div className="bg-[#10002b] text-white py-16">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="max-w-2xl text-white mb-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black font-serif tracking-widest mb-6 leading-tight">
              WHOLESALE <span className="text-[#a5b4fc]">EXCELLENCE</span>
            </h1>
            <p className="text-lg text-gray-300 tracking-wide font-light max-w-xl border-l-[3px] border-[#a5b4fc] pl-6 py-2 bg-gradient-to-r from-[#a5b4fc]/10 to-transparent">
            Partner with J S TEXTILES for premium textiles at wholesale prices. 
            Quality and reliability for your business needs.
            </p>
          </div>
          <div className="flex flex-wrap gap-6">
            <div className="flex items-center text-sm font-medium">
                <div className="w-8 h-8 rounded-full bg-[#7b2cbf] flex items-center justify-center mr-3">
                  <ShieldCheck size={16} />
                </div>
                Guaranteed Quality
              </div>
              <div className="flex items-center text-sm font-medium">
                <div className="w-8 h-8 rounded-full bg-[#7b2cbf] flex items-center justify-center mr-3">
                  <Truck size={16} />
                </div>
                Priority Logistics
              </div>
              <div className="flex items-center text-sm font-medium">
                <div className="w-8 h-8 rounded-full bg-[#7b2cbf] flex items-center justify-center mr-3">
                  <Mail size={16} />
                </div>
                Dedicated Support
              </div>
            </div>
          </div>
        </div>

      <main className="flex-1 max-w-[1400px] w-full mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-[#282c3f] tracking-wide serif">Bulk Catalog</h2>
          <div className="flex items-center border border-gray-300 rounded px-4 py-2 bg-white">
            <span className="text-sm text-gray-500 mr-2">Sort By:</span>
            <select className="bg-transparent text-sm font-medium outline-none">
              <option>Recommended</option>
              <option>Lowest MOQ</option>
              <option>Price: Low to High</option>
            </select>
            <ChevronDown size={14} className="ml-2 text-gray-500" />
          </div>
        </div>

        {/* B2B Table/List View */}
        <div className="flex flex-col gap-6">
          {bulkProducts.map((product, index) => {
            const currentQuantity = quantities[product._id] || product.moq;
            const currentPrice = calculateCurrentPrice(product._id);
            const total = currentPrice * currentQuantity;

            return (
              <motion.div 
                key={product._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col lg:flex-row gap-8"
              >
                {/* Product Image & Info */}
                <div className="flex gap-6 lg:w-2/5">
                  <div className="w-32 h-32 rounded-xl overflow-hidden flex-shrink-0 bg-gray-100">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <div className="text-xs font-bold text-[#ff3f6c] bg-[#ff3f6c]/10 w-max px-2 py-1 rounded mb-2">
                      MOQ: {product.moq} Units
                    </div>
                    <h3 className="text-xl font-bold text-[#282c3f] mb-2">{product.name}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed mb-4">{product.description}</p>
                    <div className="flex items-center text-xs text-green-600 font-bold">
                      <Check size={14} className="mr-1" /> Ready to dispatch
                    </div>
                  </div>
                </div>

                {/* Tier Pricing Grid */}
                <div className="lg:w-1/4 flex flex-col justify-center border-y lg:border-y-0 lg:border-l border-gray-100 py-4 lg:py-0 lg:pl-8">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Volume Pricing (₹/Unit)</h4>
                  <div className="space-y-2">
                    {product.tiers.map((tier, i) => (
                      <div 
                        key={i} 
                        className={`flex justify-between text-sm ${currentQuantity >= tier.min && currentQuantity <= tier.max ? 'font-bold text-[#7b2cbf] bg-[#7b2cbf]/5 px-2 py-1 -mx-2 rounded' : 'text-gray-600'}`}
                      >
                        <span>{tier.min}{tier.max === 9999 ? '+' : ` - ${tier.max}`} Units</span>
                        <span>₹{tier.price}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Area */}
                <div className="lg:w-1/3 flex flex-col justify-center lg:items-end border-t lg:border-t-0 lg:border-l border-gray-100 pt-6 lg:pt-0 lg:pl-8">
                  <div className="w-full max-w-xs flex flex-col gap-4">
                    <div>
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-2">Order Quantity</label>
                      <div className="flex items-center border border-gray-300 rounded overflow-hidden">
                        <button 
                          onClick={() => handleQuantityChange(product._id, String(currentQuantity - 10), product.moq)}
                          className="px-4 py-2 bg-gray-50 hover:bg-gray-100 transition-colors border-r border-gray-300"
                        >-10</button>
                        <input 
                          type="number"
                          value={currentQuantity}
                          onChange={(e) => handleQuantityChange(product._id, e.target.value, product.moq)}
                          className="w-full text-center font-bold text-[#282c3f] outline-none"
                          min={product.moq}
                        />
                        <button 
                          onClick={() => handleQuantityChange(product._id, String(currentQuantity + 10), product.moq)}
                          className="px-4 py-2 bg-gray-50 hover:bg-gray-100 transition-colors border-l border-gray-300"
                        >+10</button>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-end mt-2">
                      <div className="flex flex-col">
                        <span className="text-xs text-gray-500">Subtotal</span>
                        <span className="text-xl font-black text-[#282c3f]">₹{total.toLocaleString()}</span>
                      </div>
                      <button 
                        onClick={() => handleAddBulkToCart(product)}
                        className="bg-[#10002b] hover:bg-[#7b2cbf] text-white px-6 py-3 rounded font-bold text-sm transition-colors flex items-center shadow-lg hover:shadow-[#7b2cbf]/30"
                      >
                        <ShoppingBag size={16} className="mr-2" /> ADD TO CART
                      </button>
                    </div>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Bulk Query Form Banner */}
        <div className="mt-16 bg-gradient-to-r from-[#10002b] to-[#7b2cbf] rounded-3xl p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between shadow-xl">
           <div className="mb-6 md:mb-0 md:w-1/2">
             <h3 className="text-2xl md:text-3xl font-bold font-serif mb-2">Need a Custom Quote?</h3>
             <p className="text-white/80">Looking for quantities above 10,000 units or custom manufacturing? Our B2B experts are ready to assist you.</p>
           </div>
           <button className="bg-white text-[#10002b] px-8 py-4 rounded-xl font-black tracking-widest text-sm hover:bg-[#e0aaff] transition-colors w-full md:w-auto text-center border-2 border-white">
             CONTACT SOURCING TEAM
           </button>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BulkOrdersPage;
