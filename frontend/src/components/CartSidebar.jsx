import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { menuAPI } from '../services/api';
import { toast } from 'sonner';

export const CartSidebar = () => {
  const { cart, isOpen, toggleCart, removeFromCart, updateQuantity, getTotal, clearCart } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handlePlaceOrder = async () => {
    if (cart.length === 0) return;

    setIsSubmitting(true);
    try {
      const orderData = {
        items: cart.map(item => ({
          id: item.id,
          name: item.name,
          image: item.image,
          selectedSize: item.selectedSize,
          quantity: item.quantity
        })),
        total: getTotal()
      };

      const response = await menuAPI.createOrder(orderData);
      
      toast.success(`Order placed successfully! Order ID: ${response.orderId}`, {
        duration: 4000,
      });
      
      clearCart();
      toggleCart();
    } catch (error) {
      console.error('Order submission failed:', error);
      toast.error('Failed to place order. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleCart}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full md:w-[500px] bg-white shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <ShoppingBag className="w-6 h-6 text-amber-900" />
                  <h2 className="text-2xl font-bold text-amber-950">Your Order</h2>
                </div>
                <button
                  onClick={toggleCart}
                  className="p-2 hover:bg-amber-200 rounded-full transition-colors"
                >
                  <X className="w-6 h-6 text-amber-900" />
                </button>
              </div>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingBag className="w-20 h-20 text-amber-300 mb-4" />
                  <p className="text-xl text-amber-900 font-medium">Your cart is empty</p>
                  <p className="text-amber-700 mt-2">Add some delicious items to get started</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <motion.div
                      key={`${item.id}-${item.selectedSize.name}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 100 }}
                      className="bg-amber-50 rounded-xl p-4 shadow-sm"
                    >
                      <div className="flex gap-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-20 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h3 className="font-bold text-amber-950">{item.name}</h3>
                          <p className="text-sm text-amber-700">{item.selectedSize.name}</p>
                          <p className="text-lg font-bold text-amber-900 mt-1">
                            ${item.selectedSize.price.toFixed(2)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        {/* Quantity Controls */}
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.selectedSize.name, item.quantity - 1)}
                            className="p-2 bg-amber-200 hover:bg-amber-300 rounded-lg transition-colors"
                          >
                            <Minus className="w-4 h-4 text-amber-900" />
                          </button>
                          <span className="w-8 text-center font-bold text-amber-950">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.selectedSize.name, item.quantity + 1)}
                            className="p-2 bg-amber-200 hover:bg-amber-300 rounded-lg transition-colors"
                          >
                            <Plus className="w-4 h-4 text-amber-900" />
                          </button>
                        </div>

                        {/* Remove Button */}
                        <button
                          onClick={() => removeFromCart(item.id, item.selectedSize.name)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-lg font-semibold text-amber-950">Total:</span>
                  <span className="text-3xl font-bold text-amber-900">
                    ${getTotal().toFixed(2)}
                  </span>
                </div>
                <button
                  className="w-full py-4 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl transition-colors shadow-lg mb-3 disabled:opacity-50 disabled:cursor-not-allowed"
                  onClick={handlePlaceOrder}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Placing Order...' : 'Place Order'}
                </button>
                <button
                  onClick={clearCart}
                  className="w-full py-3 bg-amber-200 hover:bg-amber-300 text-amber-950 font-semibold rounded-xl transition-colors"
                >
                  Clear Cart
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
