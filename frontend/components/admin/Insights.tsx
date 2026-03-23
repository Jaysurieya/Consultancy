import React, { useState, useEffect } from 'react';
import { TrendingUp, Package, Users, DollarSign, ShoppingCart } from 'lucide-react';

const Insights: React.FC = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    recentOrders: 0
  });

  useEffect(() => {
    // In a real app, this would be a single /api/stats endpoint.
    // Here we'll just fetch all orders and products to aggregate basic stats.
    const fetchStats = async () => {
      try {
        const [ordersRes, productsRes] = await Promise.all([
          fetch('http://localhost:5000/api/orders'),
          fetch('http://localhost:5000/api/products')
        ]);
        
        if (ordersRes.ok && productsRes.ok) {
          const orders = await ordersRes.json();
          const products = await productsRes.json();
          
          const revenue = orders.reduce((sum: number, order: any) => sum + (order.totalAmount || 0), 0);
          
          setStats({
            totalProducts: products.length,
            totalOrders: orders.length,
            totalRevenue: revenue,
            recentOrders: orders.filter((o: any) => o.status === 'pending').length
          });
        }
      } catch (error) {
        console.error("Failed to load stats", error);
      }
    };
    
    fetchStats();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#282c3f]">Dashboard Insights</h2>
        <p className="text-gray-500 text-sm mt-1">Overview of your store's performance.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 bg-gradient-to-tr from-[#10002b] to-[#7b2cbf] lg:grid-cols-4 gap-6 p-6 rounded-3xl shadow-xl">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 text-white">
           <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mb-4">
             <DollarSign size={20} />
           </div>
           <p className="text-xs text-white/70 uppercase tracking-widest font-bold mb-1">Total Revenue</p>
           <h3 className="text-3xl font-black">₹{stats.totalRevenue.toLocaleString()}</h3>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 text-white">
           <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mb-4">
             <ShoppingCart size={20} />
           </div>
           <p className="text-xs text-white/70 uppercase tracking-widest font-bold mb-1">Total Orders</p>
           <h3 className="text-3xl font-black">{stats.totalOrders}</h3>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 text-white">
           <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mb-4">
             <Package size={20} />
           </div>
           <p className="text-xs text-white/70 uppercase tracking-widest font-bold mb-1">Products Listed</p>
           <h3 className="text-3xl font-black">{stats.totalProducts}</h3>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 text-white relative overflow-hidden">
           <div className="absolute -right-4 -bottom-4 opacity-50">
             <TrendingUp size={100} />
           </div>
           <div className="w-10 h-10 rounded-full bg-yellow-400/20 text-yellow-300 flex items-center justify-center mb-4 relative z-10">
             <ShoppingCart size={20} />
           </div>
           <p className="text-xs text-white/70 uppercase tracking-widest font-bold mb-1 relative z-10">Pending Orders</p>
           <h3 className="text-3xl font-black relative z-10">{stats.recentOrders}</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100 min-h-[300px] flex items-center justify-center">
            <p className="text-gray-400 text-sm font-bold flex flex-col items-center">
               <TrendingUp size={48} className="text-gray-200 mb-4" />
               Revenue Analytics Chart Placeholder
            </p>
         </div>
         <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 min-h-[300px]">
            <h3 className="font-bold text-[#282c3f] mb-4">Recent Activity</h3>
            <div className="space-y-4">
               {/* Static placeholder activity stream */}
               <div className="flex items-start text-sm">
                 <div className="w-2 h-2 rounded-full bg-green-500 mt-1.5 mr-3"></div>
                 <div>
                   <p className="text-[#282c3f]">Order #xyz123 marked as <strong>Shipped</strong></p>
                   <p className="text-xs text-gray-500">2 hours ago</p>
                 </div>
               </div>
               <div className="flex items-start text-sm">
                 <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 mr-3"></div>
                 <div>
                   <p className="text-[#282c3f]">New product <strong>Obsidian Drape</strong> added</p>
                   <p className="text-xs text-gray-500">5 hours ago</p>
                 </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

// Re-import missing icon for the component
import { ShoppingCart as MdiCart } from 'lucide-react';
export default Insights;
