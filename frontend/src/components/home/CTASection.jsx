import { motion } from 'framer-motion';
import { FiCheck } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useSiteSettings } from '../../context/AdminAuthContext';

const CTASection = () => {
  const { settings } = useSiteSettings();

  const features = [
    "Expert-led mountain expeditions",
    "Verified safety protocols",
    "Small groups for personalized care",
    "Eco-friendly trekking practices"
  ];

  return (
    <section className="py-20 bg-gray-900 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-primary rounded-3xl p-8 md:p-16 overflow-hidden relative shadow-2xl">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="max-w-2xl text-center lg:text-left">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl font-display font-bold text-white mb-6 leading-tight"
              >
                {settings.ctaTitle}
              </motion.h2>
              <p className="text-white/80 text-lg mb-8">
                {settings.ctaDescription}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center text-white/90 text-sm font-medium">
                    <div className="bg-white/20 p-1 rounded-full mr-3">
                      <FiCheck size={14} className="text-white" />
                    </div>
                    {feature}
                  </div>
                ))}
              </div>

              <Link
                to="/contact"
                className="inline-block px-10 py-4 bg-white text-primary font-bold rounded-lg hover:bg-gray-100 transition-all shadow-xl hover:-translate-y-1"
              >
                {settings.ctaButtonText}
              </Link>
            </div>

            <div className="hidden lg:block relative">
              <div className="w-80 h-80 rounded-2xl overflow-hidden shadow-2xl border-4 border-white/20 rotate-3">
                <img
                  src="/cta-image.jpg"
                  alt="Trekking"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://images.unsplash.com/photo-1551632432-c72874c61587?w=800&q=80";
                  }}
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-xl bg-white p-4 shadow-2xl -rotate-6 hidden lg:block">
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <span className="text-2xl font-bold text-primary leading-none">100+</span>
                  <span className="text-[10px] font-bold text-gray-500 uppercase mt-1">Routes</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
