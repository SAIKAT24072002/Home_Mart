import React from 'react';
import { ShoppingCart, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const ProductCard = ({ product, toggleCart, isAdded }) => {
  // Format price
  const formattedPrice = Number(product.price).toFixed(2);

  const handleToggle = () => {
    toggleCart(product);
    if (isAdded) {
      toast.error(`Removed ${product.title} from cart`, {
        icon: '🗑️',
      });
    } else {
      toast.success(`Added ${product.title} to cart`);
    }
  };

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="group flex flex-col bg-white rounded-[2rem] overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(99,102,241,0.1)] transition-all duration-500"
    >
      {/* Image Container */}
      <div className="relative h-72 p-8 bg-white flex items-center justify-center overflow-hidden">
        {/* Category Badge */}
        <span className="absolute top-5 left-5 bg-slate-50 text-slate-500 text-[10px] font-extrabold px-4 py-1.5 rounded-full uppercase tracking-widest z-10">
          {product.category}
        </span>
        
        <motion.img 
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          src={product.image} 
          alt={product.title} 
          className="max-h-full object-contain mix-blend-multiply" 
        />
      </div>

      {/* Content Container */}
      <div className="flex flex-col flex-grow p-6 sm:p-8 pt-6 bg-white">
        
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3 className="font-bold text-slate-900 text-lg sm:text-xl leading-snug line-clamp-2" title={product.title}>
            {product.title}
          </h3>
          <span className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight shrink-0">
            ₹{formattedPrice}
          </span>
        </div>
        
        <p className="text-sm text-slate-500 mb-8 line-clamp-2 flex-grow leading-relaxed">
          {product.description}
        </p>

        <div className="mt-auto">
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleToggle}
            className={`w-full flex items-center justify-center gap-3 px-6 py-4 rounded-2xl font-bold text-[15px] transition-all duration-300 ${
              isAdded 
                ? 'bg-slate-100 text-slate-700 hover:bg-slate-200' 
                : 'bg-slate-900 text-white shadow-xl shadow-slate-900/20 hover:shadow-slate-900/30 hover:bg-slate-800'
            }`}
          >
            {isAdded ? (
              <>
                <Check size={20} strokeWidth={3} className="text-emerald-500" />
                <span>Remove from Cart</span>
              </>
            ) : (
              <>
                <ShoppingCart size={20} />
                <span>Add to Cart</span>
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;