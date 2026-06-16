import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, ShoppingCart, Heart, Eye } from 'lucide-react';
import type { Product } from '../data/products';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import toast from 'react-hot-toast';

interface Props {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: Props) {
  const { addToCart } = useCart();
  const { isDark } = useTheme();
  const [liked, setLiked] = useState(false);
  const [imgError, setImgError] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current || window.innerWidth < 768) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * -8, y: x * 8 });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast.success(`${product.name} added to cart!`, {
      style: {
        background: isDark ? '#1E293B' : '#fff',
        color: isDark ? '#F8FAFC' : '#0B1120',
        border: '1px solid rgba(37, 99, 235, 0.3)',
      },
      iconTheme: { primary: '#2563EB', secondary: '#fff' },
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Link to={`/product/${product.id}`} className="block group">
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className={`rounded-2xl overflow-hidden transition-all duration-300 group-hover:shadow-2xl ${
            isDark
              ? 'glass group-hover:shadow-electric/10 group-hover:border-electric/30'
              : 'bg-white border border-gray-200 group-hover:shadow-blue-100/80 group-hover:border-blue-200'
          }`}
          style={{
            transform: `perspective(600px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${tilt.x || tilt.y ? 1.02 : 1})`,
            transition: 'transform 0.15s ease-out, box-shadow 0.3s',
          }}
        >
          {/* Image */}
          <div className="relative aspect-[4/3] overflow-hidden">
            {!imgError ? (
              <img
                src={product.images[0]}
                alt={product.name}
                loading="lazy"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
            ) : (
              <div
                className={`w-full h-full flex items-center justify-center text-5xl ${
                  isDark ? 'bg-navy-lighter' : 'bg-gray-100'
                }`}
              >
                📦
              </div>
            )}

            {/* Discount badge */}
            {product.discount > 0 && (
              <div className="absolute top-3 left-3 bg-gradient-to-r from-red-500 to-pink-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-lg">
                {product.discount}% OFF
              </div>
            )}

            {/* Stock badge */}
            {product.stock < 10 && product.stock > 0 && (
              <div className="absolute top-3 right-3 bg-amber-500/90 backdrop-blur-sm text-white text-[10px] font-semibold px-2 py-1 rounded-lg">
                Only {product.stock} left
              </div>
            )}
            {product.stock === 0 && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center backdrop-blur-[2px]">
                <span className="bg-red-500 text-white px-4 py-2 rounded-lg font-bold text-sm">
                  Out of Stock
                </span>
              </div>
            )}

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4 gap-2">
              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleAddToCart}
                className="bg-electric hover:bg-electric-dark text-white p-2.5 rounded-xl shadow-lg shadow-electric/30"
                title="Add to Cart"
              >
                <ShoppingCart size={18} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setLiked(!liked);
                  toast.success(liked ? 'Removed from wishlist' : 'Added to wishlist', {
                    icon: liked ? '💔' : '❤️',
                    style: { background: isDark ? '#1E293B' : '#fff', color: isDark ? '#F8FAFC' : '#0B1120' },
                  });
                }}
                className={`p-2.5 rounded-xl shadow-lg ${
                  liked ? 'bg-red-500 text-white shadow-red-500/30' : 'bg-white/90 text-gray-700 hover:bg-white'
                }`}
                title="Wishlist"
              >
                <Heart size={18} fill={liked ? 'white' : 'none'} />
              </motion.button>
              <Link
                to={`/product/${product.id}`}
                onClick={(e) => e.stopPropagation()}
                className="bg-white/90 text-gray-700 p-2.5 rounded-xl shadow-lg hover:bg-white"
                title="View Details"
              >
                <Eye size={18} />
              </Link>
            </div>
          </div>

          {/* Content */}
          <div className="p-4">
            <p
              className="text-[10px] font-semibold uppercase tracking-widest mb-1 text-electric"
            >
              {product.category.replace('-', ' ')}
            </p>
            <h3
              className={`font-semibold text-sm mb-2 line-clamp-2 group-hover:text-electric transition-colors leading-snug ${
                isDark ? 'text-white' : 'text-navy'
              }`}
            >
              {product.name}
            </h3>

            {/* Rating */}
            <div className="flex items-center gap-1.5 mb-3">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={12}
                    className={
                      i < Math.floor(product.rating)
                        ? 'text-amber-400 fill-amber-400'
                        : isDark
                        ? 'text-gray-600'
                        : 'text-gray-300'
                    }
                  />
                ))}
              </div>
              <span className={`text-[11px] ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                ({product.reviewCount})
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-2">
              <span className={`text-lg font-bold ${isDark ? 'text-white' : 'text-navy'}`}>
                ₹{product.price.toLocaleString()}
              </span>
              {product.discount > 0 && (
                <span className={`text-xs line-through ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                  ₹{product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
