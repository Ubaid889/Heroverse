import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiGithub, FiTwitter, FiInstagram, FiYoutube, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    navigation: [
      { label: 'Home', path: '/' },
      { label: 'Heroes', path: '/heroes' },
      { label: 'Shop', path: '/shop' },
      { label: 'Contact', path: '/contact' },
    ],
    categories: [
      { label: 'Hero Suits', path: '/shop?category=suits' },
      { label: 'Weapons', path: '/shop?category=weapons' },
      { label: 'Gadgets', path: '/shop?category=gadgets' },
      { label: 'Tech', path: '/shop?category=tech' },
    ],
    support: [
      { label: 'FAQ', path: '#' },
      { label: 'Shipping', path: '#' },
      { label: 'Returns', path: '#' },
      { label: 'Privacy Policy', path: '#' },
    ],
  };

  const socialLinks = [
    { icon: FiTwitter, url: '#', label: 'Twitter' },
    { icon: FiInstagram, url: '#', label: 'Instagram' },
    { icon: FiYoutube, url: '#', label: 'YouTube' },
    { icon: FiGithub, url: '#', label: 'GitHub' },
  ];

  return (
    <footer className="relative mt-20">
      {/* Gradient Line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink" />
      
      <div className="bg-dark-800 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 mb-12">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <Link to="/" className="flex items-center space-x-2 mb-6">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className="w-12 h-12 rounded-full bg-gradient-to-br from-neon-blue via-neon-purple to-neon-pink flex items-center justify-center"
                >
                  <span className="text-white font-display font-bold text-2xl">H</span>
                </motion.div>
                <span className="text-3xl font-display font-bold bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
                  HeroVerse
                </span>
              </Link>
              <p className="text-gray-400 mb-6 max-w-md">
                The ultimate destination for superhero gear, gadgets, and technology. 
                Join the league of heroes and equip yourself with the finest equipment 
                from across the multiverse.
              </p>
              
              {/* Newsletter */}
              <div className="mb-6">
                <h4 className="text-white font-semibold mb-4">Subscribe to Newsletter</h4>
                <div className="flex">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-3 rounded-l-lg bg-dark-700 border border-dark-600 text-white text-sm focus:outline-none focus:border-neon-blue"
                  />
                  <button className="px-6 py-3 rounded-r-lg bg-gradient-to-r from-neon-blue to-neon-purple text-white font-medium hover:shadow-neon-blue transition-shadow">
                    Subscribe
                  </button>
                </div>
              </div>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-gray-400">
                  <FiMail className="text-neon-blue" />
                  <span className="text-sm">contact@heroverse.com</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-400">
                  <FiPhone className="text-neon-blue" />
                  <span className="text-sm">+1 (555) HERO-001</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-400">
                  <FiMapPin className="text-neon-blue" />
                  <span className="text-sm">Hero Tower, Metropolis City</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-semibold mb-6 flex items-center">
                <span className="w-1 h-5 bg-neon-blue mr-2 rounded-full" />
                Navigation
              </h4>
              <ul className="space-y-3">
                {footerLinks.navigation.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-gray-400 hover:text-neon-blue transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Categories */}
            <div>
              <h4 className="text-white font-semibold mb-6 flex items-center">
                <span className="w-1 h-5 bg-neon-purple mr-2 rounded-full" />
                Categories
              </h4>
              <ul className="space-y-3">
                {footerLinks.categories.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-gray-400 hover:text-neon-purple transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="text-white font-semibold mb-6 flex items-center">
                <span className="w-1 h-5 bg-neon-pink mr-2 rounded-full" />
                Support
              </h4>
              <ul className="space-y-3">
                {footerLinks.support.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-gray-400 hover:text-neon-pink transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-dark-600 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              {/* Copyright */}
              <p className="text-gray-500 text-sm">
                © {currentYear} HeroVerse. All rights reserved. Built with ⚡ by heroes.
              </p>

              {/* Social Links */}
              <div className="flex items-center space-x-4">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.url}
                    whileHover={{ scale: 1.2, y: -2 }}
                    className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-white hover:bg-neon-blue/20 transition-colors"
                  >
                    <social.icon size={18} />
                  </motion.a>
                ))}
              </div>

              {/* Payment Methods */}
              <div className="flex items-center space-x-3">
                <span className="text-gray-500 text-sm">Payment:</span>
                <div className="flex space-x-2">
                  {['Visa', 'MC', 'PayPal', 'ETH'].map((method) => (
                    <span
                      key={method}
                      className="px-2 py-1 rounded bg-dark-700 text-gray-400 text-xs"
                    >
                      {method}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Animated Particles Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full"
            style={{
              background: i % 2 === 0 ? '#00d4ff' : '#8b5cf6',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
    </footer>
  );
};

export default Footer;