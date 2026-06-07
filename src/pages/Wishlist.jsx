import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiHeart, FiShoppingCart, FiTrash2, FiArrowRight, FiStar } from 'react-icons/fi';
import { useWishlistStore, useCartStore } from '../store';
import { formatPrice } from '../data/products';
import toast from 'react-hot-toast';

const Wishlist = () => {
  const { items, removeItem, toggleItem } = useWishlistStore();
  const addItem = useCartStore(state => state.addItem);
  const isInWishlist = useWishlistStore(state => state.isInWishlist);

  const handleAddToCart = (item) => {
    addItem(item);
    toast.success(`${item.name} added to cart!`, {
      icon: '🛒',
    });
  };

  const handleRemove = (item) => {
    removeItem(item.id);
    toast.success('Removed from wishlist');
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="text-8xl mb-6">💝</div>
          <h2 className="text-2xl font-bold mb-4">Your wishlist is empty</h2>
          <p className="text-gray-400 mb-8">Start saving your favorite gear</p>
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
            My <span className="text-neon-pink">Wishlist</span>
          </h1>
          <p className="text-gray-400">{items.length} items saved</p>
        </motion.div>

        {/* Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {items.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
                className="glass rounded-2xl overflow-hidden"
              >
                {/* Image */}
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-transparent opacity-60" />
                  
                  {/* Remove Button */}
                  <button
                    onClick={() => handleRemove(item)}
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-red-500/80 flex items-center justify-center hover:bg-red-500 transition-colors"
                  >
                    <FiTrash2 className="text-white" />
                  </button>
                </div>

                {/* Content */}
                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-neon-purple font-medium px-2 py-1 rounded-full bg-neon-purple/20">
                      {item.hero || item.type === 'hero' ? 'Hero' : item.category}
                    </span>
                    <div className="flex items-center space-x-1">
                      <FiStar className="text-neon-orange fill-neon-orange text-sm" />
                      <span className="text-sm text-gray-400">4.8</span>
                    </div>
                  </div>

                  <h3 className="font-semibold text-lg mb-2">{item.name}</h3>
                  
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-xl font-display font-bold text-neon-blue">
                      {item.price ? formatPrice(item.price) : 'N/A'}
                    </span>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleAddToCart(item)}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-white text-sm font-medium flex items-center space-x-2"
                    >
                      <FiShoppingCart />
                      <span>Add to Cart</span>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Continue Shopping */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <Link to="/shop">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-full glass border border-neon-blue/50 text-neon-blue font-semibold flex items-center space-x-2 mx-auto"
            >
              <span>Continue Shopping</span>
              <FiArrowRight />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default Wishlist;