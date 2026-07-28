import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';

export const MenuItem = ({ item, onAddToCart }) => {
  const [selectedSize, setSelectedSize] = useState(item.sizes[0]);
  const [isHovered, setIsHovered] = useState(false);

  const handleAddToCart = () => {
    onAddToCart({
      ...item,
      selectedSize
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-500"
    >
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden">
        <motion.img
          animate={{ scale: isHovered ? 1.1 : 1 }}
          transition={{ duration: 0.6 }}
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-2xl font-bold text-amber-950 mb-2">{item.name}</h3>
        <p className="text-amber-800 mb-4 leading-relaxed">{item.description}</p>

        {/* Size Selection */}
        <div className="mb-4">
          <p className="text-sm font-semibold text-amber-950 mb-2">Size:</p>
          <div className="flex gap-2 flex-wrap">
            {item.sizes.map((size) => (
              <button
                key={size.name}
                onClick={() => setSelectedSize(size)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  selectedSize.name === size.name
                    ? 'bg-amber-600 text-white shadow-md'
                    : 'bg-amber-100 text-amber-900 hover:bg-amber-200'
                }`}
              >
                {size.name}
              </button>
            ))}
          </div>
        </div>

        {/* Price and Add Button */}
        <div className="flex items-center justify-between">
          <span className="text-3xl font-bold text-amber-900">
            ${selectedSize.price.toFixed(2)}
          </span>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAddToCart}
            className="flex items-center gap-2 px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-xl transition-colors shadow-md"
          >
            <Plus className="w-5 h-5" />
            Add to Cart
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};
