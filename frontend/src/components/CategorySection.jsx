import React from 'react';
import { motion } from 'framer-motion';
import { MenuItem } from './MenuItem';

export const CategorySection = ({ category, onAddToCart }) => {
  return (
    <section className="py-20 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
      {/* Category Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-12"
      >
        <div className="flex items-baseline gap-6 mb-4">
          <span className="text-7xl md:text-8xl font-bold text-amber-200">
            {category.number}
          </span>
          <h2 className="text-5xl md:text-6xl font-bold text-amber-950">
            {category.name}
          </h2>
        </div>
        <p className="text-xl text-amber-800 ml-24 md:ml-32">
          {category.description}
        </p>
      </motion.div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {category.items.map((item, index) => (
          <MenuItem
            key={item.id}
            item={item}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </section>
  );
};
