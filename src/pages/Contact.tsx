import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, ChevronDown, MessageCircle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { faqs } from '../data/products';
import toast from 'react-hot-toast';

export default function Contact() {
  const { isDark } = useTheme();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Message sent! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const inputClass = `w-full px-4 py-3 rounded-xl text-sm outline-none transition-colors ${isDark ? 'bg-white/5 border border-white/10 text-white focus:border-electric placeholder:text-gray-500' : 'bg-gray-50 border border-gray-200 text-gray-900 focus:border-electric'}`;

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className={`text-4xl md:text-5xl font-display font-bold mb-4 ${isDark ? 'text-white' : 'text-navy'}`}>
            Get in <span className="text-gradient">Touch</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </motion.div>

        {/* Contact Info Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {[
            { icon: MapPin, title: 'Visit Us', info: 'Dashashwamedh Ghat Road, Varanasi, UP 221001', color: 'text-electric' },
            { icon: Phone, title: 'Call Us', info: '+91 98765 43210', color: 'text-emerald' },
            { icon: Mail, title: 'Email Us', info: 'hello@varanasimart.com', color: 'text-amber-400' },
            { icon: Clock, title: 'Working Hours', info: 'Mon-Sat: 9AM - 9PM', color: 'text-purple-400' },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`p-6 rounded-2xl text-center ${isDark ? 'glass' : 'bg-white border border-gray-200'}`}
            >
              <item.icon className={`mx-auto mb-3 ${item.color}`} size={28} />
              <h3 className={`font-semibold text-sm mb-2 ${isDark ? 'text-white' : 'text-navy'}`}>{item.title}</h3>
              <p className="text-xs text-gray-400">{item.info}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className={`p-8 rounded-3xl ${isDark ? 'glass' : 'bg-white border border-gray-200'}`}>
              <div className="flex items-center gap-3 mb-6">
                <MessageCircle size={24} className="text-electric" />
                <h2 className={`text-xl font-semibold ${isDark ? 'text-white' : 'text-navy'}`}>Send us a Message</h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    required
                    className={inputClass}
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    required
                    className={inputClass}
                  />
                </div>
                <input
                  type="text"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={e => setFormData({ ...formData, subject: e.target.value })}
                  required
                  className={inputClass}
                />
                <textarea
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={5}
                  className={`${inputClass} resize-none`}
                />
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-electric to-electric-dark text-white font-semibold hover:shadow-lg hover:shadow-electric/25 transition-all"
                >
                  <Send size={18} /> Send Message
                </motion.button>
              </form>
            </div>
          </motion.div>

          {/* FAQs */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2 className={`text-xl font-semibold mb-6 ${isDark ? 'text-white' : 'text-navy'}`}>
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  className={`rounded-2xl overflow-hidden ${isDark ? 'glass' : 'bg-white border border-gray-200'}`}
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between px-6 py-4 text-left"
                  >
                    <span className={`text-sm font-medium pr-4 ${isDark ? 'text-white' : 'text-navy'}`}>{faq.q}</span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-gray-400 transition-transform ${openFaq === i ? 'rotate-180' : ''}`}
                    />
                  </button>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className={`px-6 pb-4 text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
