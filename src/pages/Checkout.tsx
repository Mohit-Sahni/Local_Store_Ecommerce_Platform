import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { CreditCard, Banknote, Smartphone, ChevronRight, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import type { ShippingAddress } from '../data/products';
import toast from 'react-hot-toast';

export default function Checkout() {
  const { items, getSubtotal, getDiscount, getDelivery, getTotal, placeOrder } = useCart();
  const { user } = useAuth();
  const { isDark } = useTheme();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [step, setStep] = useState(1);

  const { register, handleSubmit, formState: { errors } } = useForm<ShippingAddress>({
    defaultValues: {
      fullName: user?.name || '',
      phone: user?.phone || '',
      address: user?.address || '',
      city: 'Varanasi',
      state: 'Uttar Pradesh',
      pincode: '',
    },
  });

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <p className="text-6xl mb-4">🛒</p>
          <h2 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-navy'}`}>Your cart is empty</h2>
          <Link to="/products" className="text-electric hover:underline">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  const onSubmit = (data: ShippingAddress) => {
    if (step === 1) {
      setStep(2);
      return;
    }
    const orderId = placeOrder(data, paymentMethod);
    toast.success('Order placed successfully!');
    navigate(`/order-success/${orderId}`);
  };

  const inputClass = `w-full px-4 py-3 rounded-xl text-sm outline-none transition-colors ${isDark ? 'bg-white/5 border border-white/10 text-white focus:border-electric' : 'bg-gray-50 border border-gray-200 text-gray-900 focus:border-electric'}`;
  const labelClass = `block text-sm font-medium mb-1.5 ${isDark ? 'text-gray-300' : 'text-gray-700'}`;

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-8">
          <Link to="/cart" className="hover:text-electric">Cart</Link>
          <ChevronRight size={14} />
          <span className={step >= 1 ? (isDark ? 'text-white' : 'text-navy') : ''}>Shipping</span>
          <ChevronRight size={14} />
          <span className={step >= 2 ? (isDark ? 'text-white' : 'text-navy') : ''}>Payment</span>
        </div>

        {/* Progress */}
        <div className="flex gap-2 mb-10">
          {[1, 2].map(s => (
            <div key={s} className={`flex-1 h-1.5 rounded-full transition-colors ${s <= step ? 'bg-electric' : isDark ? 'bg-white/10' : 'bg-gray-200'}`} />
          ))}
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              {step === 1 ? (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`p-6 md:p-8 rounded-2xl ${isDark ? 'glass' : 'bg-white border border-gray-200'}`}
                >
                  <h2 className={`text-xl font-semibold mb-6 ${isDark ? 'text-white' : 'text-navy'}`}>Shipping Address</h2>
                  
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>Full Name *</label>
                      <input {...register('fullName', { required: 'Name is required' })} className={inputClass} placeholder="Enter full name" />
                      {errors.fullName && <p className="text-red-400 text-xs mt-1">{errors.fullName.message}</p>}
                    </div>
                    <div>
                      <label className={labelClass}>Phone Number *</label>
                      <input {...register('phone', { required: 'Phone is required', pattern: { value: /^[0-9]{10}$/, message: 'Enter valid 10-digit number' } })} className={inputClass} placeholder="Enter phone number" />
                      {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone.message}</p>}
                    </div>
                    <div className="sm:col-span-2">
                      <label className={labelClass}>Address *</label>
                      <textarea {...register('address', { required: 'Address is required' })} className={`${inputClass} resize-none`} rows={3} placeholder="House No., Street, Locality" />
                      {errors.address && <p className="text-red-400 text-xs mt-1">{errors.address.message}</p>}
                    </div>
                    <div>
                      <label className={labelClass}>City *</label>
                      <input {...register('city', { required: 'City is required' })} className={inputClass} placeholder="City" />
                    </div>
                    <div>
                      <label className={labelClass}>State *</label>
                      <input {...register('state', { required: 'State is required' })} className={inputClass} placeholder="State" />
                    </div>
                    <div>
                      <label className={labelClass}>PIN Code *</label>
                      <input {...register('pincode', { required: 'PIN code is required', pattern: { value: /^[0-9]{6}$/, message: 'Enter valid 6-digit PIN' } })} className={inputClass} placeholder="6-digit PIN code" />
                      {errors.pincode && <p className="text-red-400 text-xs mt-1">{errors.pincode.message}</p>}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`p-6 md:p-8 rounded-2xl ${isDark ? 'glass' : 'bg-white border border-gray-200'}`}
                >
                  <h2 className={`text-xl font-semibold mb-6 ${isDark ? 'text-white' : 'text-navy'}`}>Payment Method</h2>
                  
                  <div className="space-y-3">
                    {[
                      { id: 'cod', label: 'Cash on Delivery', desc: 'Pay when your order arrives', icon: Banknote },
                      { id: 'upi', label: 'UPI Payment', desc: 'Google Pay, PhonePe, Paytm', icon: Smartphone },
                      { id: 'card', label: 'Credit/Debit Card', desc: 'Visa, Mastercard, RuPay', icon: CreditCard },
                    ].map(method => (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setPaymentMethod(method.id)}
                        className={`w-full flex items-center gap-4 p-4 rounded-xl text-left transition-all ${paymentMethod === method.id
                          ? 'bg-electric/10 border-2 border-electric'
                          : isDark ? 'bg-white/5 border-2 border-white/10 hover:border-white/20' : 'bg-gray-50 border-2 border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <method.icon size={24} className={paymentMethod === method.id ? 'text-electric' : 'text-gray-400'} />
                        <div>
                          <p className={`font-medium text-sm ${isDark ? 'text-white' : 'text-navy'}`}>{method.label}</p>
                          <p className="text-xs text-gray-400">{method.desc}</p>
                        </div>
                        <div className={`ml-auto w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === method.id ? 'border-electric' : 'border-gray-400'}`}>
                          {paymentMethod === method.id && <div className="w-2.5 h-2.5 rounded-full bg-electric" />}
                        </div>
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-sm text-electric hover:underline mt-6"
                  >
                    ← Back to Shipping
                  </button>
                </motion.div>
              )}
            </div>

            {/* Order Summary */}
            <div>
              <div className={`p-6 rounded-2xl sticky top-24 ${isDark ? 'glass' : 'bg-white border border-gray-200'}`}>
                <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-navy'}`}>Order Summary</h3>

                <div className="space-y-3 mb-4 max-h-60 overflow-y-auto hide-scrollbar">
                  {items.map(item => (
                    <div key={item.product.id} className="flex gap-3">
                      <img src={item.product.images[0]} alt="" className="w-14 h-14 rounded-lg object-cover" />
                      <div className="flex-1 min-w-0">
                        <p className={`text-xs font-medium truncate ${isDark ? 'text-white' : 'text-navy'}`}>{item.product.name}</p>
                        <p className="text-xs text-gray-400">Qty: {item.quantity}</p>
                        <p className="text-xs font-bold text-electric">₹{(item.product.price * item.quantity).toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className={`border-t pt-4 space-y-2 ${isDark ? 'border-white/10' : 'border-gray-200'}`}>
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
                    <span className={getDelivery() === 0 ? 'text-emerald' : ''}>{getDelivery() === 0 ? 'FREE' : `₹${getDelivery()}`}</span>
                  </div>
                  <div className={`border-t pt-3 ${isDark ? 'border-white/10' : 'border-gray-200'}`}>
                    <div className="flex justify-between">
                      <span className={`font-semibold ${isDark ? 'text-white' : 'text-navy'}`}>Total</span>
                      <span className={`text-xl font-bold ${isDark ? 'text-white' : 'text-navy'}`}>₹{getTotal().toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-electric to-electric-dark text-white font-semibold hover:shadow-lg hover:shadow-electric/25 transition-all mt-6"
                >
                  {step === 1 ? 'Continue to Payment' : 'Place Order'}
                </motion.button>

                <div className="mt-3 flex items-center justify-center gap-2 text-xs text-gray-400">
                  <ShieldCheck size={14} /> 100% Secure & Encrypted
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
