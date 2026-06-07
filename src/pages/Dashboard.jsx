import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiUser, FiShoppingCart, FiHeart, FiPackage, FiSettings, FiLogOut, FiCreditCard, FiBell, FiTrendingUp, FiDollarSign, FiStar } from 'react-icons/fi';
import { useAuthStore, useCartStore, useWishlistStore } from '../store';
import { formatPrice } from '../data/products';

const Dashboard = () => {
  const { user, logout } = useAuthStore();
  const cartItems = useCartStore(state => state.items);
  const cartTotal = useCartStore(state => state.getTotal());
  const wishlistItems = useWishlistStore(state => state.items);

  const stats = [
    { label: 'Total Orders', value: '12', icon: FiPackage, color: 'neon-blue' },
    { label: 'Cart Value', value: formatPrice(cartTotal), icon: FiDollarSign, color: 'neon-green' },
    { label: 'Wishlist', value: wishlistItems.length.toString(), icon: FiHeart, color: 'neon-pink' },
    { label: 'Rewards', value: '2,500', icon: FiStar, color: 'neon-orange' },
  ];

  const recentOrders = [
    { id: 'HV-2024-001', date: 'Dec 15, 2024', status: 'Delivered', total: 2500000, items: 2 },
    { id: 'HV-2024-002', date: 'Dec 10, 2024', status: 'Shipped', total: 1800000, items: 1 },
    { id: 'HV-2024-003', date: 'Dec 5, 2024', status: 'Processing', total: 450000, items: 3 },
  ];

  const sidebarLinks = [
    { icon: FiUser, label: 'Profile', href: '#profile' },
    { icon: FiPackage, label: 'Orders', href: '#orders' },
    { icon: FiHeart, label: 'Wishlist', href: '/wishlist' },
    { icon: FiCreditCard, label: 'Payment', href: '#payment' },
    { icon: FiSettings, label: 'Settings', href: '#settings' },
    { icon: FiBell, label: 'Notifications', href: '#notifications' },
  ];

  return (
    <div className="min-h-screen pt-20">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-display font-bold mb-2">
            Welcome back, <span className="text-neon-blue">{user?.name || 'Hero'}!</span>
          </h1>
          <p className="text-gray-400">Manage your account and track your orders</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="glass-strong rounded-2xl p-6 sticky top-24">
              {/* Avatar */}
              <div className="text-center mb-6">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-neon-blue to-neon-purple mx-auto flex items-center justify-center mb-4">
                  <span className="text-3xl font-display font-bold text-white">
                    {user?.name?.charAt(0).toUpperCase() || 'H'}
                  </span>
                </div>
                <h2 className="font-semibold text-lg">{user?.name || 'Hero'}</h2>
                <p className="text-sm text-gray-400">{user?.email}</p>
              </div>

              {/* Navigation */}
              <nav className="space-y-2">
                {sidebarLinks.map((link) => (
                  <Link
                    key={link.label}
                    to={link.href}
                    className="flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-300 hover:bg-white/5 hover:text-white transition-colors"
                  >
                    <link.icon className="text-gray-400" />
                    <span>{link.label}</span>
                  </Link>
                ))}
              </nav>

              {/* Logout */}
              <button
                onClick={logout}
                className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-colors mt-4"
              >
                <FiLogOut />
                <span>Logout</span>
              </button>
            </div>
          </motion.div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="glass rounded-xl p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-${stat.color}/20 flex items-center justify-center`}>
                      <stat.icon className={`text-${stat.color}`} />
                    </div>
                    <FiTrendingUp className="text-gray-500" />
                  </div>
                  <h3 className="text-2xl font-display font-bold mb-1">{stat.value}</h3>
                  <p className="text-sm text-gray-400">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            {/* Recent Orders */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="glass rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">Recent Orders</h2>
                <Link to="#orders" className="text-neon-blue text-sm hover:underline">
                  View all
                </Link>
              </div>

              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <div
                    key={order.id}
                    className="flex items-center justify-between p-4 rounded-xl bg-dark-800/50 hover:bg-dark-800 transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-xl bg-neon-blue/20 flex items-center justify-center">
                        <FiPackage className="text-neon-blue" />
                      </div>
                      <div>
                        <p className="font-medium">{order.id}</p>
                        <p className="text-sm text-gray-400">{order.date} • {order.items} items</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{formatPrice(order.total)}</p>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        order.status === 'Delivered'
                          ? 'bg-green-500/20 text-green-400'
                          : order.status === 'Shipped'
                          ? 'bg-blue-500/20 text-blue-400'
                          : 'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="glass rounded-2xl p-6"
            >
              <h2 className="text-xl font-semibold mb-6">Quick Actions</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Link
                  to="/shop"
                  className="p-4 rounded-xl bg-dark-800/50 hover:bg-dark-800 transition-colors text-center group"
                >
                  <div className="w-12 h-12 rounded-full bg-neon-blue/20 mx-auto mb-3 flex items-center justify-center group-hover:bg-neon-blue/30 transition-colors">
                    <FiShoppingCart className="text-neon-blue" />
                  </div>
                  <span className="text-sm">Browse Shop</span>
                </Link>
                <Link
                  to="/wishlist"
                  className="p-4 rounded-xl bg-dark-800/50 hover:bg-dark-800 transition-colors text-center group"
                >
                  <div className="w-12 h-12 rounded-full bg-neon-pink/20 mx-auto mb-3 flex items-center justify-center group-hover:bg-neon-pink/30 transition-colors">
                    <FiHeart className="text-neon-pink" />
                  </div>
                  <span className="text-sm">Wishlist</span>
                </Link>
                <Link
                  to="/cart"
                  className="p-4 rounded-xl bg-dark-800/50 hover:bg-dark-800 transition-colors text-center group"
                >
                  <div className="w-12 h-12 rounded-full bg-neon-green/20 mx-auto mb-3 flex items-center justify-center group-hover:bg-neon-green/30 transition-colors">
                    <FiShoppingCart className="text-neon-green" />
                  </div>
                  <span className="text-sm">View Cart</span>
                </Link>
                <Link
                  to="/heroes"
                  className="p-4 rounded-xl bg-dark-800/50 hover:bg-dark-800 transition-colors text-center group"
                >
                  <div className="w-12 h-12 rounded-full bg-neon-purple/20 mx-auto mb-3 flex items-center justify-center group-hover:bg-neon-purple/30 transition-colors">
                    <FiUser className="text-neon-purple" />
                  </div>
                  <span className="text-sm">Explore Heroes</span>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;