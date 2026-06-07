import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiShoppingCart, FiHeart, FiStar, FiMinus, FiPlus } from 'react-icons/fi';
import { useCartStore, useWishlistStore } from '../store';
import { formatPrice } from '../data/products';
import toast from 'react-hot-toast';

const ProductCard = ({ product, index = 0 }) => {
  const [isAdding, setIsAdding] = useState(false);
  const addItem = useCartStore(state => state.addItem);
  const toggleWishlist = useWishlistStore(state => state.toggleItem);
  const isInWishlist = useWishlistStore(state => state.isInWishlist);
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsAdding(true);
    addItem(product);
    toast.success(`${product.name} added to cart!`, {
      icon: '🛒',
      style: {
        background: 'linear-gradient(135deg, #10b981, #059669)',
        color: '#fff',
      }
    });
    setTimeout(() => setIsAdding(false), 500);
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleWishlist(product);
    toast.success(added ? 'Added to wishlist!' : 'Removed from wishlist', {
      icon: added ? '❤️' : '💔',
    });
  };

  const renderStars = (rating) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <FiStar
            key={star}
            className={`w-3 h-3 ${
              star <= Math.floor(rating)
                ? 'text-neon-orange fill-neon-orange'
                : 'text-gray-600'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ y: -5 }}
      className="group"
    >
      <Link to={`/shop/${product.id}`}>
        <div className="relative bg-dark-800 rounded-xl overflow-hidden border border-dark-600 hover:border-neon-blue/50 transition-colors duration-300">
          {/* Image */}
          <div className="relative aspect-square overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-transparent opacity-60" />
            
            {/* Out of Stock Badge */}
            {!product.inStock && (
              <div className="absolute top-3 left-3 px-3 py-1 bg-red-500/90 rounded-full text-xs font-medium text-white">
                Out of Stock
              </div>
            )}
            
            {/* Category Badge */}
            <div className="absolute top-3 right-3 px-3 py-1 glass rounded-full text-xs font-medium text-neon-blue capitalize">
              {product.category}
            </div>

            {/* Quick Actions */}
            <div className="absolute bottom-0 left-0 right-0 p-4 flex items-center justify-center space-x-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className={`p-3 rounded-full ${
                  product.inStock
                    ? 'bg-neon-blue text-white hover:bg-neon-blue/80'
                    : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                } transition-colors`}
              >
                {isAdding ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.5, repeat: Infinity, ease: 'linear' }}
                  >
                    <FiShoppingCart />
                  </motion.div>
                ) : (
                  <FiShoppingCart />
                )}
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleToggleWishlist}
                className={`p-3 rounded-full transition-colors ${
                  inWishlist
                    ? 'bg-neon-pink text-white'
                    : 'glass text-gray-300 hover:bg-neon-pink/20 hover:text-neon-pink'
                }`}
              >
                <FiHeart className={inWishlist ? 'fill-current' : ''} />
              </motion.button>
            </div>
          </div>

          {/* Content */}
          <div className="p-4">
            {/* Hero Tag */}
            <p className="text-xs text-neon-purple mb-1 font-medium">
              {product.hero}
            </p>
            
            {/* Product Name */}
            <h3 className="text-lg font-semibold text-white mb-2 line-clamp-1 group-hover:text-neon-blue transition-colors">
              {product.name}
            </h3>
            
            {/* Description */}
            <p className="text-sm text-gray-400 mb-3 line-clamp-2">
              {product.description}
            </p>
            
            {/* Rating & Reviews */}
            <div className="flex items-center justify-between mb-3">
              {renderStars(product.rating)}
              <span className="text-xs text-gray-500">
                ({product.reviews} reviews)
              </span>
            </div>
            
            {/* Price */}
            <div className="flex items-center justify-between">
              <span className="text-xl font-display font-bold text-neon-blue">
                {formatPrice(product.price)}
              </span>
            </div>
          </div>

          {/* Glow Effect on Hover */}
          <div 
            className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{
              boxShadow: '0 0 30px rgba(0, 212, 255, 0.15)'
            }}
          />
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;