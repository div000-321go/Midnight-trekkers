import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMapPin, FiClock, FiStar, FiTrendingUp, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { useSiteSettings } from '../context/AdminAuthContext';
import ReviewSection from '../components/treks/ReviewSection';
import BookingModal from '../components/treks/BookingModal';

const difficultyColors = {
  Easy: 'bg-green-500/20 text-green-400 border-green-500/30',
  Moderate: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  Challenging: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  Extreme: 'bg-red-500/20 text-red-400 border-red-500/30',
};

const TrekDetailPage = () => {
  const { id } = useParams();
  const { lastSync } = useSiteSettings();
  const [trek, setTrek] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  useEffect(() => {
    fetchTrek();
  }, [id, lastSync]);

  const fetchTrek = async () => {
    try {
      const res = await api.get(`/treks/${id}`);
      setTrek(res.data.data);
    } catch (error) {
      toast.error('Failed to load trek details');
    } finally {
      setLoading(false);
    }
  };

  const nextImage = () => {
    if (trek?.images?.length) {
      setCurrentImageIndex((prev) => (prev + 1) % trek.images.length);
    }
  };

  const prevImage = () => {
    if (trek?.images?.length) {
      setCurrentImageIndex((prev) => (prev - 1 + trek.images.length) % trek.images.length);
    }
  };

  if (loading) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-forest"></div>
      </div>
    );
  }

  if (!trek) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Trek not found</h2>
          <Link to="/treks" className="text-forest-light hover:text-forest-lighter">
            Back to Treks
          </Link>
        </div>
      </div>
    );
  }

  const mainImage = trek.images?.[currentImageIndex]?.url || trek.images?.[0]?.url || 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920';

  return (
    <div className="pt-20 min-h-screen">
      {/* Hero Image */}
      <div className="relative h-[60vh] overflow-hidden">
        <img
          src={mainImage}
          alt={trek.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent" />

        {/* Image Navigation */}
        {trek.images?.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 glass-strong rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
            >
              <FiChevronLeft size={24} />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 glass-strong rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
            >
              <FiChevronRight size={24} />
            </button>
          </>
        )}

        {/* Image Indicators */}
        {trek.images?.length > 1 && (
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {trek.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${index === currentImageIndex ? 'bg-white w-8' : 'bg-white/50'
                  }`}
              />
            ))}
          </div>
        )}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <div>
              <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">{trek.title}</h1>
              <div className="flex items-center space-x-4 text-gray-400 mb-6">
                <div className="flex items-center space-x-1">
                  <FiMapPin />
                  <span>{trek.location}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <FiClock />
                  <span>{trek.duration.days} Days / {trek.duration.nights} Nights</span>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-semibold border ${difficultyColors[trek.difficulty] || difficultyColors.Moderate
                  }`}>
                  {trek.difficulty}
                </div>
              </div>
              <div className="flex items-center space-x-1 mb-6">
                <FiStar className="text-yellow-400 fill-yellow-400" />
                <span className="font-semibold text-lg">{trek.rating || 0}</span>
                <span className="text-gray-400">({trek.numReviews || 0} reviews)</span>
              </div>
            </div>

            {/* Description */}
            <div className="glass-strong rounded-xl p-6 border border-white/10">
              <h2 className="text-2xl font-bold mb-4">About This Trek</h2>
              <div
                className="rich-content text-gray-300 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: trek.description }}
              />
            </div>

            {/* Itinerary */}
            {trek.itinerary && trek.itinerary.length > 0 && (
              <div className="glass-strong rounded-xl p-6 border border-white/10">
                <h2 className="text-2xl font-bold mb-6">Itinerary</h2>
                <div className="space-y-6">
                  {trek.itinerary.map((day, index) => (
                    <div key={index} className="relative pl-8 border-l-2 border-forest/30">
                      <div className="absolute -left-2 top-0 w-4 h-4 bg-forest rounded-full" />
                      <div className="mb-2">
                        <span className="text-forest-light font-semibold">Day {day.day}</span>
                        <h3 className="text-xl font-bold mt-1">{day.title}</h3>
                      </div>
                      <p className="text-gray-300 mb-2">{day.description}</p>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                        {day.altitude && (
                          <span className="flex items-center space-x-1">
                            <FiTrendingUp />
                            <span>Altitude: {day.altitude}m</span>
                          </span>
                        )}
                        {day.distance && <span>Distance: {day.distance}km</span>}
                        {day.duration && <span>Duration: {day.duration}</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Inclusions & Exclusions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {trek.inclusions && trek.inclusions.length > 0 && (
                <div className="glass-strong rounded-xl p-6 border border-white/10">
                  <h2 className="text-xl font-bold mb-4">Inclusions</h2>
                  <ul className="space-y-2">
                    {trek.inclusions.map((item, index) => (
                      <li key={index} className="flex items-start space-x-2 text-gray-300">
                        <span className="text-forest-light mt-1">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {trek.exclusions && trek.exclusions.length > 0 && (
                <div className="glass-strong rounded-xl p-6 border border-white/10">
                  <h2 className="text-xl font-bold mb-4">Exclusions</h2>
                  <ul className="space-y-2">
                    {trek.exclusions.map((item, index) => (
                      <li key={index} className="flex items-start space-x-2 text-gray-300">
                        <span className="text-red-400 mt-1">✗</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Things to Carry */}
            {trek.thingsToCarry && trek.thingsToCarry.length > 0 && (
              <div className="glass-strong rounded-xl p-6 border border-white/10">
                <h2 className="text-xl font-bold mb-4">Things to Carry</h2>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {trek.thingsToCarry.map((item, index) => (
                    <li key={index} className="flex items-center space-x-2 text-gray-300">
                      <span className="text-forest-light">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Reviews */}
            <ReviewSection trekId={id} />
          </div>

          {/* Sidebar - Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 glass-strong rounded-xl p-6 border border-white/10">
              <div className="text-center mb-6">
                <div className="text-4xl font-bold gradient-text mb-2">
                  ₹{trek.price.toLocaleString()}
                </div>
                <div className="text-gray-400">per person</div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Duration</span>
                  <span className="font-semibold">{trek.duration.days} Days</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Max Altitude</span>
                  <span className="font-semibold">{trek.maxAltitude}m</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Difficulty</span>
                  <span className="font-semibold">{trek.difficulty}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Group Size</span>
                  <span className="font-semibold">Up to {trek.maxGroupSize}</span>
                </div>
                {trek.bestSeason && trek.bestSeason.length > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Best Season</span>
                    <span className="font-semibold">{trek.bestSeason.join(', ')}</span>
                  </div>
                )}
              </div>

              <button
                onClick={() => setBookingModalOpen(true)}
                className="w-full py-4 bg-forest hover:bg-forest-light rounded-lg font-semibold transition-colors mb-4 text-white"
              >
                Book Now
              </button>

              <div className="text-center text-sm text-content-muted">
                No payment required. Contact us for booking.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        trek={trek}
      />
    </div>
  );
};

export default TrekDetailPage;

