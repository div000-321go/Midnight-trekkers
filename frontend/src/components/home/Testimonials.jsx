import { motion } from 'framer-motion';
import { FiStar, FiUser } from 'react-icons/fi';
import { useState, useEffect } from 'react';
import api from '../../utils/api';

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      const res = await api.get('/reviews/top');
      if (res.data.success && res.data.data.length > 0) {
        setTestimonials(res.data.data);
      } else {
        // Fallback if no reviews
        setTestimonials([]);
      }
    } catch (error) {
      console.error('Error fetching testimonials:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (testimonials.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [testimonials]);

  if (loading) {
    return <div className="py-24 text-center">Loading reviews...</div>;
  }

  if (testimonials.length === 0) {
    return null; // Don't show section if no reviews
  }

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary font-bold tracking-widest uppercase text-sm mb-2 block">Testimonials</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900">
            What Our <span className="text-primary">Trekkers Say</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto relative">
          {/* Navigation Dots */}
          <div className="flex justify-center space-x-2 mb-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${index === currentIndex
                  ? 'w-8 bg-primary'
                  : 'w-2 bg-gray-300 hover:bg-gray-400'
                  }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          <div className="relative overflow-hidden min-h-[300px]">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial._id}
                initial={{ opacity: 0, x: 100 }}
                animate={{
                  opacity: index === currentIndex ? 1 : 0,
                  x: index === currentIndex ? 0 : (index < currentIndex ? -100 : 100),
                  zIndex: index === currentIndex ? 10 : 0,
                  pointerEvents: index === currentIndex ? 'auto' : 'none',
                }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 flex flex-col items-center text-center"
              >
                <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl max-w-3xl w-full border border-gray-100">
                  <div className="flex justify-center mb-6">
                    <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-lg bg-gray-200 flex items-center justify-center">
                      {/* Use generic user icon since we don't have user images in Review model yet */}
                      <FiUser size={40} className="text-gray-400" />
                    </div>
                  </div>

                  <div className="flex justify-center mb-6 text-amber-500 space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <FiStar key={i} fill="currentColor" />
                    ))}
                  </div>

                  <p className="text-gray-600 text-lg md:text-xl italic mb-8 leading-relaxed">
                    "{testimonial.comment}"
                  </p>

                  <div>
                    <h4 className="font-bold text-gray-900 text-lg">{testimonial.name}</h4>
                    <span className="text-primary font-medium text-sm">
                      {testimonial.trek ? testimonial.trek.title : 'Happy Trekker'}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
