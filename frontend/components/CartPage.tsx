import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from './CartContext';
import Navbar from './Navbar';
import Footer from './Footer';

const CartPage: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, getCartTotal } = useCart();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col pt-20">
      <Navbar onNavigateAuth={() => window.location.href = '/'} />

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Cart Items List */}
          <div className="w-full md:w-2/3">
            <div className="flex items-center space-x-4 mb-8">
              <button 
                onClick={() => window.history.back()}
                className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-gray-600 hover:text-[#ff3f6c] transition-colors"
              >
                <ArrowLeft size={20} />
              </button>
              <h1 className="text-3xl font-bold text-[#282c3f] tracking-wide serif">
                Shopping Bag
              </h1>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16">
                  <div className="w-40 h-40 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                    <ShoppingBag size={64} className="text-gray-300" />
                  </div>
                  <h3 className="text-xl font-bold text-[#282c3f] mb-2">Hey, it feels so light!</h3>
                  <p className="text-gray-500 mb-8">There is nothing in your bag. Let's add some items.</p>
                  <button 
                    onClick={() => window.location.href = '/'}
                    className="border border-[#ff3f6c] text-[#ff3f6c] font-bold py-3 px-8 rounded flex items-center gap-2 hover:bg-[#ff3f6c]/5 transition-colors"
                  >
                    ADD ITEMS FROM WISHLIST
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-6">
                  <AnimatePresence>
                    {cart.map((item) => (
                      <motion.div 
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="flex flex-col sm:flex-row gap-6 p-4 border border-gray-100 rounded-xl relative group"
                      >
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={20} />
                        </button>
                        
                        <div className="w-24 h-32 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                          {item.image ? (
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">No Image</div>
                          )}
                        </div>

                        <div className="flex flex-col flex-1 pl-2">
                          <h3 className="font-bold text-[#282c3f] text-lg pr-8">{item.name}</h3>
                          <p className="text-sm text-gray-500 mb-4">Premium Textile</p>
                          
                          <div className="mt-auto flex items-center justify-between">
                            <div className="flex items-center border border-gray-300 rounded overflow-hidden">
                              <button 
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="px-3 py-1 bg-gray-50 hover:bg-gray-100 transition-colors"
                              >-</button>
                              <div className="px-4 py-1 font-semibold text-sm border-x border-gray-300">{item.quantity}</div>
                              <button 
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="px-3 py-1 bg-gray-50 hover:bg-gray-100 transition-colors"
                              >+</button>
                            </div>
                            
                            <div className="text-lg font-bold text-[#282c3f]">
                              ₹{item.price * item.quantity}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          {cart.length > 0 && (
            <div className="w-full md:w-1/3">
              <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-28">
                <h3 className="font-bold text-[#282c3f] mb-6 uppercase text-sm tracking-wider">Price Details ({cart.reduce((acc, item) => acc + item.quantity, 0)} Items)</h3>
                
                <div className="space-y-4 text-sm text-[#282c3f]">
                  <div className="flex justify-between">
                    <span>Total MRP</span>
                    <span>₹{getCartTotal()}</span>
                  </div>
                  <div className="flex justify-between text-green-600">
                    <span>Discount on MRP</span>
                    <span>-₹0</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Platform Fee</span>
                    <span className="text-green-600 font-bold">FREE</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-4">
                    <span>Shipping Fee</span>
                    <span className="text-green-600 font-bold">FREE</span>
                  </div>
                  
                  <div className="flex justify-between font-bold text-lg pt-2 border-t border-gray-100">
                    <span>Total Amount</span>
                    <span>₹{getCartTotal()}</span>
                  </div>
                </div>

                <button className="w-full mt-8 bg-[#ff3f6c] hover:bg-[#ff3f6c]/90 text-white py-4 rounded font-bold tracking-widest text-sm transition-colors shadow-lg shadow-[#ff3f6c]/30">
                  PLACE ORDER
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CartPage;
