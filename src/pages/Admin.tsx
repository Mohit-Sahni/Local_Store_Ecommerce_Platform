import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Package, Users, ShoppingBag, TrendingUp, Plus, Edit2, Trash2, Search, BarChart3 } from 'lucide-react';
import { products, categories } from '../data/products';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import toast from 'react-hot-toast';

export default function Admin() {
  const { user, isAuthenticated } = useAuth();
  const { orders } = useCart();
  const { isDark } = useTheme();
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders' | 'users'>('overview');
  const [searchQuery, setSearchQuery] = useState('');

  if (!isAuthenticated || !user?.isAdmin) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-6xl mb-4">🔐</p>
          <h2 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-navy'}`}>Admin Access Required</h2>
          <p className="text-gray-400 mb-6">Login with admin@varanasimart.com to access</p>
          <Link to="/login" className="px-6 py-3 rounded-xl bg-electric text-white font-semibold">Login as Admin</Link>
        </div>
      </div>
    );
  }

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = [
    { label: 'Total Products', value: products.length.toString(), icon: Package, color: 'text-electric', bg: 'bg-electric/10' },
    { label: 'Total Orders', value: orders.length.toString(), icon: ShoppingBag, color: 'text-emerald', bg: 'bg-emerald/10' },
    { label: 'Revenue', value: `₹${totalRevenue.toLocaleString()}`, icon: TrendingUp, color: 'text-amber-400', bg: 'bg-amber-400/10' },
    { label: 'Categories', value: categories.length.toString(), icon: BarChart3, color: 'text-purple-400', bg: 'bg-purple-400/10' },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className={`text-3xl font-display font-bold ${isDark ? 'text-white' : 'text-navy'}`}>Admin Dashboard</h1>
              <p className="text-gray-400 mt-1">Manage your store</p>
            </div>
            <button
              onClick={() => toast.success('Feature coming soon!')}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-electric to-electric-dark text-white text-sm font-medium"
            >
              <Plus size={16} /> Add Product
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`p-6 rounded-2xl ${isDark ? 'glass' : 'bg-white border border-gray-200'}`}
              >
                <div className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center mb-4`}>
                  <stat.icon size={24} className={stat.color} />
                </div>
                <p className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-navy'}`}>{stat.value}</p>
                <p className="text-sm text-gray-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-6 overflow-x-auto hide-scrollbar">
            {(['overview', 'products', 'orders', 'users'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap capitalize transition-colors ${activeTab === tab ? 'bg-electric text-white' : isDark ? 'bg-white/5 text-gray-400 hover:bg-white/10' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Content */}
          {activeTab === 'overview' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid lg:grid-cols-2 gap-6">
              <div className={`p-6 rounded-2xl ${isDark ? 'glass' : 'bg-white border border-gray-200'}`}>
                <h3 className={`font-semibold mb-4 ${isDark ? 'text-white' : 'text-navy'}`}>Recent Orders</h3>
                {orders.length === 0 ? (
                  <p className="text-sm text-gray-400">No orders yet</p>
                ) : (
                  <div className="space-y-3">
                    {orders.slice(0, 5).map(order => (
                      <div key={order.id} className={`flex items-center justify-between p-3 rounded-xl ${isDark ? 'bg-white/5' : 'bg-gray-50'}`}>
                        <div>
                          <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-navy'}`}>#{order.id}</p>
                          <p className="text-xs text-gray-400">{new Date(order.date).toLocaleDateString()}</p>
                        </div>
                        <div className="text-right">
                          <p className={`text-sm font-bold ${isDark ? 'text-white' : 'text-navy'}`}>₹{order.total.toLocaleString()}</p>
                          <p className={`text-xs ${order.status === 'Delivered' ? 'text-emerald' : 'text-amber-400'}`}>{order.status}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className={`p-6 rounded-2xl ${isDark ? 'glass' : 'bg-white border border-gray-200'}`}>
                <h3 className={`font-semibold mb-4 ${isDark ? 'text-white' : 'text-navy'}`}>Category Distribution</h3>
                <div className="space-y-3">
                  {categories.map(cat => {
                    const count = products.filter(p => p.category === cat.id).length;
                    const percent = (count / products.length) * 100;
                    return (
                      <div key={cat.id}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className={isDark ? 'text-gray-300' : 'text-gray-600'}>{cat.icon} {cat.name}</span>
                          <span className="text-gray-400">{count} products</span>
                        </div>
                        <div className={`h-2 rounded-full overflow-hidden ${isDark ? 'bg-white/10' : 'bg-gray-200'}`}>
                          <div className={`h-full rounded-full bg-gradient-to-r ${cat.color}`} style={{ width: `${percent}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'products' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className={`flex items-center gap-3 px-4 py-3 rounded-xl mb-6 ${isDark ? 'bg-white/5 border border-white/10' : 'bg-white border border-gray-200'}`}>
                <Search size={18} className="text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className={`bg-transparent outline-none flex-1 text-sm ${isDark ? 'text-white' : 'text-gray-900'}`}
                />
              </div>

              <div className={`rounded-2xl overflow-hidden ${isDark ? 'glass' : 'bg-white border border-gray-200'}`}>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className={isDark ? 'bg-white/5' : 'bg-gray-50'}>
                        <th className={`text-left px-6 py-4 text-xs font-semibold uppercase tracking-wider ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Product</th>
                        <th className={`text-left px-6 py-4 text-xs font-semibold uppercase tracking-wider ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Category</th>
                        <th className={`text-left px-6 py-4 text-xs font-semibold uppercase tracking-wider ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Price</th>
                        <th className={`text-left px-6 py-4 text-xs font-semibold uppercase tracking-wider ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Stock</th>
                        <th className={`text-left px-6 py-4 text-xs font-semibold uppercase tracking-wider ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Rating</th>
                        <th className={`text-right px-6 py-4 text-xs font-semibold uppercase tracking-wider ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map((p) => (
                        <tr key={p.id} className={`${isDark ? 'border-t border-white/5' : 'border-t border-gray-100'} ${isDark ? 'hover:bg-white/5' : 'hover:bg-gray-50'}`}>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <img src={p.images[0]} alt="" className="w-10 h-10 rounded-lg object-cover" />
                              <span className={`text-sm font-medium truncate max-w-[200px] ${isDark ? 'text-white' : 'text-navy'}`}>{p.name}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className="text-xs capitalize text-gray-400">{p.category.replace('-', ' ')}</span>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`text-sm font-medium ${isDark ? 'text-white' : 'text-navy'}`}>₹{p.price.toLocaleString()}</span>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`text-xs px-2 py-1 rounded-lg ${p.stock > 20 ? 'bg-emerald/10 text-emerald' : p.stock > 0 ? 'bg-amber-400/10 text-amber-400' : 'bg-red-500/10 text-red-500'}`}>
                              {p.stock}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span className="text-sm text-amber-400">★ {p.rating}</span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button onClick={() => toast.success('Edit feature coming soon!')} className="p-2 text-electric hover:bg-electric/10 rounded-lg transition-colors mr-1">
                              <Edit2 size={16} />
                            </button>
                            <button onClick={() => toast.success('Delete feature coming soon!')} className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
                              <Trash2 size={16} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'orders' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {orders.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-4xl mb-4">📦</p>
                  <p className="text-gray-400">No orders yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map(order => (
                    <div key={order.id} className={`p-6 rounded-2xl ${isDark ? 'glass' : 'bg-white border border-gray-200'}`}>
                      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                        <div>
                          <p className={`font-semibold ${isDark ? 'text-white' : 'text-navy'}`}>Order #{order.id}</p>
                          <p className="text-xs text-gray-400">{new Date(order.date).toLocaleString()}</p>
                        </div>
                        <select
                          defaultValue={order.status}
                          onChange={() => toast.success('Status update feature coming soon!')}
                          className={`px-3 py-1.5 rounded-lg text-xs outline-none ${isDark ? 'bg-white/5 border border-white/10 text-white' : 'bg-gray-50 border border-gray-200'}`}
                        >
                          {['Confirmed', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered'].map(s => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </div>
                      <div className="flex flex-wrap gap-4 text-sm">
                        <span className="text-gray-400">Items: {order.items.length}</span>
                        <span className={isDark ? 'text-white' : 'text-navy'}>Total: ₹{order.total.toLocaleString()}</span>
                        <span className="text-gray-400">{order.shippingAddress.city}, {order.shippingAddress.state}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'users' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className={`p-8 rounded-2xl text-center ${isDark ? 'glass' : 'bg-white border border-gray-200'}`}>
                <Users size={48} className="text-gray-400 mx-auto mb-4" />
                <h3 className={`font-semibold mb-2 ${isDark ? 'text-white' : 'text-navy'}`}>User Management</h3>
                <p className="text-sm text-gray-400">User data is stored locally. {JSON.parse(localStorage.getItem('vm_users') || '[]').length} registered users.</p>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
