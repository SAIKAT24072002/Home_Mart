import React from 'react';
import ProductCard from '../components/ProductCard';
import { Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const Home = ({ products, cart, toggleCart }) => {
  return (
    <div className="flex flex-col gap-16 pb-24">
      {/* Ultra-Premium Hero Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative overflow-hidden bg-slate-900 rounded-[2.5rem] mt-4 shadow-2xl shadow-indigo-900/20"
      >
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/80 to-transparent"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-indigo-500/20 via-transparent to-transparent"></div>
        
        <div className="relative z-10 px-8 py-20 md:py-32 md:px-20 max-w-4xl">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-white/10 border border-white/10 backdrop-blur-md text-white text-sm font-semibold tracking-wide"
          >
            <Sparkles size={16} className="text-indigo-400" />
            <span>Discover the Extraordinary</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl md:text-7xl font-black text-white mb-6 leading-[1.1] tracking-tight"
          >
            Curated Essentials for a <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">Modern Life</span>.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg md:text-2xl text-slate-300 mb-10 max-w-2xl leading-relaxed font-light"
          >
            Experience unparalleled quality and design. Shop our exclusive collection of handpicked premium products.
          </motion.p>
          
          <motion.a 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#products" 
            className="inline-flex items-center gap-3 bg-white text-slate-900 px-8 py-4 rounded-2xl font-bold hover:bg-slate-50 transition-colors shadow-[0_0_40px_rgb(255,255,255,0.2)]"
          >
            Explore Collection <ArrowRight size={20} />
          </motion.a>
        </div>
      </motion.section>

      {/* Products Section */}
      <section id="products" className="scroll-mt-32">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-4xl font-black text-slate-900 mb-3 tracking-tight">Trending Now</h2>
            <p className="text-lg text-slate-500 font-medium">The pieces everyone is talking about.</p>
          </div>
        </div>

        {products.length === 0 ? (
          /* High-End Loading Skeletons */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <div key={n} className="flex flex-col bg-white rounded-[2rem] overflow-hidden shadow-sm border border-slate-100 h-[460px] relative">
                <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent z-10"></div>
                <div className="h-72 bg-slate-100/80"></div>
                <div className="p-8 flex flex-col flex-grow">
                  <div className="h-6 bg-slate-100 rounded-md w-3/4 mb-4"></div>
                  <div className="h-4 bg-slate-50 rounded-md w-full mb-2"></div>
                  <div className="h-4 bg-slate-50 rounded-md w-5/6 mb-auto"></div>
                  <div className="flex justify-between items-center pt-6">
                    <div className="h-8 bg-slate-100 rounded-md w-1/3"></div>
                    <div className="h-12 bg-slate-100 rounded-2xl w-1/3"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Staggered Product Grid */
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >
            {products.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                toggleCart={toggleCart} 
                isAdded={cart.some(item => item.id === product.id)} 
              />
            ))}
          </motion.div>
        )}
      </section>
    </div>
  );
};

export default Home;