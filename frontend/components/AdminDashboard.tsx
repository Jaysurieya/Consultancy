import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  Settings, 
  LogOut,
  ChevronRight
} from 'lucide-react';
import ProductManager from './admin/ProductManager';
import OrderHistory from './admin/OrderHistory';
import Insights from './admin/Insights';
import { auth } from '../firebase'; // Adjust path if needed
import { signOut } from 'firebase/auth';

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'insights' | 'products' | 'orders'>('insights');

  const handleLogout = async () => {
    try {
      await signOut(auth);
      window.location.href = '/'; 
    } catch (error) {
      console.error("Error logging out:", error);
      window.location.href = '/';
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex">
      
      {/* Sidebar */}
      <div className="w-64 bg-[#10002b] text-white flex flex-col shadow-2xl z-10 hidden md:flex">
        <div className="p-6">
          <h2 className="text-xl font-black font-serif tracking-widest text-[#e0aaff]">J S TEXTILES</h2>
          <p className="text-[#a5b4fc] text-xs font-bold tracking-wider uppercase mt-1">Admin Portal</p>
        </div>

        <nav className="flex-1 py-6 px-4 space-y-2">
          <button 
            onClick={() => setActiveTab('insights')}
            className={`w-full flex items-center px-4 py-3 rounded-xl transition-all ${activeTab === 'insights' ? 'bg-[#7b2cbf] text-white font-bold' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
          >
            <LayoutDashboard size={20} className="mr-3" />
            Insights
            {activeTab === 'insights' && <ChevronRight size={16} className="ml-auto" />}
          </button>
          
          <button 
            onClick={() => setActiveTab('products')}
            className={`w-full flex items-center px-4 py-3 rounded-xl transition-all ${activeTab === 'products' ? 'bg-[#7b2cbf] text-white font-bold' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
          >
            <Package size={20} className="mr-3" />
            Manage Products
            {activeTab === 'products' && <ChevronRight size={16} className="ml-auto" />}
          </button>

          <button 
            onClick={() => setActiveTab('orders')}
            className={`w-full flex items-center px-4 py-3 rounded-xl transition-all ${activeTab === 'orders' ? 'bg-[#7b2cbf] text-white font-bold' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
          >
            <ShoppingCart size={20} className="mr-3" />
            Purchase History
            {activeTab === 'orders' && <ChevronRight size={16} className="ml-auto" />}
          </button>
        </nav>

        <div className="p-4 border-t border-white/10">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center px-4 py-3 rounded-xl text-red-400 hover:bg-red-400/10 hover:text-red-300 transition-colors font-bold text-sm"
          >
            <LogOut size={20} className="mr-3" />
            Sign Out
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col max-h-screen overflow-hidden">
        {/* Mobile Header */}
        <div className="md:hidden bg-[#10002b] text-white p-4 flex justify-between items-center z-20 shadow-md">
           <h2 className="text-lg font-black font-serif tracking-widest text-[#e0aaff]">L&L ADMIN</h2>
           <select 
             value={activeTab} 
             onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setActiveTab(e.target.value as 'insights' | 'products' | 'orders')}
             className="bg-[#7b2cbf] text-white border-none rounded px-3 py-1 text-sm outline-none"
           >
             <option value="insights">Insights</option>
             <option value="products">Products</option>
             <option value="orders">Orders</option>
           </select>
        </div>

        {/* Dynamic Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 bg-gray-50/50">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            {activeTab === 'insights' && <Insights />}
            {activeTab === 'products' && <ProductManager />}
            {activeTab === 'orders' && <OrderHistory />}
          </motion.div>
        </div>
      </div>

    </div>
  );
};

export default AdminDashboard;
