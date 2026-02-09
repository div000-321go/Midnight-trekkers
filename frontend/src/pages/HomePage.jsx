import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowDown, FiShield, FiUsers, FiAward, FiMap } from 'react-icons/fi';
import api from '../utils/api';
import TrekCard from '../components/treks/TrekCard';
import HeroSection from '../components/home/HeroSection';
import WhyChooseUs from '../components/home/WhyChooseUs';
import Testimonials from '../components/home/Testimonials';
import CTASection from '../components/home/CTASection';
import { useSiteSettings } from '../context/AdminAuthContext';

const HomePage = () => {
  const { lastSync } = useSiteSettings();
  const [featuredTreks, setFeaturedTreks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedTreks();
  }, [lastSync]);

  const fetchFeaturedTreks = async () => {
    try {
      // First try to get featured treks
      const res = await api.get(`/treks/featured?cb=${Date.now()}`);
      let treks = res.data.data || [];

      // If no featured treks, fallback to showing latest treks
      if (treks.length === 0) {
        const allTreksRes = await api.get(`/treks?limit=6&cb=${Date.now()}`);
        treks = allTreksRes.data.data || [];
      }

      setFeaturedTreks(treks);
    } catch (error) {
      console.error('Error fetching featured treks:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <HeroSection />
      <FeaturedTreksSection treks={featuredTreks} loading={loading} />
      <WhyChooseUs />
      <Testimonials />
      <CTASection />
    </div>
  );
};

const FeaturedTreksSection = ({ treks, loading }) => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Featured <span className="gradient-text">Adventures</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Handpicked treks that promise unforgettable experiences and breathtaking views
          </p>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-96 bg-dark-light rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : treks.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🏔️</div>
            <h3 className="text-2xl font-semibold mb-2">Adventures Coming Soon!</h3>
            <p className="text-gray-400 max-w-md mx-auto">
              We're preparing amazing trekking experiences for you. Check back soon or explore our other offerings.
            </p>
            <Link
              to="/treks"
              className="inline-flex items-center px-6 py-3 mt-6 bg-forest hover:bg-forest-light rounded-lg font-semibold transition-colors"
            >
              Explore All Treks
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {treks.map((trek, index) => (
              <TrekCard key={trek._id} trek={trek} index={index} />
            ))}
          </div>
        )}

        {treks.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              to="/treks"
              className="inline-flex items-center px-8 py-4 bg-forest hover:bg-forest-light rounded-lg font-semibold transition-colors"
            >
              View All Treks
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default HomePage;

