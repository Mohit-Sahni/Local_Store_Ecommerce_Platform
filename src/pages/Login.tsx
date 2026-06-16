import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Mail, Lock, Eye, EyeOff, LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import toast from 'react-hot-toast';

interface LoginForm {
  email: string;
  password: string;
}

export default function Login() {
  const { login } = useAuth();
  const { isDark } = useTheme();
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>();

  const onSubmit = async (data: LoginForm) => {
    setLoading(true);
    try {
      const success = await login(data.email, data.password);
      if (success) {
        toast.success('Welcome back!');
        navigate('/');
      } else {
        toast.error('Invalid credentials');
      }
    } catch {
      toast.error('Login failed');
    }
    setLoading(false);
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
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-electric to-emerald flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
              VM
            </div>
            <h1 className={`text-2xl font-display font-bold ${isDark ? 'text-white' : 'text-navy'}`}>Welcome Back</h1>
            <p className="text-gray-400 text-sm mt-1">Login to your Varanasi Mart account</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <div className="relative">
                <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' } })}
                  type="email"
                  placeholder="Email address"
                  className={inputClass}
                />
              </div>
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <div className="relative">
                <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  {...register('password', { required: 'Password is required', minLength: { value: 4, message: 'Min 4 characters' } })}
                  type={showPass ? 'text' : 'password'}
                  placeholder="Password"
                  className={inputClass}
                />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>}
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded accent-electric" />
                <span className="text-sm text-gray-400">Remember me</span>
              </label>
              <Link to="/forgot-password" className="text-sm text-electric hover:underline">Forgot Password?</Link>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-electric to-electric-dark text-white font-semibold hover:shadow-lg hover:shadow-electric/25 transition-all disabled:opacity-50"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <LogIn size={18} /> Login
                </>
              )}
            </motion.button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-400">
              Don't have an account?{' '}
              <Link to="/register" className="text-electric hover:underline font-medium">Register</Link>
            </p>
          </div>

          {/* Demo credentials */}
          <div className={`mt-6 p-4 rounded-xl ${isDark ? 'bg-white/5' : 'bg-blue-50'}`}>
            <p className="text-xs text-gray-400 mb-2">Demo: Enter any email and password to login</p>
            <p className="text-xs text-gray-400">Admin: admin@varanasimart.com</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
