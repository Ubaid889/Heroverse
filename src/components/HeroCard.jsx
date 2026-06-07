import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';

const HeroCard = ({ hero, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -10 }}
      className="group relative"
    >
      <Link to={`/heroes/${hero.id}`}>
        <div className="relative overflow-hidden rounded-2xl glass-strong">
          {/* Hero Image */}
          <div className="relative aspect-[3/4] overflow-hidden">
            <img
              src={hero.image}
              alt={hero.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent" />
            
            {/* Hover Glow Effect */}
            <div 
              className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-500"
              style={{
                background: `radial-gradient(circle at center, ${hero.color} 0%, transparent 70%)`
              }}
            />
          </div>

          {/* Content */}
          <div className="absolute bottom-0 left-0 right-0 p-6">
            {/* Status Indicator */}
            <div className="flex items-center space-x-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs text-gray-400 uppercase tracking-wider">
                {hero.status}
              </span>
            </div>

            {/* Hero Name */}
            <h3 className="text-2xl font-display font-bold text-white mb-1 group-hover:text-neon-blue transition-colors">
              {hero.name}
            </h3>

            {/* Alias */}
            <p className="text-sm text-gray-400 mb-3">{hero.alias}</p>

            {/* Powers Preview */}
            <div className="flex flex-wrap gap-2 mb-4">
              {hero.powers.slice(0, 2).map((power, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-full text-xs font-medium glass text-gray-300"
                >
                  {power}
                </span>
              ))}
              {hero.powers.length > 2 && (
                <span className="px-3 py-1 rounded-full text-xs font-medium glass text-neon-blue">
                  +{hero.powers.length - 2} more
                </span>
              )}
            </div>

            {/* View Button */}
            <div className="flex items-center space-x-2 text-neon-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
              <span className="text-sm font-medium">View Profile</span>
              <FiArrowRight className="text-lg" />
            </div>
          </div>

          {/* Border Glow */}
          <div 
            className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{
              boxShadow: `inset 0 0 30px ${hero.color}20`
            }}
          />
        </div>
      </Link>
    </motion.div>
  );
};

export default HeroCard;