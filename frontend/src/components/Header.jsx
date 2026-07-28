import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const Header = () => {
  const { toggleCart, getItemCount } = useCart();
  const itemCount = getItemCount();

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-30 bg-white/80 backdrop-blur-md border-b border-amber-200 shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-amber-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-xl">C</span>
          </div>
          <span className="text-2xl font-bold text-amber-950">Café Menu</span>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleCart}
          className="relative p-3 bg-amber-100 hover:bg-amber-200 rounded-full transition-colors"
        >
          <ShoppingBag className="w-6 h-6 text-amber-900" />
          {itemCount > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-1 -right-1 w-6 h-6 bg-amber-600 text-white text-xs font-bold rounded-full flex items-center justify-center"
            >
              {itemCount}
            </motion.span>
          )}
        </motion.button>
      </div>
    </motion.header>
  );
};
