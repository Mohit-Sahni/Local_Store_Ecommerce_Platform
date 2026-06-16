import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Package, CheckCircle2, Truck, MapPin } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const statusConfig = {
  'Confirmed': { icon: CheckCircle2, color: 'text-blue-400', bg: 'bg-blue-400', step: 1 },
  'Packed': { icon: Package, color: 'text-amber-400', bg: 'bg-amber-400', step: 2 },
  'Shipped': { icon: Truck, color: 'text-purple-400', bg: 'bg-purple-400', step: 3 },
  'Out for Delivery': { icon: MapPin, color: 'text-orange-400', bg: 'bg-orange-400', step: 4 },
  'Delivered': { icon: CheckCircle2, color: 'text-emerald', bg: 'bg-emerald', step: 5 },
};

export default function Orders() {
  const { orders } = useCart();
  const { isAuthenticated } = useAuth();
  const { isDark } = useTheme();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-6xl mb-4">🔐</p>
          <h2 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-navy'}`}>Login Required</h2>
          <p className="text-gray-400 mb-6">Please login to view your orders</p>
          <Link to="/login" className="px-6 py-3 rounded-xl bg-electric text-white font-semibold">Login</Link>
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <p className="text-8xl mb-6">📦</p>
          <h2 className={`text-2xl font-display font-bold mb-3 ${isDark ? 'text-white' : 'text-navy'}`}>No orders yet</h2>
          <p className="text-gray-400 mb-8">Start shopping to see your orders here</p>
          <Link to="/products" className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-electric to-electric-dark text-white font-semibold">
            Start Shopping
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className={`text-3xl font-display font-bold mb-2 ${isDark ? 'text-white' : 'text-navy'}`}>My Orders</h1>
          <p className="text-gray-400 mb-8">{orders.length} order{orders.length !== 1 ? 's' : ''} placed</p>

          <div className="space-y-6">
            {orders.map((order, index) => {
              const config = statusConfig[order.status];
              const StatusIcon = config.icon;

              return (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`rounded-2xl overflow-hidden ${isDark ? 'glass' : 'bg-white border border-gray-200'}`}
                >
                  {/* Header */}
                  <div className={`px-6 py-4 flex flex-wrap items-center justify-between gap-4 ${isDark ? 'bg-white/5' : 'bg-gray-50'}`}>
                    <div>
                      <p className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-navy'}`}>Order #{order.id}</p>
                      <p className="text-xs text-gray-400">
                        {new Date(order.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusIcon size={16} className={config.color} />
                      <span className={`text-sm font-medium ${config.color}`}>{order.status}</span>
                    </div>
                  </div>

                  {/* Progress */}
                  <div className="px-6 py-4">
                    <div className="flex items-center gap-1 mb-6">
                      {[1, 2, 3, 4, 5].map(s => (
                        <div
                          key={s}
                          className={`flex-1 h-1.5 rounded-full ${s <= config.step ? config.bg : isDark ? 'bg-white/10' : 'bg-gray-200'}`}
                        />
                      ))}
                    </div>

                    {/* Items */}
                    <div className="space-y-3">
                      {order.items.map(item => (
                        <div key={item.product.id} className="flex items-center gap-4">
                          <img src={item.product.images[0]} alt="" className="w-16 h-16 rounded-xl object-cover" />
                          <div className="flex-1 min-w-0">
                            <p className={`text-sm font-medium truncate ${isDark ? 'text-white' : 'text-navy'}`}>{item.product.name}</p>
                            <p className="text-xs text-gray-400">Qty: {item.quantity} × ₹{item.product.price.toLocaleString()}</p>
                          </div>
                          <p className={`text-sm font-bold ${isDark ? 'text-white' : 'text-navy'}`}>
                            ₹{(item.product.price * item.quantity).toLocaleString()}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Footer */}
                    <div className={`mt-4 pt-4 flex items-center justify-between border-t ${isDark ? 'border-white/10' : 'border-gray-100'}`}>
                      <div>
                        <span className="text-sm text-gray-400">Total: </span>
                        <span className={`text-lg font-bold ${isDark ? 'text-white' : 'text-navy'}`}>₹{order.total.toLocaleString()}</span>
                      </div>
                      <span className={`text-xs px-3 py-1 rounded-lg ${isDark ? 'bg-white/5 text-gray-400' : 'bg-gray-100 text-gray-500'}`}>
                        {order.paymentMethod === 'cod' ? 'Cash on Delivery' : order.paymentMethod === 'upi' ? 'UPI Payment' : 'Card Payment'}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
