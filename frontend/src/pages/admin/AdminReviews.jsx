import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiTrash2, FiStar, FiFilter, FiMessageSquare } from 'react-icons/fi';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import { useSiteSettings } from '../../context/AdminAuthContext';

const AdminReviews = () => {
  const { fetchSettings: triggerGlobalRefresh } = useSiteSettings();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [trekFilter, setTrekFilter] = useState('');

  useEffect(() => {
    fetchReviews();
  }, [trekFilter]);

  const fetchReviews = async () => {
    try {
      // For now, we'll need to get all reviews by fetching from each trek
      const treksRes = await api.get('/treks?limit=100');
      const treks = treksRes.data.data || [];

      const allReviews = [];
      for (const trek of treks) {
        try {
          const reviewsRes = await api.get(`/reviews/trek/${trek._id}`);
          const trekReviews = (reviewsRes.data.data || []).map(review => ({
            ...review,
            trekTitle: trek.title
          }));
          allReviews.push(...trekReviews);
        } catch (error) {
          // Skip if error fetching reviews for this trek
        }
      }

      let filteredReviews = allReviews;
      if (trekFilter) {
        filteredReviews = allReviews.filter(r =>
          r.trekTitle?.toLowerCase().includes(trekFilter.toLowerCase())
        );
      }

      setReviews(filteredReviews.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
    } catch (error) {
      toast.error('Failed to load reviews');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this review?')) return;

    try {
      await api.delete(`/reviews/${id}`);
      toast.success('Review deleted successfully');
      if (triggerGlobalRefresh) await triggerGlobalRefresh();
      fetchReviews();
    } catch (error) {
      toast.error('Failed to delete review');
    }
  };

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-display font-bold text-gray-900 mb-2">Manage Reviews</h1>
        <p className="text-gray-500">Monitor and manage user feedback across all treks</p>
      </motion.div>

      {/* Filter */}
      <div className="mb-6 bg-white p-4 rounded-xl shadow-sm border border-gray-200">
        <div className="relative max-w-md">
          <FiFilter className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            value={trekFilter}
            onChange={(e) => setTrekFilter(e.target.value)}
            placeholder="Filter by trek name..."
            className="w-full pl-10 pr-4 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
          />
        </div>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-32 bg-gray-100 rounded-lg animate-pulse" />
          ))}
        </div>
      ) : reviews.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={review._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => handleDelete(review._id)}
                  className="p-2 bg-red-50 hover:bg-red-100 text-red-500 rounded-full transition-colors shadow-sm"
                  title="Delete Review"
                >
                  <FiTrash2 size={16} />
                </button>
              </div>

              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className="font-bold text-gray-900">{review.name}</h3>
                    <span className="text-xs text-gray-400">•</span>
                    <span className="text-xs text-gray-500">{new Date(review.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div className="text-sm font-medium text-primary flex items-center">
                    <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-xs mr-2 border border-gray-200">
                      {review.trekTitle}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex items-center space-x-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <FiStar
                      key={i}
                      className={`${i < review.rating
                        ? 'text-amber-400 fill-amber-400'
                        : 'text-gray-300'
                        }`}
                      size={16}
                    />
                  ))}
                  <span className="text-sm text-gray-500 ml-2 font-medium">({review.rating}/5)</span>
                </div>
                <div className="relative">
                  <FiMessageSquare className="absolute top-1 left-0 text-gray-300 opacity-50" size={12} />
                  <p className="text-gray-600 pl-5 text-sm leading-relaxed italic">"{review.comment}"</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-xl border border-gray-200">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4 text-gray-400">
            <FiStar size={32} />
          </div>
          <h3 className="text-lg font-medium text-gray-900">No reviews found</h3>
          <p className="mt-1 text-sm text-gray-500">There are no reviews matching your criteria.</p>
        </div>
      )}
    </div>
  );
};

export default AdminReviews;
