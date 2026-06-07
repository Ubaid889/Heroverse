import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { FiArrowRight, FiZap, FiShield, FiCpu, FiTrendingUp } from 'react-icons/fi';
import HeroCard from '../components/HeroCard';
import ProductCard from '../components/ProductCard';
import { heroes } from '../data/heroes';
import { products, formatPrice } from '../data/products';

const Home = () => {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 300], [1, 1.1]);
  const [activeTab, setActiveTab] = useState(0);

  const featuredHeroes = heroes.slice(0, 4);
  const featuredProducts = products.slice(0, 4);

  const features = [
    {
      icon: FiZap,
      title: 'Superhero Gear',
      description: 'Authentic equipment used by the world\'s greatest heroes',
      color: 'neon-blue'
    },
    {
      icon: FiShield,
      title: 'Premium Quality',
      description: 'Military-grade materials and advanced technology',
      color: 'neon-purple'
    },
    {
      icon: FiCpu,
      title: 'Smart Tech',
      description: 'AI-powered gadgets with cutting-edge features',
      color: 'neon-pink'
    },
    {
      icon: FiTrendingUp,
      title: 'Fast Delivery',
      description: 'Global shipping with tracking and insurance',
      color: 'neon-green'
    }
  ];

  const stats = [
    { value: '500+', label: 'Heroes' },
    { value: '10K+', label: 'Products' },
    { value: '1M+', label: 'Users' },
    { value: '50+', label: 'Countries' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <motion.div 
          style={{ scale }}
          className="absolute inset-0 bg-hero-gradient"
        />
        
        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full"
              style={{
                background: i % 3 === 0 ? '#00d4ff' : i % 3 === 1 ? '#8b5cf6' : '#ec4899',
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -100 + Math.random() * 200],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        {/* Content */}
        <motion.div 
          style={{ opacity }}
          className="relative z-10 text-center px-4 max-w-5xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-2 rounded-full glass text-neon-blue text-sm font-medium mb-6">
              ✨ Welcome to the HeroVerse
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-6"
          >
            <span className="bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink bg-clip-text text-transparent">
              Unleash Your
            </span>
            <br />
            <span className="text-white">Inner Hero</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-400 mb-8 max-w-2xl mx-auto"
          >
            Discover the ultimate marketplace for superhero gear, gadgets, and technology. 
            Join millions of heroes worldwide and equip yourself for greatness.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/shop">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple text-white font-semibold text-lg hover:shadow-neon-blue transition-shadow flex items-center space-x-2"
              >
                <span>Explore Shop</span>
                <FiArrowRight />
              </motion.button>
            </Link>
            <Link to="/heroes">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-full glass border border-neon-blue/50 text-neon-blue font-semibold text-lg hover:bg-neon-blue/10 transition-colors"
              >
                Meet Heroes
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-neon-blue/50 flex items-start justify-center p-2"
          >
            <motion.div
              className="w-1.5 h-3 rounded-full bg-neon-blue"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <h3 className="text-4xl md:text-5xl font-display font-bold text-neon-blue mb-2">
                  {stat.value}
                </h3>
                <p className="text-gray-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-dark-800/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
                Why Choose HeroVerse?
              </span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              We provide the finest superhero equipment with unmatched quality and service
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="p-6 rounded-2xl glass-strong group cursor-pointer"
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 bg-${feature.color}/20 group-hover:bg-${feature.color}/30 transition-colors`}>
                  <feature.icon className={`w-7 h-7 text-${feature.color}`} />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Heroes Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-between mb-12"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-2">
                Featured <span className="text-neon-blue">Heroes</span>
              </h2>
              <p className="text-gray-400">Discover the legends who protect our world</p>
            </div>
            <Link to="/heroes">
              <motion.button
                whileHover={{ x: 5 }}
                className="hidden md:flex items-center space-x-2 text-neon-blue font-medium"
              >
                <span>View All</span>
                <FiArrowRight />
              </motion.button>
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredHeroes.map((hero, index) => (
              <HeroCard key={hero.id} hero={hero} index={index} />
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link to="/heroes">
              <motion.button
                whileHover={{ x: 5 }}
                className="flex items-center space-x-2 text-neon-blue font-medium mx-auto"
              >
                <span>View All Heroes</span>
                <FiArrowRight />
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 px-4 bg-dark-800/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-between mb-12"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-2">
                Popular <span className="text-neon-purple">Gear</span>
              </h2>
              <p className="text-gray-400">Top-rated equipment from across the multiverse</p>
            </div>
            <Link to="/shop">
              <motion.button
                whileHover={{ x: 5 }}
                className="hidden md:flex items-center space-x-2 text-neon-purple font-medium"
              >
                <span>View All</span>
                <FiArrowRight />
              </motion.button>
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link to="/shop">
              <motion.button
                whileHover={{ x: 5 }}
                className="flex items-center space-x-2 text-neon-purple font-medium mx-auto"
              >
                <span>View All Products</span>
                <FiArrowRight />
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto relative overflow-hidden rounded-3xl"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/20 via-neon-purple/20 to-neon-pink/20" />
          <div className="absolute inset-0 backdrop-blur-sm" />
          
          <div className="relative z-10 py-16 px-8 text-center">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
              Ready to Become a <span className="text-neon-blue">Hero</span>?
            </h2>
            <p className="text-gray-300 mb-8 max-w-xl mx-auto">
              Join thousands of heroes who have already equipped themselves with the finest gear. 
              Your journey starts here.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/register">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple text-white font-semibold text-lg hover:shadow-neon-blue transition-shadow"
                >
                  Create Account
                </motion.button>
              </Link>
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 rounded-full glass border border-white/20 text-white font-semibold text-lg hover:bg-white/10 transition-colors"
                >
                  Contact Us
                </motion.button>
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;