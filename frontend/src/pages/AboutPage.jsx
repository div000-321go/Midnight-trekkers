import { motion } from 'framer-motion';
import { FiTarget, FiUsers, FiAward, FiHeart } from 'react-icons/fi';
import { useSiteSettings } from '../context/AdminAuthContext';

const AboutPage = () => {
  const { settings } = useSiteSettings();
  const siteName = settings?.siteName || 'Midnight Trekkers';

  return (
    <div className="pb-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gray-900 text-white overflow-hidden mb-20">
        <div className="absolute inset-0 z-0 opacity-40">
          <img
            src="https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1920&q=80"
            alt="Mountains"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-bold mb-6"
          >
            About {siteName}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
          >
            We are a team of passionate mountaineers dedicated to showing you the Himalayas like never before. Safety, sustainability, and soul-stirring adventures are at our core.
          </motion.p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-display font-bold text-gray-900 mb-6">Our Mission</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              To make the transformative power of the Himalayas accessible to everyone while forcefully advocating for the preservation of these fragile ecosystems. We believe that every step taken in the mountains should leave a positive impact on both the trekker and the terrain.
            </p>
            <ul className="space-y-4">
              <ValueItem icon={FiTarget} title="Safety First" desc="Certified guides and top-tier equipment for every expedition." />
              <ValueItem icon={FiHeart} title="Eco-Conscious" desc="Strict zero-waste policies to protect our pristine trails." />
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80"
              alt="Climbers"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Team Stats */}
      <section className="bg-gray-50 py-20 mb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <StatItem number="50+" label="Experienced Guides" />
            <StatItem number="10k+" label="Happy Trekkers" />
            <StatItem number="200+" label="Successful Expeditions" />
            <StatItem number="4.9" label="Average Rating" />
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-display font-bold text-gray-900 mb-8">Our Story</h2>
        <p className="text-gray-600 text-lg leading-relaxed mb-6">
          {siteName} was born around a campfire in the Kedarkantha base camp. Founders Vitthal and Haris realized that while many companies offered treks, few offered true immersive experiences that respected both the local culture and the climbers' spirit.
        </p>
        <p className="text-gray-600 text-lg leading-relaxed">
          From humble beginnings with just two tents and a passion for the peaks, we've grown into one of the most trusted names in the industry. But our core philosophy remains unchanged: The mountain is not something to conquer, but something to be embraced.
        </p>
      </section>
    </div>
  );
};

const ValueItem = ({ icon: Icon, title, desc }) => (
  <div className="flex items-start">
    <div className="mr-4 mt-1 bg-red-50 p-3 rounded-lg text-primary">
      <Icon size={20} />
    </div>
    <div>
      <h4 className="font-bold text-gray-900">{title}</h4>
      <p className="text-gray-500 text-sm">{desc}</p>
    </div>
  </div>
);

const StatItem = ({ number, label }) => (
  <div>
    <div className="text-4xl font-bold text-primary mb-2">{number}</div>
    <div className="text-gray-500 font-medium uppercase tracking-wider text-sm">{label}</div>
  </div>
);

export default AboutPage;
