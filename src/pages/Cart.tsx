import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, Tag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import toast from 'react-hot-toast';

export default function Cart() {
  const { items, updateQuantity, removeFromCart, clearCart, getSubtotal, getDiscount, getDelivery, getTotal, cartCount } = useCart();
  const { isAuthenticated } = useAuth();
  const { isDark } = useTheme();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="text-8xl mb-6">🛒</div>
          <h2 className={`text-2xl font-display font-bold mb-3 ${isDark ? 'text-white' : 'text-navy'}`}>Your cart is empty</h2>
          <p className="text-gray-400 mb-8">Looks like you haven't added anything to your cart yet.</p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-electric to-electric-dark text-white font-semibold hover:shadow-lg hover:shadow-electric/25 transition-all"
          >
            <ShoppingBag size={18} /> Start Shopping
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className={`text-3xl font-display font-bold ${isDark ? 'text-white' : 'text-navy'}`}>Shopping Cart</h1>
              <p className="text-gray-400 mt-1">{cartCount} item{cartCount !== 1 ? 's' : ''} in cart</p>
            </div>
            <button
              onClick={() => { clearCart(); toast.success('Cart cleared'); }}
              className="text-sm text-red-400 hover:text-red-300 font-medium"
            >
              Clear Cart
            </button>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart items */}
            <div className="lg:col-span-2 space-y-4">
              <AnimatePresence>
                {items.map(item => (
                  <motion.div
                    key={item.product.id}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20, height: 0 }}
                    className={`flex gap-4 p-4 rounded-2xl ${isDark ? 'glass' : 'bg-white border border-gray-200'}`}
                  >
                    <Link to={`/product/${item.product.id}`} className="shrink-0">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-24 h-24 sm:w-32 sm:h-32 object-cover rounded-xl"
                      />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <Link to={`/product/${item.product.id}`} className={`font-semibold text-sm sm:text-base hover:text-electric transition-colors ${isDark ? 'text-white' : 'text-navy'}`}>
                        {item.product.name}
                      </Link>
                      <p className="text-xs text-electric capitalize mt-1">{item.product.category.replace('-', ' ')}</p>
                      
                      <div className="flex items-center gap-2 mt-2">
                        <span className={`font-bold ${isDark ? 'text-white' : 'text-navy'}`}>₹{item.product.price.toLocaleString()}</span>
                        {item.product.discount > 0 && (
                          <span className="text-sm text-gray-500 line-through">₹{item.product.originalPrice.toLocaleString()}</span>
                        )}
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className={`flex items-center rounded-lg overflow-hidden ${isDark ? 'bg-white/5 border border-white/10' : 'bg-gray-100 border border-gray-200'}`}>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="p-2 hover:bg-white/10 transition-colors"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="px-4 text-sm font-semibold">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="p-2 hover:bg-white/10 transition-colors"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <button
                          onClick={() => { removeFromCart(item.product.id); toast.success('Item removed'); }}
                          className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              <Link to="/products" className="inline-flex items-center gap-2 text-sm text-electric hover:text-electric-dark mt-4">
                <ArrowLeft size={16} /> Continue Shopping
              </Link>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className={`p-6 rounded-2xl sticky top-24 ${isDark ? 'glass' : 'bg-white border border-gray-200'}`}>
                <h3 className={`text-lg font-semibold mb-6 ${isDark ? 'text-white' : 'text-navy'}`}>Order Summary</h3>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Subtotal</span>
                    <span className={isDark ? 'text-white' : 'text-navy'}>₹{getSubtotal().toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Discount</span>
                    <span className="text-emerald">-₹{getDiscount().toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Delivery</span>
                    <span className={`${getDelivery() === 0 ? 'text-emerald' : isDark ? 'text-white' : 'text-navy'}`}>
                      {getDelivery() === 0 ? 'FREE' : `₹${getDelivery()}`}
                    </span>
                  </div>
                  <div className={`border-t pt-3 ${isDark ? 'border-white/10' : 'border-gray-200'}`}>
                    <div className="flex justify-between">
                      <span className={`font-semibold ${isDark ? 'text-white' : 'text-navy'}`}>Total</span>
                      <span className={`text-xl font-bold ${isDark ? 'text-white' : 'text-navy'}`}>₹{getTotal().toLocaleString()}</span>
                    </div>
                    <p className="text-xs text-emerald mt-1">You save ₹{getDiscount().toLocaleString()}</p>
                  </div>
                </div>

                {/* Coupon */}
                <div className={`flex gap-2 mb-6`}>
                  <div className={`flex-1 flex items-center gap-2 px-3 py-2.5 rounded-xl ${isDark ? 'bg-white/5 border border-white/10' : 'bg-gray-50 border border-gray-200'}`}>
                    <Tag size={14} className="text-gray-400" />
                    <input
                      type="text"
                      placeholder="Coupon code"
                      className={`bg-transparent outline-none text-sm flex-1 ${isDark ? 'text-white' : 'text-gray-900'}`}
                    />
                  </div>
                  <button className="px-4 py-2.5 rounded-xl bg-electric/10 text-electric text-sm font-medium hover:bg-electric/20 transition-colors">
                    Apply
                  </button>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    if (!isAuthenticated) {
                      toast.error('Please login to checkout');
                      navigate('/login');
                      return;
                    }
                    navigate('/checkout');
                  }}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-electric to-electric-dark text-white font-semibold hover:shadow-lg hover:shadow-electric/25 transition-all"
                >
                  Proceed to Checkout
                </motion.button>

                <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-400">
                  <span>🔒</span> Secure checkout powered by SSL encryption
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
