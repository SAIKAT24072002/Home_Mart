import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Store } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = ({ cartCount }) => {
  const location = useLocation();

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4 md:pt-6 pointer-events-none">
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="glass w-full max-w-5xl rounded-2xl pointer-events-auto border border-white/40 shadow-[0_8px_30px_rgb(0,0,0,0.08)] bg-white/70 backdrop-blur-xl"
      >
        <div className="px-6 py-3.5 flex justify-between items-center">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="bg-slate-900 text-white p-2 rounded-xl group-hover:scale-105 transition-transform shadow-lg shadow-slate-900/20">
              <Store size={22} strokeWidth={2.5} />
            </div>
            <span className="text-2xl font-black tracking-tight text-slate-900 hidden sm:block">
              HomeMart
            </span>
          </Link>

          {/* Center Links (Desktop) */}
          <div className="hidden md:flex items-center bg-slate-100/50 p-1 rounded-full border border-slate-200/50">
            <Link 
              to="/" 
              className={`px-6 py-2 rounded-full font-bold text-sm transition-all duration-300 ${
                location.pathname === '/' 
                  ? 'bg-white text-slate-900 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Catalog
            </Link>
          </div>

          {/* Right Icons (Cart) */}
          <div className="flex items-center">
            <Link 
              to="/cart" 
              className="relative flex items-center justify-center p-2.5 rounded-full text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors group"
            >
              <ShoppingBag size={24} strokeWidth={2.5} className={location.pathname === '/cart' ? 'text-indigo-600' : ''} />
              
              <AnimateBadge count={cartCount} />
            </Link>
          </div>
        </div>
      </motion.nav>
    </div>
  );
};

// Helper component to animate the badge when count changes
const AnimateBadge = ({ count }) => {
  if (count === 0) return null;
  
  return (
    <motion.span 
      key={count} // key change triggers animation
      initial={{ scale: 0.5, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 400, damping: 15 }}
      className="absolute top-0 right-0 -mt-0.5 -mr-0.5 flex h-[22px] min-w-[22px] items-center justify-center rounded-full bg-rose-500 px-1.5 text-[11px] font-black text-white shadow-md shadow-rose-500/30 border-2 border-white"
    >
      {count}
    </motion.span>
  );
}

export default Navbar;