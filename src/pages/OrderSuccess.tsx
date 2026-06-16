import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, Package, ArrowRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function OrderSuccess() {
  const { orderId } = useParams<{ orderId: string }>();
  const { isDark } = useTheme();

  return (
    <div className="min-h-screen pt-24 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`max-w-md w-full p-8 rounded-3xl text-center ${isDark ? 'glass' : 'bg-white border border-gray-200'}`}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
        >
          <CheckCircle2 size={80} className="text-emerald mx-auto mb-6" />
        </motion.div>

        <h1 className={`text-2xl font-display font-bold mb-3 ${isDark ? 'text-white' : 'text-navy'}`}>
          Order Placed Successfully! 🎉
        </h1>
        <p className="text-gray-400 mb-2">Thank you for shopping with Varanasi Mart</p>

        <div className={`my-6 p-4 rounded-xl ${isDark ? 'bg-white/5' : 'bg-blue-50'}`}>
          <p className="text-sm text-gray-400">Order ID</p>
          <p className={`text-lg font-bold font-mono ${isDark ? 'text-white' : 'text-navy'}`}>{orderId}</p>
        </div>

        <p className={`text-sm mb-8 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
          We'll send you an order confirmation email with tracking details soon.
        </p>

        <div className="space-y-3">
          <Link
            to="/orders"
            className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-electric to-electric-dark text-white font-semibold hover:shadow-lg hover:shadow-electric/25 transition-all"
          >
            <Package size={18} /> Track Order
          </Link>
          <Link
            to="/products"
            className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold transition-colors ${isDark ? 'glass text-white hover:bg-white/10' : 'bg-gray-100 text-navy hover:bg-gray-200'}`}
          >
            Continue Shopping <ArrowRight size={18} />
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
