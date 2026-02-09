import { motion } from 'framer-motion';
import { FiShield, FiHeart, FiUsers } from 'react-icons/fi';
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
            Inspiring adventurers to explore nature, build confidence, and create unforgettable memories.
          </motion.p>
        </div>
      </section>

      {/* Our Mission */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-display font-bold text-white mb-6">Our Mission</h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              At {siteName}, our mission is to inspire people to explore nature, build confidence, and create unforgettable memories through safe and responsible trekking experiences. We aim to connect adventurers with the beauty of mountains, forts, forests, and trails while promoting respect for nature and local communities.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed italic">
              We believe every trek should not only challenge you physically but also refresh you mentally and spiritually.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80"
              alt="Trekkers on mountain trail"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 mb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">What We Stand For</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Our core values guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ValueCard
              icon={FiShield}
              emoji="🏕️"
              title="Safety First"
              description="Trained trek leaders, proper planning, and reliable equipment for every journey."
            />
            <ValueCard
              icon={FiHeart}
              emoji="🌱"
              title="Eco-Friendly Approach"
              description="We follow responsible trekking practices to keep nature clean and protected."
            />
            <ValueCard
              icon={FiUsers}
              emoji="🤝"
              title="Community Driven"
              description="Building a strong family of passionate trekkers who grow together."
            />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="glass-strong py-20 mb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <StatItem number="50+" label="Successful Treks" />
            <StatItem number="1000+" label="Happy Trekkers" />
            <StatItem number="20+" label="Trail Locations" />
            <StatItem number="4.9" label="Average Rating" />
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-display font-bold text-white mb-8">Our Story</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            {siteName} was born from a shared passion for the outdoors. What started as weekend adventures among friends quickly grew into a community of nature lovers seeking meaningful experiences beyond the ordinary.
          </p>
          <p className="text-gray-400 text-lg leading-relaxed">
            Today, we continue to organize treks that bring together people from all walks of life—students, professionals, families—united by their love for adventure. Our philosophy is simple: The journey matters as much as the destination.
          </p>
        </motion.div>
      </section>
    </div>
  );
};

const ValueCard = ({ icon: Icon, emoji, title, description }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="glass-strong p-8 rounded-2xl text-center hover:scale-105 transition-transform duration-300"
  >
    <div className="text-5xl mb-4">{emoji}</div>
    <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
    <p className="text-gray-400">{description}</p>
  </motion.div>
);

const StatItem = ({ number, label }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
  >
    <div className="text-4xl font-bold gradient-text mb-2">{number}</div>
    <div className="text-gray-400 font-medium uppercase tracking-wider text-sm">{label}</div>
  </motion.div>
);

export default AboutPage;
