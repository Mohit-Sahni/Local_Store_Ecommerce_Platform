import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Globe, Heart, Share2 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Footer() {
  const { isDark } = useTheme();

  return (
    <footer className={`mt-20 border-t ${isDark ? 'border-white/10 bg-navy/80' : 'border-gray-200 bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-electric to-emerald flex items-center justify-center text-white font-bold">
                VM
              </div>
              <span className={`font-display font-bold text-xl ${isDark ? 'text-white' : 'text-navy'}`}>
                Varanasi Mart
              </span>
            </div>
            <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              Your trusted local store, now online. Bringing the best of Varanasi to your doorstep with quality products and authentic craftsmanship.
            </p>
            <div className="flex gap-3">
              {[Globe, Heart, Share2].map((Icon, i) => (
                <a key={i} href="#" className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${isDark ? 'bg-white/5 text-gray-400 hover:bg-electric hover:text-white' : 'bg-gray-100 text-gray-400 hover:bg-electric hover:text-white'}`}>
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className={`font-semibold mb-4 ${isDark ? 'text-white' : 'text-navy'}`}>Quick Links</h3>
            <div className="space-y-2">
              {[['Home', '/'], ['Products', '/products'], ['Contact', '/contact'], ['My Orders', '/orders']].map(([name, path]) => (
                <Link key={name} to={path} className={`block text-sm transition-colors ${isDark ? 'text-gray-400 hover:text-electric' : 'text-gray-500 hover:text-electric'}`}>
                  {name}
                </Link>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className={`font-semibold mb-4 ${isDark ? 'text-white' : 'text-navy'}`}>Categories</h3>
            <div className="space-y-2">
              {['Electronics', 'Fashion', 'Groceries', 'Home Essentials', 'Accessories'].map(cat => (
                <Link key={cat} to={`/products?category=${cat.toLowerCase().replace(' ', '-')}`} className={`block text-sm transition-colors ${isDark ? 'text-gray-400 hover:text-electric' : 'text-gray-500 hover:text-electric'}`}>
                  {cat}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className={`font-semibold mb-4 ${isDark ? 'text-white' : 'text-navy'}`}>Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-electric mt-0.5 shrink-0" />
                <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                  Dashashwamedh Ghat Road, Varanasi, UP 221001
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-electric shrink-0" />
                <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-electric shrink-0" />
                <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>hello@varanasimart.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className={`mt-10 pt-6 border-t text-center text-sm ${isDark ? 'border-white/10 text-gray-500' : 'border-gray-200 text-gray-400'}`}>
          © {new Date().getFullYear()} Varanasi Mart. All rights reserved. Made with ❤️ in Varanasi
        </div>
      </div>
    </footer>
  );
}
