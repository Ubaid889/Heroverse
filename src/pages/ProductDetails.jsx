import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiShoppingCart, FiHeart, FiMinus, FiPlus, FiCheck, FiTruck, FiShield, FiRotateCcw } from 'react-icons/fi';
import { getProductById, formatPrice } from '../data/products';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { useCartStore, useWishlistStore } from '../store';
import toast from 'react-hot-toast';

const ProductDetails = () => {
  const { id } = useParams();
  const product = getProductById(id);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const addItem = useCartStore(state => state.addItem);
  const toggleWishlist = useWishlistStore(state => state.toggleItem);
  const isInWishlist = useWishlistStore(state => state.isInWishlist);
  const inWishlist = isInWishlist(product?.id);

  if (!product) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">📦</div>
          <h2 className="text-2xl font-bold mb-2">Product Not Found</h2>
          <Link to="/shop" className="text-neon-blue hover:underline">
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem(product, quantity);
    toast.success(`${product.name} added to cart!`, {
      icon: '🛒',
    });
  };

  const handleWishlist = () => {
    const added = toggleWishlist(product);
    toast.success(added ? 'Added to wishlist!' : 'Removed from wishlist');
  };

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const features = [
    { icon: FiTruck, text: 'Free shipping on orders over $1M' },
    { icon: FiShield, text: 'Lifetime warranty included' },
    { icon: FiRotateCcw, text: '30-day return policy' },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Breadcrumb */}
      <section className="px-4 py-6">
        <div className="max-w-7xl mx-auto">
          <Link
            to="/shop"
            className="inline-flex items-center space-x-2 text-gray-400 hover:text-neon-blue transition-colors"
          >
            <FiArrowLeft />
            <span>Back to Shop</span>
          </Link>
        </div>
      </section>

      {/* Product Details */}
      <section className="px-4 pb-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative rounded-2xl overflow-hidden glass-strong">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full aspect-square object-cover"
                />
                {!product.inStock && (
                  <div className="absolute top-4 left-4 px-4 py-2 bg-red-500 rounded-full text-sm font-medium">
                    Out of Stock
                  </div>
                )}
                <div className="absolute top-4 right-4 px-4 py-2 glass rounded-full text-neon-blue text-sm font-medium capitalize">
                  {product.category}
                </div>
              </div>
              
              {/* Thumbnails */}
              <div className="flex gap-4 mt-4">
                {[...Array(4)].map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-colors ${
                      selectedImage === idx ? 'border-neon-blue' : 'border-dark-600'
                    }`}
                  >
                    <img
                      src={product.image}
                      alt={`${product.name} ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col"
            >
              {/* Hero Tag */}
              <div className="flex items-center space-x-2 mb-4">
                <span className="px-3 py-1 rounded-full bg-neon-purple/20 text-neon-purple text-sm font-medium">
                  {product.hero}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-3xl md:text-4xl font-display font-bold mb-4">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center space-x-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg
                      key={star}
                      className={`w-5 h-5 ${
                        star <= Math.floor(product.rating)
                          ? 'text-neon-orange fill-neon-orange'
                          : 'text-gray-600'
                      }`}
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-gray-400">
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>

              {/* Description */}
              <p className="text-gray-300 mb-6 leading-relaxed">
                {product.description}
              </p>

              {/* Price */}
              <div className="mb-6">
                <span className="text-4xl font-display font-bold text-neon-blue">
                  {formatPrice(product.price)}
                </span>
              </div>

              {/* Features */}
              <div className="mb-8">
                <h3 className="font-semibold mb-3">Key Features</h3>
                <div className="flex flex-wrap gap-2">
                  {product.features.map((feature, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full glass text-sm text-gray-300 flex items-center space-x-2"
                    >
                      <FiCheck className="text-neon-green text-xs" />
                      <span>{feature}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3">Quantity</h3>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 rounded-lg glass flex items-center justify-center hover:bg-white/10 transition-colors"
                    >
                      <FiMinus />
                    </button>
                    <span className="w-16 text-center text-lg font-semibold">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-10 h-10 rounded-lg glass flex items-center justify-center hover:bg-white/10 transition-colors"
                    >
                      <FiPlus />
                    </button>
                  </div>
                  <span className="text-gray-400 text-sm">
                    Total: <span className="text-neon-blue font-semibold">{formatPrice(product.price * quantity)}</span>
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 mb-8">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className={`flex-1 py-4 rounded-xl font-semibold flex items-center justify-center space-x-2 ${
                    product.inStock
                      ? 'bg-gradient-to-r from-neon-blue to-neon-purple text-white'
                      : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <FiShoppingCart />
                  <span>Add to Cart</span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleWishlist}
                  className={`px-6 rounded-xl ${
                    inWishlist
                      ? 'bg-neon-pink text-white'
                      : 'glass text-gray-300 hover:text-neon-pink'
                  }`}
                >
                  <FiHeart className={`w-6 h-6 ${inWishlist ? 'fill-current' : ''}`} />
                </motion.button>
              </div>

              {/* Features List */}
              <div className="space-y-4 pt-8 border-t border-dark-600">
                {features.map((feature, idx) => (
                  <div key={idx} className="flex items-center space-x-3 text-gray-400">
                    <feature.icon className="text-neon-blue" />
                    <span>{feature.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="px-4 py-20 bg-dark-800/50">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-display font-bold mb-8">
                Related <span className="text-neon-purple">Products</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((p, index) => (
                  <ProductCard key={p.id} product={p} index={index} />
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetails;