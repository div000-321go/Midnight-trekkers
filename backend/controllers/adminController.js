import Admin from '../models/User.js';
import Trek from '../models/Trek.js';
import Review from '../models/Review.js';

// @desc    Get dashboard stats
// @route   GET /api/admin/stats
// @access  Private/Admin
export const getStats = async (req, res) => {
  try {
    const totalAdmins = await Admin.countDocuments();
    const totalTreks = await Trek.countDocuments();
    const totalReviews = await Review.countDocuments();
    const featuredTreks = await Trek.countDocuments({ featured: true });

    // Get recent treks
    const recentTreks = await Trek.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select('title createdAt rating');

    // Get popular treks
    const popularTreks = await Trek.find()
      .sort({ rating: -1, numReviews: -1 })
      .limit(5)
      .select('title rating numReviews');

    // Monthly growth (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const monthlyTreks = await Trek.aggregate([
      {
        $match: {
          createdAt: { $gte: sixMonthsAgo }
        }
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' }
          },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { '_id.year': 1, '_id.month': 1 }
      }
    ]);

    res.json({
      success: true,
      data: {
        totalAdmins,
        totalTreks,
        totalReviews,
        featuredTreks,
        recentTreks,
        popularTreks,
        monthlyTreks
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

