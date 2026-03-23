import React, { useState, useEffect } from 'react';
import { ShoppingCart } from 'lucide-react';
import toast from 'react-hot-toast';

interface Order {
  _id: string;
  buyerName: string;
  buyerEmail: string;
  totalAmount: number;
  status: string;
  createdAt: string;
  items: Array<{ name: string; quantity: number }>;
}

const OrderHistory: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/orders');
      if (res.ok) {
        const data = await res.json();
        setOrders(data);
      }
    } catch (error) {
      console.error('Failed to fetch orders', error);
      toast.error('Failed to load orders.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    try {
      const res = await fetch(`http://localhost:5000/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        toast.success('Order status updated');
        fetchOrders();
      }
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-[#282c3f] flex items-center">
            <ShoppingCart className="mr-3 text-[#7b2cbf]" /> Purchase History
          </h2>
          <p className="text-gray-500 text-sm mt-1">Track all customer orders and manage fulfillment status.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100 text-xs uppercase tracking-wider text-gray-500 font-bold">
                <th className="p-4 rounded-tl-xl">Order ID & Date</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Items Summary</th>
                <th className="p-4">Total Amount</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-gray-500">Loading orders...</td>
                </tr>
              ) : orders.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-gray-500">No recent orders.</td>
                </tr>
              ) : (
                orders.map(order => (
                  <tr key={order._id} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4">
                      <p className="text-xs font-mono text-gray-400">{order._id}</p>
                      <p className="text-sm font-bold text-[#282c3f]">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </p>
                    </td>
                    <td className="p-4">
                      <p className="text-sm font-bold text-[#282c3f]">{order.buyerName}</p>
                      <p className="text-xs text-gray-500">{order.buyerEmail}</p>
                    </td>
                    <td className="p-4 text-xs text-gray-600">
                      {order.items.slice(0, 2).map((item, i) => (
                        <div key={i}>{item.quantity}x {item.name}</div>
                      ))}
                      {order.items.length > 2 && <div className="text-gray-400 font-bold">+{order.items.length - 2} more...</div>}
                    </td>
                    <td className="p-4 text-sm font-black text-[#282c3f]">
                      ₹{order.totalAmount.toLocaleString()}
                    </td>
                    <td className="p-4">
                       <select
                         value={order.status}
                         onChange={(e) => handleStatusChange(order._id, e.target.value)}
                         className={`text-xs font-bold px-2 py-1 rounded outline-none cursor-pointer ${
                           order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                           order.status === 'confirmed' ? 'bg-blue-100 text-blue-700' :
                           order.status === 'shipped' ? 'bg-purple-100 text-purple-700' :
                           order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                           'bg-red-100 text-red-700'
                         }`}
                       >
                         <option value="pending">Pending</option>
                         <option value="confirmed">Confirmed</option>
                         <option value="shipped">Shipped</option>
                         <option value="delivered">Delivered</option>
                         <option value="cancelled">Cancelled</option>
                       </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default OrderHistory;
