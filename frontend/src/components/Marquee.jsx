import React from 'react';
import { motion } from 'framer-motion';

export const Marquee = () => {
  const text = "Premium Coffee • Artisan Pastries • Handcrafted Beverages • Fresh Daily • ";
  
  return (
    <div className="bg-amber-900 text-amber-50 py-6 overflow-hidden border-y-2 border-amber-800">
      <motion.div
        animate={{ x: ["-50%", "0%"] }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear"
        }}
        className="flex whitespace-nowrap"
      >
        {[...Array(4)].map((_, i) => (
          <span key={i} className="text-4xl font-bold mx-8">
            {text}
          </span>
        ))}
      </motion.div>
    </div>
  );
};
