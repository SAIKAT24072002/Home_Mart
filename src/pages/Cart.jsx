import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowLeft, ArrowRight, ShoppingBag, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const Cart = ({ cart, toggleCart, updateQty }) => {
  const totalPrice = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const discount = totalPrice * 0.10; // 10% Discount
  const finalPrice = totalPrice - discount;

  const handleRemove = (item) => {
    toggleCart(item);
    toast.success(`Removed ${item.title} from cart`, {
      icon: '🗑️',
    });
  };

  if (cart.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4"
      >
        <div className="w-40 h-40 bg-slate-100 rounded-full flex items-center justify-center mb-8 relative">
          <ShoppingBag size={80} className="text-slate-300 relative z-10" />
          <div className="absolute inset-0 bg-indigo-50 rounded-full scale-150 blur-3xl opacity-50"></div>
        </div>
        <h2 className="text-4xl font-black text-slate-800 mb-5 tracking-tight">Your cart is empty</h2>
        <p className="text-lg text-slate-500 mb-10 max-w-md leading-relaxed">
          Looks like you haven't added anything to your cart yet. Discover our latest products and find something you'll love!
        </p>
        <Link 
          to="/" 
          className="inline-flex items-center gap-3 bg-slate-900 text-white px-10 py-5 rounded-2xl font-bold hover:bg-slate-800 transition-all hover:-translate-y-1 shadow-xl shadow-slate-900/20"
        >
          <ArrowLeft size={20} /> Continue Shopping
        </Link>
      </motion.div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-12">
      <div className="flex items-end justify-between mb-10">
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">Shopping Cart</h1>
        <span className="text-lg text-slate-500 font-medium bg-slate-100 px-4 py-1.5 rounded-full">
          {cart.length} {cart.length === 1 ? 'Item' : 'Items'}
        </span>
      </div>

      <div className="flex flex-col lg:flex-row gap-10 lg:gap-14">
        {/* Cart Items List */}
        <div className="flex-grow space-y-6">
          <div className="bg-white rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100/50 p-6 md:p-10">
            <AnimatePresence>
              {cart.map(item => (
                <motion.div 
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                  className="flex flex-col sm:flex-row items-start sm:items-center py-8 border-b border-slate-100 last:border-0 last:pb-0 first:pt-0 gap-8"
                >
                  
                  {/* Image */}
                  <div className="w-full sm:w-40 h-40 bg-slate-50 rounded-2xl flex items-center justify-center p-6 flex-shrink-0">
                    <img src={item.image} alt={item.title} className="max-h-full max-w-full object-contain mix-blend-multiply" />
                  </div>
                  
                  {/* Product Info */}
                  <div className="flex-grow flex flex-col justify-between h-full space-y-4 sm:space-y-0">
                    <div>
                      <h3 className="font-bold text-slate-900 text-xl leading-tight line-clamp-2 mb-2">{item.title}</h3>
                      <p className="text-slate-500 font-medium capitalize tracking-wide text-sm">{item.category}</p>
                    </div>
                    
                    <div className="flex flex-wrap items-center justify-between gap-6 w-full mt-6">
                      <div className="flex flex-col">
                        <span className="text-2xl font-black text-slate-900">₹{(item.price * item.quantity).toFixed(2)}</span>
                        {item.quantity > 1 && (
                          <span className="text-sm font-medium text-slate-400 mt-1">₹{Number(item.price).toFixed(2)} each</span>
                        )}
                      </div>
                      
                      <div className="flex items-center gap-4 sm:gap-8">
                        {/* Quantity Control */}
                        <div className="flex items-center bg-slate-50 border border-slate-200/60 rounded-xl overflow-hidden h-12">
                          <button 
                            onClick={() => updateQty(item.id, -1)} 
                            className="w-12 h-full flex items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors active:bg-slate-200"
                          >
                            <Minus size={18} />
                          </button>
                          <span className="w-10 text-center font-bold text-slate-900">{item.quantity}</span>
                          <button 
                            onClick={() => updateQty(item.id, 1)} 
                            className="w-12 h-full flex items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors active:bg-slate-200"
                          >
                            <Plus size={18} />
                          </button>
                        </div>
                        
                        {/* Remove Button */}
                        <button 
                          onClick={() => handleRemove(item)} 
                          className="flex items-center gap-2 text-rose-500 hover:text-rose-600 px-4 py-3 hover:bg-rose-50 rounded-xl transition-all group active:scale-95"
                          title="Remove from Cart"
                        >
                          <Trash2 size={20} className="group-hover:scale-110 transition-transform" />
                          <span className="text-sm font-bold hidden sm:inline">Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Order Summary (Sticky) */}
        <div className="w-full lg:w-[440px] flex-shrink-0">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-900 rounded-[2rem] shadow-2xl shadow-slate-900/20 p-10 sticky top-32 text-white relative overflow-hidden"
          >
            {/* Ambient background glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 rounded-full blur-[80px] opacity-20 -mr-20 -mt-20"></div>
            
            <h2 className="text-2xl font-black mb-8 relative z-10">Order Summary</h2>
            
            <div className="space-y-5 mb-8 relative z-10 text-slate-300 font-medium">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-white">₹{totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-indigo-300">
                <span>Discount (10%)</span>
                <span>-₹{discount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-emerald-400">Free</span>
              </div>
            </div>
            
            <div className="border-t border-slate-700/50 pt-8 mb-10 relative z-10">
              <div className="flex justify-between items-end">
                <span className="text-xl font-bold text-slate-200">Total</span>
                <div className="text-right">
                  <span className="text-4xl font-black text-white">₹{finalPrice.toFixed(2)}</span>
                  <p className="text-xs text-slate-400 mt-2 font-medium">Including VAT</p>
                </div>
              </div>
            </div>
            
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-bold text-lg hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-3 relative z-10"
            >
              Proceed to Checkout <ArrowRight size={22} />
            </motion.button>
            
            <div className="mt-8 flex items-center justify-center gap-2 text-slate-400 text-sm font-medium relative z-10">
              <ShieldCheck size={18} className="text-emerald-400" />
              <span>Secure Encrypted Checkout</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Cart;