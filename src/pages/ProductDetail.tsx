import { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, ShoppingCart, Zap, Minus, Plus, Heart, Share2, ChevronRight, Package, Truck, Shield } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import toast from 'react-hot-toast';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isDark } = useTheme();
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState<'specs' | 'reviews'>('specs');
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });

  const product = products.find(p => p.id === id);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <p className="text-6xl mb-4">😕</p>
          <h2 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-navy'}`}>Product not found</h2>
          <Link to="/products" className="text-electric hover:underline">← Back to Products</Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success(`${product.name} added to cart!`, {
      style: { background: isDark ? '#1E293B' : '#fff', color: isDark ? '#F8FAFC' : '#0B1120', border: '1px solid rgba(37,99,235,0.3)' },
      iconTheme: { primary: '#2563EB', secondary: '#fff' },
    });
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/cart');
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center gap-2 text-sm text-gray-400 mb-8"
        >
          <Link to="/" className="hover:text-electric">Home</Link>
          <ChevronRight size={14} />
          <Link to="/products" className="hover:text-electric">Products</Link>
          <ChevronRight size={14} />
          <Link to={`/products?category=${product.category}`} className="hover:text-electric capitalize">
            {product.category.replace('-', ' ')}
          </Link>
          <ChevronRight size={14} />
          <span className={isDark ? 'text-white' : 'text-navy'}>{product.name}</span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className={`rounded-2xl overflow-hidden mb-4 ${isDark ? 'glass' : 'bg-white border border-gray-200'}`}>
              <div className="aspect-square overflow-hidden">
                <img
                  src={product.images[activeImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-colors ${activeImage === i ? 'border-electric' : isDark ? 'border-white/10' : 'border-gray-200'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="mb-4">
              <span className="text-xs font-semibold text-electric uppercase tracking-wider">
                {product.category.replace('-', ' ')}
              </span>
            </div>

            <h1 className={`text-2xl md:text-3xl font-display font-bold mb-4 ${isDark ? 'text-white' : 'text-navy'}`}>
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} className={i < Math.floor(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-600'} />
                ))}
              </div>
              <span className={`text-sm font-medium ${isDark ? 'text-white' : 'text-navy'}`}>{product.rating}</span>
              <span className="text-sm text-gray-400">({product.reviewCount} reviews)</span>
            </div>

            {/* Price */}
            <div className={`p-4 rounded-xl mb-6 ${isDark ? 'bg-white/5' : 'bg-blue-50'}`}>
              <div className="flex items-baseline gap-3">
                <span className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-navy'}`}>
                  ₹{product.price.toLocaleString()}
                </span>
                {product.discount > 0 && (
                  <>
                    <span className="text-lg text-gray-500 line-through">₹{product.originalPrice.toLocaleString()}</span>
                    <span className="text-sm font-bold text-emerald bg-emerald/10 px-2 py-1 rounded-lg">
                      {product.discount}% OFF
                    </span>
                  </>
                )}
              </div>
              <p className="text-xs text-gray-400 mt-1">Inclusive of all taxes</p>
            </div>

            {/* Description */}
            <p className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              {product.description}
            </p>

            {/* Stock */}
            <div className="flex items-center gap-2 mb-6">
              <div className={`w-2 h-2 rounded-full ${product.stock > 0 ? 'bg-emerald' : 'bg-red-500'}`} />
              <span className={`text-sm font-medium ${product.stock > 0 ? 'text-emerald' : 'text-red-500'}`}>
                {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
              </span>
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-6">
              <span className={`text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Quantity:</span>
              <div className={`flex items-center rounded-xl overflow-hidden ${isDark ? 'bg-white/5 border border-white/10' : 'bg-gray-100 border border-gray-200'}`}>
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className={`p-3 transition-colors ${isDark ? 'hover:bg-white/10' : 'hover:bg-gray-200'}`}
                >
                  <Minus size={16} />
                </button>
                <span className={`px-6 text-sm font-semibold ${isDark ? 'text-white' : 'text-navy'}`}>{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className={`p-3 transition-colors ${isDark ? 'hover:bg-white/10' : 'hover:bg-gray-200'}`}
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 mb-8">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-electric to-electric-dark text-white font-semibold hover:shadow-lg hover:shadow-electric/25 transition-all disabled:opacity-50"
              >
                <ShoppingCart size={18} /> Add to Cart
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleBuyNow}
                disabled={product.stock === 0}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald to-emerald-dark text-white font-semibold hover:shadow-lg hover:shadow-emerald/25 transition-all disabled:opacity-50"
              >
                <Zap size={18} /> Buy Now
              </motion.button>
            </div>

            {/* Extra actions */}
            <div className="flex gap-4 mb-8">
              <button className={`flex items-center gap-2 text-sm ${isDark ? 'text-gray-400 hover:text-red-400' : 'text-gray-500 hover:text-red-500'}`}>
                <Heart size={16} /> Add to Wishlist
              </button>
              <button className={`flex items-center gap-2 text-sm ${isDark ? 'text-gray-400 hover:text-electric' : 'text-gray-500 hover:text-electric'}`}>
                <Share2 size={16} /> Share
              </button>
            </div>

            {/* Features */}
            <div className={`grid grid-cols-3 gap-3 p-4 rounded-xl ${isDark ? 'bg-white/5' : 'bg-gray-50'}`}>
              {[
                { icon: Truck, label: 'Free Delivery' },
                { icon: Shield, label: '1 Year Warranty' },
                { icon: Package, label: 'Easy Returns' },
              ].map(f => (
                <div key={f.label} className="text-center">
                  <f.icon size={20} className="mx-auto mb-1 text-electric" />
                  <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{f.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="mt-16">
          <div className="flex gap-1 mb-6">
            {(['specs', 'reviews'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 rounded-xl text-sm font-medium transition-colors capitalize ${activeTab === tab ? 'bg-electric text-white' : isDark ? 'bg-white/5 text-gray-400 hover:bg-white/10' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                {tab === 'specs' ? 'Specifications' : `Reviews (${product.reviewCount})`}
              </button>
            ))}
          </div>

          {activeTab === 'specs' ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`rounded-2xl overflow-hidden ${isDark ? 'glass' : 'bg-white border border-gray-200'}`}
            >
              {Object.entries(product.specs).map(([key, value], i) => (
                <div
                  key={key}
                  className={`flex px-6 py-4 ${i % 2 === 0 ? isDark ? 'bg-white/5' : 'bg-gray-50' : ''} ${i < Object.entries(product.specs).length - 1 ? isDark ? 'border-b border-white/5' : 'border-b border-gray-100' : ''}`}
                >
                  <span className={`w-1/3 text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{key}</span>
                  <span className={`flex-1 text-sm ${isDark ? 'text-white' : 'text-navy'}`}>{value}</span>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              {/* Add review form */}
              <div className={`p-6 rounded-2xl ${isDark ? 'glass' : 'bg-white border border-gray-200'}`}>
                <h3 className={`font-semibold mb-4 ${isDark ? 'text-white' : 'text-navy'}`}>Write a Review</h3>
                <div className="flex items-center gap-2 mb-4">
                  <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Rating:</span>
                  {[1, 2, 3, 4, 5].map(s => (
                    <button key={s} onClick={() => setNewReview({ ...newReview, rating: s })}>
                      <Star size={20} className={s <= newReview.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-600'} />
                    </button>
                  ))}
                </div>
                <textarea
                  value={newReview.comment}
                  onChange={e => setNewReview({ ...newReview, comment: e.target.value })}
                  placeholder="Share your experience..."
                  rows={3}
                  className={`w-full px-4 py-3 rounded-xl text-sm outline-none resize-none mb-3 ${isDark ? 'bg-white/5 border border-white/10 text-white' : 'bg-gray-50 border border-gray-200 text-gray-900'}`}
                />
                <button
                  onClick={() => {
                    toast.success('Review submitted!');
                    setNewReview({ rating: 5, comment: '' });
                  }}
                  className="px-6 py-2.5 rounded-xl bg-electric text-white text-sm font-medium hover:bg-electric-dark transition-colors"
                >
                  Submit Review
                </button>
              </div>

              {/* Reviews list */}
              {product.reviews.map(review => (
                <div key={review.id} className={`p-6 rounded-2xl ${isDark ? 'glass' : 'bg-white border border-gray-200'}`}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-electric to-emerald flex items-center justify-center text-white font-bold text-sm">
                        {review.userName.charAt(0)}
                      </div>
                      <div>
                        <p className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-navy'}`}>{review.userName}</p>
                        <p className="text-xs text-gray-400">{new Date(review.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                      </div>
                    </div>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} className={i < review.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-600'} />
                      ))}
                    </div>
                  </div>
                  <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{review.comment}</p>
                </div>
              ))}
            </motion.div>
          )}
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className={`text-2xl font-display font-bold mb-6 ${isDark ? 'text-white' : 'text-navy'}`}>
              Related Products
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {relatedProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
