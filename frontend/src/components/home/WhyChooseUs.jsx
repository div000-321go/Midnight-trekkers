import { motion } from 'framer-motion';
import { FiShield, FiUsers, FiAward, FiMap, FiHeart, FiTrendingUp } from 'react-icons/fi';

const features = [
  {
    icon: FiShield,
    title: 'Safety First',
    description: 'Expert guides and comprehensive safety protocols ensure your adventure is secure.',
  },
  {
    icon: FiUsers,
    title: 'Expert Guides',
    description: 'Our certified guides have years of experience and deep local knowledge.',
  },
  {
    icon: FiAward,
    title: 'Premium Experience',
    description: 'Handpicked routes and premium accommodations for an unforgettable journey.',
  },
  {
    icon: FiMap,
    title: 'Diverse Routes',
    description: 'From easy walks to extreme expeditions, we have treks for every level.',
  },
  {
    icon: FiHeart,
    title: 'Sustainable Travel',
    description: "We're committed to preserving nature and supporting local communities.",
  },
  {
    icon: FiTrendingUp,
    title: 'Best Value',
    description: 'Competitive pricing with no hidden costs. What you see is what you get.',
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary font-bold tracking-widest uppercase text-sm mb-2 block">Our Promise</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 mb-6">
            Why Choose <span className="text-primary">Us</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            We&apos;re not just a trekking company. We&apos;re your partners in adventure, dedicated to making every step count.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group p-8 bg-white border border-gray-100 rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300 relative overflow-hidden"
              >
                {/* Hover decorative background */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-green-50 rounded-bl-full -mr-12 -mt-12 transition-transform group-hover:scale-150 duration-500 z-0" />

                <div className="relative z-10">
                  <div className="w-14 h-14 bg-green-50 rounded-lg flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <Icon size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-500 leading-relaxed group-hover:text-gray-600">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
