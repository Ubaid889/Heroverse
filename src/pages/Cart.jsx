import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiTrash2, FiMinus, FiPlus, FiShoppingCart, FiArrowRight, FiCreditCard } from 'react-icons/fi';
import { useCartStore } from '../store';
import { formatPrice } from '../data/products';
import { useAuthStore } from '../store';
import toast from 'react-hot-toast';

const Cart = () => {
  const navigate = useNavigate();
  const { items, removeItem, updateQuantity, clearCart, getTotal, getItemCount } = useCartStore();
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);
  const total = getTotal();
  const count = getItemCount();

  const handleCheckout = () => {
    if (!isAuthenticated) {
      toast.error('Please login to complete your purchase');
      navigate('/login');
      return;
    }
    toast.success('Order placed successfully! Thank you, hero!');
    clearCart();
    navigate('/dashboard');
  };

  const subtotal = total;
  const shipping = total > 1000000 ? 0 : 50000;
  const tax = total * 0.08;
  const grandTotal = subtotal + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="text-8xl mb-6">🛒</div>
          <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
          <p className="text-gray-400 mb-8">Looks like you haven't added any gear yet</p>
          <Link to="/shop">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple text-white font-semibold flex items-center space-x-2 mx-auto"
            >
              <FiShoppingCart />
              <span>Browse Shop</span>
            </motion.button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-display font-bold mb-2">
            Shopping <span className="text-neon-blue">Cart</span>
          </h1>
          <p className="text-gray-400">{count} items in your cart</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence>
              {items.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: index * 0.05 }}
                  className="glass rounded-2xl p-4 flex gap-4"
                >
                  {/* Image */}
                  <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold mb-1">{item.name}</h3>
                          <p className="text-sm text-gray-400">{item.hero}</p>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      {/* Quantity */}
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 rounded-lg glass flex items-center justify-center hover:bg-white/10 transition-colors"
                        >
                          <FiMinus className="text-sm" />
                        </button>
                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 rounded-lg glass flex items-center justify-center hover:bg-white/10 transition-colors"
                        >
                          <FiPlus className="text-sm" />
                        </button>
                      </div>

                      {/* Price */}
                      <div className="text-right">
                        <span className="text-lg font-display font-bold text-neon-blue">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                        <p className="text-xs text-gray-500">
                          {formatPrice(item.price)} each
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Clear Cart */}
            <button
              onClick={clearCart}
              className="text-gray-400 hover:text-red-500 text-sm flex items-center space-x-2"
            >
              <FiTrash2 />
              <span>Clear Cart</span>
            </button>
          </div>

          {/* Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="glass rounded-2xl p-6 sticky top-24">
              <h2 className="text-xl font-semibold mb-6">Order Summary</h2>

              <div className="space-y-4">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Tax (8%)</span>
                  <span>{formatPrice(tax)}</span>
                </div>
                
                {total < 1000000 && (
                  <div className="p-3 rounded-xl bg-neon-blue/10 text-sm text-neon-blue">
                    Add {formatPrice(1000000 - total)} more for free shipping!
                  </div>
                )}

                <div className="border-t border-dark-600 pt-4">
                  <div className="flex justify-between text-lg font-semibold">
                    <span>Total</span>
                    <span className="text-neon-blue">{formatPrice(grandTotal)}</span>
                  </div>
                </div>
              </div>

              {/* Checkout Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleCheckout}
                className="w-full mt-6 py-4 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-white font-semibold flex items-center justify-center space-x-2"
              >
                <FiCreditCard />
                <span>Proceed to Checkout</span>
                <FiArrowRight />
              </motion.button>

              {/* Continue Shopping */}
              <Link
                to="/shop"
                className="block text-center mt-4 text-gray-400 hover:text-white transition-colors text-sm"
              >
                Continue Shopping
              </Link>

              {/* Payment Methods */}
              <div className="mt-6 pt-6 border-t border-dark-600">
                <p className="text-sm text-gray-500 mb-3">Accepted Payment Methods</p>
                <div className="flex gap-2">
                  {['Visa', 'MC', 'PayPal', 'ETH', 'BTC'].map((method) => (
                    <span
                      key={method}
                      className="px-3 py-1 rounded-lg bg-dark-800 text-xs text-gray-400"
                    >
                      {method}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Cart;