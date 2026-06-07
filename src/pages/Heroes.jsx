import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { FiSearch, FiFilter, FiX } from 'react-icons/fi';
import HeroCard from '../components/HeroCard';
import { heroes, searchHeroes } from '../data/heroes';

const Heroes = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAffiliation, setSelectedAffiliation] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  const affiliations = ['all', 'Justice Legion', 'Avengers Alliance', 'Defenders', 'Independent'];

  const filteredHeroes = useMemo(() => {
    let result = heroes;

    if (searchQuery) {
      result = searchHeroes(searchQuery);
    }

    if (selectedAffiliation !== 'all') {
      result = result.filter(hero => hero.affiliation === selectedAffiliation);
    }

    return result;
  }, [searchQuery, selectedAffiliation]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Banner */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-800 to-dark-900" />
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-64 h-64 bg-neon-blue/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-neon-purple/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-display font-bold mb-4"
          >
            Meet the <span className="text-neon-blue">Heroes</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg"
          >
            Discover the legendary protectors of our universe. Each hero brings unique powers 
            and abilities to fight for justice and peace.
          </motion.p>
        </div>
      </section>

      {/* Search and Filter Bar */}
      <section className="px-4 mb-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative w-full md:w-96">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search heroes by name, alias, or power..."
                className="w-full pl-12 pr-4 py-3 rounded-xl bg-dark-800 border border-dark-600 text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                >
                  <FiX />
                </button>
              )}
            </div>

            {/* Filter Toggle (Mobile) */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden flex items-center space-x-2 px-4 py-3 rounded-xl glass text-white"
            >
              <FiFilter />
              <span>Filters</span>
            </button>

            {/* Results Count */}
            <div className="hidden md:block text-gray-400">
              Showing <span className="text-neon-blue font-semibold">{filteredHeroes.length}</span> heroes
            </div>
          </div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{
              opacity: showFilters ? 1 : 1,
              height: showFilters ? 'auto' : 0
            }}
            className={`md:flex gap-4 mt-4 overflow-hidden ${showFilters ? 'block' : 'hidden md:flex'}`}
          >
            <div className="flex flex-wrap gap-2">
              {affiliations.map((affiliation) => (
                <button
                  key={affiliation}
                  onClick={() => setSelectedAffiliation(affiliation)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    selectedAffiliation === affiliation
                      ? 'bg-neon-blue text-white'
                      : 'glass text-gray-300 hover:bg-white/10'
                  }`}
                >
                  {affiliation === 'all' ? 'All Teams' : affiliation}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Heroes Grid */}
      <section className="px-4 pb-20">
        <div className="max-w-7xl mx-auto">
          {filteredHeroes.length > 0 ? (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filteredHeroes.map((hero, index) => (
                <HeroCard key={hero.id} hero={hero} index={index} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="text-6xl mb-4">🦸</div>
              <h3 className="text-xl font-semibold mb-2">No Heroes Found</h3>
              <p className="text-gray-400">Try adjusting your search or filters</p>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Heroes;