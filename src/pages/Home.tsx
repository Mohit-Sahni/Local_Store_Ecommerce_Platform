import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Truck, Shield, Clock, Star, Sparkles, ChevronRight } from 'lucide-react';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';
import { useTheme } from '../context/ThemeContext';


export default function Home() {
  const { isDark } = useTheme();
  const featuredProducts = products.filter(p => p.rating >= 4.5).slice(0, 8);

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08 } },
  };

  return (
    <div className="min-h-screen">
      {/* ═══ HERO ═══ */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 px-4 sm:px-6 overflow-hidden">
        {/* Hero background — pure CSS gradient, no external image needed */}
        <div className="absolute inset-0 -z-1">
          <div className={`w-full h-full ${isDark
            ? 'bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(37,99,235,0.15),transparent_60%)]'
            : 'bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(37,99,235,0.08),transparent_60%)]'
          }`} />
        </div>

        <div className="max-w-7xl mx-auto relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-electric/10 border border-electric/20 mb-6"
              >
                <Sparkles size={14} className="text-electric" />
                <span className="text-sm text-electric font-medium">Your Local Store, Now Online</span>
              </motion.div>

              <h1 className={`text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-display font-bold leading-[1.1] mb-6 ${isDark ? 'text-white' : 'text-navy'}`}>
                Shop the Best of{' '}
                <span className="text-gradient">Varanasi</span>
                <br />
                From Your Home
              </h1>
              <p className={`text-base sm:text-lg mb-8 max-w-lg leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                Discover authentic Banarasi products, modern electronics, fresh groceries, and more — delivered to your doorstep with love from the holy city.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/products"
                  className="magnetic-btn inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-electric to-electric-dark text-white font-semibold hover:shadow-xl hover:shadow-electric/25 transition-all"
                >
                  Shop Now <ArrowRight size={18} />
                </Link>
                <Link
                  to="/products?category=fashion"
                  className={`magnetic-btn inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold transition-all ${isDark ? 'glass text-white hover:bg-white/10' : 'bg-white border border-gray-200 text-navy hover:bg-gray-50 shadow-sm'}`}
                >
                  Explore Fashion <ChevronRight size={18} />
                </Link>
              </div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex gap-8 mt-12"
              >
                {[
                  { value: '25+', label: 'Products' },
                  { value: '1000+', label: 'Happy Customers' },
                  { value: '4.7★', label: 'Avg Rating' },
                ].map(stat => (
                  <div key={stat.label}>
                    <p className={`text-2xl sm:text-3xl font-bold ${isDark ? 'text-white' : 'text-navy'}`}>{stat.value}</p>
                    <p className="text-xs sm:text-sm text-gray-400 mt-0.5">{stat.label}</p>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Hero product showcase */}
            <motion.div
              initial={{ opacity: 0, x: 50, y: 20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="hidden lg:block"
            >
              <div className="relative">
                {/* Glow behind card */}
                <div className="absolute -inset-6 bg-gradient-to-br from-electric/20 via-purple-500/10 to-emerald/15 rounded-[2rem] blur-3xl animate-pulse-glow" />
                <div className={`relative grid grid-cols-2 gap-4 p-6 rounded-[2rem] ${isDark ? 'glass-strong' : 'bg-white/80 backdrop-blur-xl border border-gray-200 shadow-xl'}`}>
                  {featuredProducts.slice(0, 4).map((p, i) => (
                    <Link key={p.id} to={`/product/${p.id}`} className="group">
                      <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ delay: 0.5 + i * 0.12 }}
                        className={`rounded-2xl overflow-hidden transition-all duration-300 group-hover:scale-[1.03] group-hover:shadow-lg ${isDark ? 'bg-white/[.04]' : 'bg-gray-50 group-hover:bg-white'}`}
                      >
                        <div className="aspect-square overflow-hidden">
                          <img
                            src={p.images[0]}
                            alt={p.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                            loading="lazy"
                          />
                        </div>
                        <div className="p-3">
                          <p className={`text-xs font-medium truncate ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{p.name}</p>
                          <div className="flex items-center justify-between mt-1">
                            <p className="text-sm font-bold text-electric">₹{p.price.toLocaleString()}</p>
                            <div className="flex items-center gap-0.5">
                              <Star size={10} className="text-amber-400 fill-amber-400" />
                              <span className="text-[10px] text-gray-400">{p.rating}</span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ FEATURES ═══ */}
      <section className="py-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {[
              { icon: Truck, title: 'Free Delivery', desc: 'Orders above ₹500', color: 'text-electric', glow: 'group-hover:shadow-electric/20' },
              { icon: Shield, title: 'Secure Payment', desc: '100% safe checkout', color: 'text-emerald', glow: 'group-hover:shadow-emerald/20' },
              { icon: Clock, title: 'Fast Shipping', desc: '1-2 days in Varanasi', color: 'text-amber-400', glow: 'group-hover:shadow-amber-400/20' },
              { icon: Star, title: 'Top Quality', desc: 'Curated products', color: 'text-purple-400', glow: 'group-hover:shadow-purple-400/20' },
            ].map((f) => (
              <motion.div
                key={f.title}
                variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
                className={`group p-5 sm:p-6 rounded-2xl text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${f.glow} ${isDark ? 'glass' : 'bg-white border border-gray-200'}`}
              >
                <div className={`w-12 h-12 mx-auto mb-3 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${isDark ? 'bg-white/5' : 'bg-gray-50'}`}>
                  <f.icon className={f.color} size={24} />
                </div>
                <h3 className={`font-semibold text-sm mb-1 ${isDark ? 'text-white' : 'text-navy'}`}>{f.title}</h3>
                <p className="text-xs text-gray-400">{f.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══ CATEGORIES ═══ */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className={`text-3xl md:text-4xl font-display font-bold mb-3 ${isDark ? 'text-white' : 'text-navy'}`}>
              Shop by Category
            </h2>
            <p className={`max-w-md mx-auto ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Browse our curated collection of quality products</p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Link
                  to={`/products?category=${cat.id}`}
                  className={`block p-6 rounded-2xl text-center group transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${isDark ? 'glass hover:border-electric/30 hover:shadow-electric/10' : 'bg-white border border-gray-200 hover:border-electric hover:shadow-blue-100/80'}`}
                >
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                    {cat.icon}
                  </div>
                  <h3 className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-navy'}`}>{cat.name}</h3>
                  <p className="text-xs text-gray-400 mt-1">
                    {products.filter(p => p.category === cat.id).length} Products
                  </p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FEATURED ═══ */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-end justify-between mb-10"
          >
            <div>
              <h2 className={`text-3xl md:text-4xl font-display font-bold mb-2 ${isDark ? 'text-white' : 'text-navy'}`}>
                Featured Products
              </h2>
              <p className={isDark ? 'text-gray-400' : 'text-gray-500'}>Top-rated products loved by our customers</p>
            </div>
            <Link to="/products" className="hidden sm:flex items-center gap-2 text-electric hover:text-electric-dark font-medium text-sm nav-link-animated">
              View All <ArrowRight size={16} />
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {featuredProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link to="/products" className="inline-flex items-center gap-2 text-electric font-medium text-sm">
              View All Products <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ VARANASI BANNER ═══ */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl overflow-hidden relative"
          >
            <img
              src="./images/varanasi-store.jpg"
              alt="Varanasi"
              className="w-full h-64 sm:h-80 md:h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/70 to-navy/40" />
            <div className="absolute inset-0 flex items-center p-8 md:p-14">
              <div className="max-w-lg">
                <span className="text-emerald font-semibold text-sm uppercase tracking-wider">Straight from Varanasi</span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white mt-2 mb-4 leading-tight">
                  Authentic Products from the Heart of India
                </h2>
                <p className="text-gray-300 text-sm sm:text-base mb-6 leading-relaxed">
                  From handwoven Banarasi silk to aromatic spices, every product carries the rich heritage and craftsmanship of Varanasi.
                </p>
                <Link
                  to="/products"
                  className="magnetic-btn inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-navy font-semibold hover:bg-gray-100 transition-colors shadow-lg"
                >
                  Explore Collection <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══ DEAL BANNER ═══ */}
      <section className="py-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className={`rounded-3xl overflow-hidden relative p-8 md:p-12 ${isDark ? 'bg-gradient-to-r from-electric/20 via-navy-light to-emerald/15 border border-electric/10' : 'bg-gradient-to-r from-blue-50 via-white to-emerald-50 border border-blue-100'}`}>
            <div className="absolute top-0 right-0 w-40 h-40 bg-electric/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-emerald font-semibold text-sm uppercase tracking-wider">🔥 Hot Deals</span>
              <h2 className={`text-2xl sm:text-3xl md:text-4xl font-display font-bold mt-2 mb-4 ${isDark ? 'text-white' : 'text-navy'}`}>
                Up to 50% Off on Electronics
              </h2>
              <p className={`max-w-lg mb-6 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                Grab premium earbuds, smartwatches, and more at unbeatable prices. Limited time offer!
              </p>
              <Link
                to="/products?category=electronics"
                className="magnetic-btn inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-emerald to-emerald-dark text-white font-semibold hover:shadow-lg hover:shadow-emerald/25 transition-all"
              >
                Shop Electronics <ArrowRight size={18} />
              </Link>
            </motion.div>

            <div className="grid grid-cols-4 gap-3 mt-8">
              {products.filter(p => p.category === 'electronics').slice(0, 4).map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link to={`/product/${p.id}`} className="block group">
                    <div className={`aspect-square rounded-xl overflow-hidden ${isDark ? 'ring-1 ring-white/5' : 'ring-1 ring-gray-200'}`}>
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        loading="lazy"
                      />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ TESTIMONIALS ═══ */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className={`text-3xl md:text-4xl font-display font-bold mb-3 ${isDark ? 'text-white' : 'text-navy'}`}>
              What Our Customers Say
            </h2>
            <p className={isDark ? 'text-gray-400' : 'text-gray-500'}>Trusted by thousands of happy customers across Varanasi</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Anita Sharma', text: 'Amazing quality Banarasi sarees! The silk is so soft and the zari work is exquisite. Fast delivery to my doorstep. Truly premium!', rating: 5, loc: 'Varanasi' },
              { name: 'Rajesh Gupta', text: 'Best electronics deals I\'ve found online. Got my smartwatch at 50% off with genuine warranty. Customer service is outstanding.', rating: 5, loc: 'Lucknow' },
              { name: 'Meera Singh', text: 'Fresh groceries delivered same day. The organic spices are so fragrant — exactly like buying from a local kirana store. Highly recommend!', rating: 4, loc: 'Varanasi' },
            ].map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${isDark ? 'glass hover:shadow-electric/10' : 'bg-white border border-gray-200 hover:shadow-blue-50'}`}
              >
                {/* Quote mark */}
                <div className="text-4xl text-electric/20 font-display leading-none mb-2">"</div>
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={14} className={j < t.rating ? 'text-amber-400 fill-amber-400' : isDark ? 'text-gray-600' : 'text-gray-300'} />
                  ))}
                </div>
                <p className={`text-sm mb-5 leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{t.text}</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-electric to-emerald flex items-center justify-center text-white font-bold text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-navy'}`}>{t.name}</p>
                    <p className="text-xs text-gray-400">Verified Buyer · {t.loc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ NEWSLETTER ═══ */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`p-8 md:p-12 rounded-3xl relative overflow-hidden ${isDark ? 'glass-strong' : 'bg-white border border-gray-200 shadow-xl'}`}
          >
            <div className="absolute top-0 left-0 w-40 h-40 bg-electric/10 rounded-full -translate-y-1/2 -translate-x-1/2 blur-3xl" />
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-emerald/10 rounded-full translate-y-1/2 translate-x-1/2 blur-3xl" />
            <div className="relative">
              <h2 className={`text-2xl md:text-3xl font-display font-bold mb-3 ${isDark ? 'text-white' : 'text-navy'}`}>
                Stay Updated
              </h2>
              <p className={`mb-6 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                Get exclusive deals, new arrivals, and special offers delivered to your inbox.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className={`flex-1 px-5 py-3.5 rounded-xl outline-none text-sm ${isDark ? 'bg-white/5 border border-white/10 text-white placeholder:text-gray-500 focus:border-electric' : 'bg-gray-50 border border-gray-200 text-gray-900 focus:border-electric'}`}
                />
                <button className="magnetic-btn px-6 py-3.5 rounded-xl bg-gradient-to-r from-electric to-electric-dark text-white font-semibold hover:shadow-lg hover:shadow-electric/25 transition-all text-sm whitespace-nowrap">
                  Subscribe
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
