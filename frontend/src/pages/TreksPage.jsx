import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiFilter, FiX, FiSearch, FiSliders } from 'react-icons/fi';
import { useSiteSettings } from '../context/AdminAuthContext';
import api from '../utils/api';
import TrekCard from '../components/treks/TrekCard';

const TreksPage = () => {
  const { lastSync } = useSiteSettings();
  const [searchParams] = useSearchParams();
  const [treks, setTreks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Initialize filters from URL params
  const [filters, setFilters] = useState({
    search: '',
    difficulty: '',
    region: searchParams.get('region') || '',
    category: searchParams.get('category') || '',
    minPrice: '',
    maxPrice: '',
    featured: searchParams.get('featured') || '',
    sort: 'newest',
  });

  // Update filters when URL changes
  useEffect(() => {
    const category = searchParams.get('category') || '';
    const region = searchParams.get('region') || '';
    const featured = searchParams.get('featured') || '';

    setFilters(prev => ({
      ...prev,
      category,
      region,
      featured
    }));
  }, [searchParams]);

  useEffect(() => {
    fetchTreks();
  }, [filters, lastSync]);

  const fetchTreks = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();

      Object.keys(filters).forEach(key => {
        if (filters[key]) {
          params.append(key, filters[key]);
        }
      });

      // Cache buster
      params.append('cb', Date.now());

      const res = await api.get(`/treks?${params.toString()}`);
      setTreks(res.data.data || []);
    } catch (error) {
      console.error('Error fetching treks:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters({ ...filters, [key]: value });
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      difficulty: '',
      region: '',
      category: '',
      minPrice: '',
      maxPrice: '',
      featured: '',
      sort: 'newest',
    });
  };

  const hasActiveFilters = Object.values(filters).some(v => v !== '' && v !== 'newest');

  // Dynamic page title based on filters
  const getPageTitle = () => {
    if (filters.category && filters.region) {
      return `${filters.category} Treks in ${filters.region}`;
    }
    if (filters.category) {
      return `${filters.category} Treks`;
    }
    if (filters.region) {
      return `Treks in ${filters.region}`;
    }
    return 'Discover Adventures';
  };

  return (
    <div className="pt-20 min-h-screen">
      {/* Header with Aurora Gradient */}
      <div className="relative py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-dark-lighter to-dark" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(6,182,212,0.1)_0%,_transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(139,92,246,0.08)_0%,_transparent_50%)]" />

        {/* Bottom border glow */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-aurora-cyan/30 to-transparent" />

        <div className="relative max-w-7xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-display font-bold mb-4"
          >
            <span className="gradient-text">{getPageTitle()}</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg"
          >
            {filters.category
              ? `Explore our ${filters.category.toLowerCase()} trekking experiences`
              : 'Explore our collection of premium trekking experiences'
            }
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`lg:w-72 flex-shrink-0 ${filtersOpen ? 'block' : 'hidden lg:block'}`}
          >
            <div className="sticky top-24 glass-strong rounded-2xl p-6 border border-white/10 hover:border-aurora-cyan/20 transition-colors">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-2">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-aurora-cyan/20 to-aurora-violet/20">
                    <FiSliders className="text-aurora-cyan" />
                  </div>
                  <h2 className="text-xl font-bold">Filters</h2>
                </div>
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="text-sm text-aurora-pink hover:text-aurora-pink/80 transition-colors"
                  >
                    Clear All
                  </button>
                )}
              </div>

              <div className="space-y-6">
                {/* Search */}
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">
                    Search
                  </label>
                  <div className="relative">
                    <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                    <input
                      type="text"
                      value={filters.search}
                      onChange={(e) => handleFilterChange('search', e.target.value)}
                      placeholder="Search treks..."
                      className="w-full pl-10 pr-4 py-3 bg-dark-light/50 border border-white/10 rounded-xl focus:outline-none focus:border-aurora-cyan focus:shadow-glow-cyan transition-all text-white placeholder-gray-500"
                    />
                  </div>
                </div>

                {/* Difficulty */}
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">
                    Difficulty
                  </label>
                  <select
                    value={filters.difficulty}
                    onChange={(e) => handleFilterChange('difficulty', e.target.value)}
                    className="w-full px-4 py-3 bg-dark-light/50 border border-white/10 rounded-xl focus:outline-none focus:border-aurora-cyan transition-all text-white appearance-none cursor-pointer"
                  >
                    <option value="">All Difficulties</option>
                    <option value="Easy">Easy</option>
                    <option value="Moderate">Moderate</option>
                    <option value="Challenging">Challenging</option>
                    <option value="Extreme">Extreme</option>
                  </select>
                </div>

                {/* Category */}
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">
                    Category
                  </label>
                  <select
                    value={filters.category}
                    onChange={(e) => handleFilterChange('category', e.target.value)}
                    className="w-full px-4 py-3 bg-dark-light/50 border border-white/10 rounded-xl focus:outline-none focus:border-aurora-violet transition-all text-white appearance-none cursor-pointer"
                  >
                    <option value="">All Treks</option>
                    <option value="Weekend">Weekend Treks</option>
                    <option value="Corporate">Corporate Treks</option>
                  </select>
                </div>

                {/* Region */}
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">
                    Region
                  </label>
                  <input
                    type="text"
                    value={filters.region}
                    onChange={(e) => handleFilterChange('region', e.target.value)}
                    placeholder="e.g., Himalayas"
                    className="w-full px-4 py-3 bg-dark-light/50 border border-white/10 rounded-xl focus:outline-none focus:border-aurora-cyan transition-all text-white placeholder-gray-500"
                  />
                </div>

                {/* Price Range */}
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">
                    Price Range
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={filters.minPrice}
                      onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                      placeholder="Min"
                      className="w-full px-4 py-3 bg-dark-light/50 border border-white/10 rounded-xl focus:outline-none focus:border-aurora-amber transition-all text-white placeholder-gray-500"
                    />
                    <input
                      type="number"
                      value={filters.maxPrice}
                      onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                      placeholder="Max"
                      className="w-full px-4 py-3 bg-dark-light/50 border border-white/10 rounded-xl focus:outline-none focus:border-aurora-amber transition-all text-white placeholder-gray-500"
                    />
                  </div>
                </div>

                {/* Featured */}
                <div>
                  <label className="flex items-center space-x-3 cursor-pointer group">
                    <div className="relative">
                      <input
                        type="checkbox"
                        checked={filters.featured === 'true'}
                        onChange={(e) => handleFilterChange('featured', e.target.checked ? 'true' : '')}
                        className="sr-only"
                      />
                      <div className={`w-5 h-5 rounded border-2 transition-all flex items-center justify-center ${filters.featured === 'true'
                        ? 'bg-gradient-to-r from-aurora-cyan to-aurora-violet border-transparent'
                        : 'border-white/20 group-hover:border-aurora-cyan/50'
                        }`}>
                        {filters.featured === 'true' && (
                          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                    </div>
                    <span className="text-sm text-gray-300 group-hover:text-white transition-colors">Featured Only</span>
                  </label>
                </div>

                {/* Sort */}
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">
                    Sort By
                  </label>
                  <select
                    value={filters.sort}
                    onChange={(e) => handleFilterChange('sort', e.target.value)}
                    className="w-full px-4 py-3 bg-dark-light/50 border border-white/10 rounded-xl focus:outline-none focus:border-aurora-cyan transition-all text-white appearance-none cursor-pointer"
                  >
                    <option value="newest">Newest</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                </div>
              </div>
            </div>
          </motion.aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Mobile Filter Toggle */}
            <div className="lg:hidden mb-6">
              <button
                onClick={() => setFiltersOpen(!filtersOpen)}
                className="flex items-center space-x-2 px-4 py-3 glass-strong rounded-xl border border-white/10 hover:border-aurora-cyan/30 transition-all"
              >
                {filtersOpen ? <FiX className="text-aurora-pink" /> : <FiFilter className="text-aurora-cyan" />}
                <span>{filtersOpen ? 'Close Filters' : 'Show Filters'}</span>
              </button>
            </div>

            {/* Results */}
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="h-96 rounded-2xl overflow-hidden">
                    <div className="w-full h-full bg-dark-light shimmer" />
                  </div>
                ))}
              </div>
            ) : treks.length > 0 ? (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mb-6 flex items-center justify-between"
                >
                  <span className="text-gray-400">
                    Found <span className="text-aurora-cyan font-semibold">{treks.length}</span> {treks.length === 1 ? 'trek' : 'treks'}
                  </span>
                </motion.div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {treks.map((trek, index) => (
                    <TrekCard key={trek._id} trek={trek} index={index} />
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-20 glass-strong rounded-2xl border border-white/10">
                <div className="text-6xl mb-4">🏔️</div>
                <p className="text-gray-400 text-lg mb-4">No treks found matching your criteria</p>
                <button
                  onClick={clearFilters}
                  className="px-6 py-3 bg-gradient-to-r from-aurora-cyan to-aurora-violet rounded-xl font-semibold text-white hover:opacity-90 transition-opacity"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TreksPage;
