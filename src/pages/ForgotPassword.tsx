import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import toast from 'react-hot-toast';

export default function ForgotPassword() {
  const { isDark } = useTheme();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSent(true);
      toast.success('Password reset link sent!');
    }
  };

  const inputClass = `w-full pl-11 pr-4 py-3 rounded-xl text-sm outline-none transition-colors ${isDark ? 'bg-white/5 border border-white/10 text-white focus:border-electric' : 'bg-gray-50 border border-gray-200 text-gray-900 focus:border-electric'}`;

  return (
    <div className="min-h-screen pt-24 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className={`p-8 rounded-3xl ${isDark ? 'glass-strong' : 'bg-white border border-gray-200 shadow-xl'}`}>
          {sent ? (
            <div className="text-center">
              <CheckCircle2 size={64} className="text-emerald mx-auto mb-4" />
              <h1 className={`text-2xl font-display font-bold mb-2 ${isDark ? 'text-white' : 'text-navy'}`}>Check Your Email</h1>
              <p className="text-gray-400 text-sm mb-6">We've sent a password reset link to {email}</p>
              <Link to="/login" className="text-electric hover:underline text-sm font-medium">← Back to Login</Link>
            </div>
          ) : (
            <>
              <div className="text-center mb-8">
                <h1 className={`text-2xl font-display font-bold ${isDark ? 'text-white' : 'text-navy'}`}>Forgot Password?</h1>
                <p className="text-gray-400 text-sm mt-1">Enter your email to reset your password</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                  <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="Email address"
                    required
                    className={inputClass}
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-electric to-electric-dark text-white font-semibold hover:shadow-lg hover:shadow-electric/25 transition-all"
                >
                  Send Reset Link
                </motion.button>
              </form>

              <div className="mt-6 text-center">
                <Link to="/login" className="inline-flex items-center gap-1 text-sm text-electric hover:underline">
                  <ArrowLeft size={14} /> Back to Login
                </Link>
              </div>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}
