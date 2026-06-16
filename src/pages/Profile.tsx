import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Mail, Phone, MapPin, Save, LogOut, Package, Settings } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import toast from 'react-hot-toast';

export default function Profile() {
  const { user, isAuthenticated, updateProfile, logout } = useAuth();
  const { isDark } = useTheme();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    address: user?.address || '',
  });

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <p className="text-6xl mb-4">🔐</p>
          <h2 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-navy'}`}>Login Required</h2>
          <Link to="/login" className="px-6 py-3 rounded-xl bg-electric text-white font-semibold">Login</Link>
        </div>
      </div>
    );
  }

  const handleSave = () => {
    updateProfile(form);
    setEditing(false);
    toast.success('Profile updated!');
  };

  const inputClass = `w-full px-4 py-3 rounded-xl text-sm outline-none transition-colors ${isDark ? 'bg-white/5 border border-white/10 text-white focus:border-electric' : 'bg-gray-50 border border-gray-200 text-gray-900 focus:border-electric'}`;

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {/* Profile Header */}
          <div className={`p-8 rounded-3xl mb-6 ${isDark ? 'glass' : 'bg-white border border-gray-200'}`}>
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-electric to-emerald flex items-center justify-center text-white text-4xl font-bold">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div className="text-center sm:text-left flex-1">
                <h1 className={`text-2xl font-display font-bold ${isDark ? 'text-white' : 'text-navy'}`}>{user.name}</h1>
                <p className="text-gray-400 text-sm">{user.email}</p>
                {user.isAdmin && (
                  <span className="inline-block mt-2 px-3 py-1 rounded-lg bg-electric/10 text-electric text-xs font-semibold">Admin</span>
                )}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setEditing(!editing)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${isDark ? 'bg-white/5 text-gray-300 hover:bg-white/10' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                >
                  <Settings size={16} className="inline mr-1" /> Edit
                </button>
                <button
                  onClick={() => { logout(); navigate('/'); }}
                  className="px-4 py-2 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition-colors"
                >
                  <LogOut size={16} className="inline mr-1" /> Logout
                </button>
              </div>
            </div>
          </div>

          {/* Profile Info */}
          <div className={`p-8 rounded-3xl mb-6 ${isDark ? 'glass' : 'bg-white border border-gray-200'}`}>
            <h2 className={`text-lg font-semibold mb-6 ${isDark ? 'text-white' : 'text-navy'}`}>Profile Information</h2>
            
            <div className="space-y-4">
              <div>
                <label className={`text-sm font-medium mb-1.5 block ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                  <User size={14} className="inline mr-1" /> Full Name
                </label>
                {editing ? (
                  <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className={inputClass} />
                ) : (
                  <p className={`text-sm ${isDark ? 'text-white' : 'text-navy'}`}>{user.name}</p>
                )}
              </div>
              <div>
                <label className={`text-sm font-medium mb-1.5 block ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                  <Mail size={14} className="inline mr-1" /> Email
                </label>
                <p className={`text-sm ${isDark ? 'text-white' : 'text-navy'}`}>{user.email}</p>
              </div>
              <div>
                <label className={`text-sm font-medium mb-1.5 block ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                  <Phone size={14} className="inline mr-1" /> Phone
                </label>
                {editing ? (
                  <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className={inputClass} placeholder="Enter phone number" />
                ) : (
                  <p className={`text-sm ${isDark ? 'text-white' : 'text-navy'}`}>{user.phone || 'Not provided'}</p>
                )}
              </div>
              <div>
                <label className={`text-sm font-medium mb-1.5 block ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                  <MapPin size={14} className="inline mr-1" /> Address
                </label>
                {editing ? (
                  <textarea value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} className={`${inputClass} resize-none`} rows={3} placeholder="Enter your address" />
                ) : (
                  <p className={`text-sm ${isDark ? 'text-white' : 'text-navy'}`}>{user.address || 'Not provided'}</p>
                )}
              </div>
            </div>

            {editing && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSave}
                className="mt-6 flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-electric to-electric-dark text-white font-semibold"
              >
                <Save size={18} /> Save Changes
              </motion.button>
            )}
          </div>

          {/* Quick Links */}
          <div className="grid sm:grid-cols-2 gap-4">
            <Link to="/orders" className={`p-6 rounded-2xl flex items-center gap-4 transition-all hover:-translate-y-1 ${isDark ? 'glass hover:border-electric/30' : 'bg-white border border-gray-200 hover:border-electric'}`}>
              <Package size={24} className="text-electric" />
              <div>
                <p className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-navy'}`}>My Orders</p>
                <p className="text-xs text-gray-400">Track and manage your orders</p>
              </div>
            </Link>
            {user.isAdmin && (
              <Link to="/admin" className={`p-6 rounded-2xl flex items-center gap-4 transition-all hover:-translate-y-1 ${isDark ? 'glass hover:border-emerald/30' : 'bg-white border border-gray-200 hover:border-emerald'}`}>
                <Settings size={24} className="text-emerald" />
                <div>
                  <p className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-navy'}`}>Admin Panel</p>
                  <p className="text-xs text-gray-400">Manage products and orders</p>
                </div>
              </Link>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
