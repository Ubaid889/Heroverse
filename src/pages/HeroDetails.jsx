import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiStar, FiShield, FiZap, FiHeart, FiShoppingCart } from 'react-icons/fi';
import { getHeroById } from '../data/heroes';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import { useWishlistStore, useCartStore } from '../store';
import toast from 'react-hot-toast';

const HeroDetails = () => {
  const { id } = useParams();
  const hero = getHeroById(id);
  const toggleWishlist = useWishlistStore(state => state.toggleItem);
  const isInWishlist = useWishlistStore(state => state.isInWishlist);
  const addItem = useCartStore(state => state.addItem);

  if (!hero) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🦹</div>
          <h2 className="text-2xl font-bold mb-2">Hero Not Found</h2>
          <Link to="/heroes" className="text-neon-blue hover:underline">
            Back to Heroes
          </Link>
        </div>
      </div>
    );
  }

  const heroProducts = products.filter(p => p.hero === hero.name);

  const stats = [
    { label: 'Strength', value: hero.strength, color: 'neon-blue' },
    { label: 'Speed', value: hero.speed, color: 'neon-purple' },
    { label: 'Intelligence', value: hero.intelligence, color: 'neon-pink' },
    { label: 'Durability', value: hero.durability, color: 'neon-green' },
    { label: 'Energy', value: hero.energy, color: 'neon-orange' },
    { label: 'Fighting', value: hero.fighting, color: 'neon-red' },
  ];

  const handleAddToWishlist = () => {
    const added = toggleWishlist({ id: hero.id, name: hero.name, image: hero.image, type: 'hero' });
    toast.success(added ? `Added ${hero.name} to wishlist!` : 'Removed from wishlist');
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Banner */}
      <section className="relative h-[50vh] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${hero.banner})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-900/80 to-transparent" />
      </section>

      {/* Hero Info */}
      <section className="relative -mt-40 px-4 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Hero Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:w-1/3"
            >
              <div className="relative rounded-2xl overflow-hidden glass-strong">
                <img
                  src={hero.image}
                  alt={hero.name}
                  className="w-full aspect-[3/4] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-transparent" />
                
                {/* Action Buttons */}
                <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleAddToWishlist}
                    className={`flex-1 py-3 rounded-xl flex items-center justify-center space-x-2 ${
                      isInWishlist(hero.id)
                        ? 'bg-neon-pink text-white'
                        : 'glass text-white hover:bg-white/20'
                    }`}
                  >
                    <FiHeart className={isInWishlist(hero.id) ? 'fill-current' : ''} />
                    <span>{isInWishlist(hero.id) ? 'Wishlisted' : 'Wishlist'}</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>

            {/* Hero Details */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:w-2/3"
            >
              {/* Header */}
              <div className="mb-8">
                <Link
                  to="/heroes"
                  className="inline-flex items-center space-x-2 text-gray-400 hover:text-neon-blue mb-4 transition-colors"
                >
                  <FiArrowLeft />
                  <span>Back to Heroes</span>
                </Link>

                <div className="flex items-start justify-between">
                  <div>
                    <h1 className="text-4xl md:text-5xl font-display font-bold mb-2">
                      {hero.name}
                    </h1>
                    <p className="text-xl text-gray-400 mb-4">{hero.alias}</p>
                  </div>
                  <div className="flex items-center space-x-2 px-4 py-2 rounded-full bg-green-500/20 text-green-400">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-sm font-medium">{hero.status}</span>
                  </div>
                </div>

                {/* Meta Info */}
                <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                  <span className="px-3 py-1 rounded-full glass">
                    <span className="text-gray-500">First Appearance:</span> {hero.firstAppearance}
                  </span>
                  <span className="px-3 py-1 rounded-full glass">
                    <span className="text-gray-500">Affiliation:</span> {hero.affiliation}
                  </span>
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-3">About</h3>
                <p className="text-gray-300 leading-relaxed">{hero.description}</p>
              </div>

              {/* Powers */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-3">Powers & Abilities</h3>
                <div className="flex flex-wrap gap-2">
                  {hero.powers.map((power, index) => (
                    <motion.span
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="px-4 py-2 rounded-full glass text-neon-blue font-medium"
                    >
                      {power}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Power Stats</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {stats.map((stat, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="p-4 rounded-xl glass"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-400">{stat.label}</span>
                        <span className="text-sm font-bold text-white">{stat.value}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-dark-700 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${stat.value}%` }}
                          transition={{ duration: 1, delay: 0.5 }}
                          className={`h-full rounded-full bg-gradient-to-r from-${stat.color} to-${stat.color}`}
                          style={{
                            background: `linear-gradient(90deg, ${stat.color}, ${stat.color}80)`
                          }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {heroProducts.length > 0 && (
        <section className="px-4 py-20 bg-dark-800/50">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-display font-bold mb-8">
                <span className="text-neon-purple">{hero.name}</span>'s Gear
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {heroProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}
    </div>
  );
};

export default HeroDetails;