import Review from '../models/Review.js';
import Trek from '../models/Trek.js';

// @desc    Get top rated reviews across all treks
// @route   GET /api/reviews/top
// @access  Public
export const getTopReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ rating: { $gte: 4 } })
      .sort({ createdAt: -1 })
      .limit(6)
      .populate('trek', 'title location');

    res.json({
      success: true,
      count: reviews.length,
      data: reviews
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

// @desc    Get reviews for a trek
// @route   GET /api/reviews/trek/:trekId
// @access  Public
export const getTrekReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ trek: req.params.trekId })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: reviews.length,
      data: reviews
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

// @desc    Create review (Public)
// @route   POST /api/reviews
// @access  Public
export const createReview = async (req, res) => {
  try {
    const { trek, name, rating, comment } = req.body;

    // Validation
    if (!trek || !name || !rating || !comment) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields'
      });
    }

    // Validate name
    if (name.trim().length < 2 || name.trim().length > 50) {
      return res.status(400).json({
        success: false,
        message: 'Name must be between 2 and 50 characters'
      });
    }

    // Validate rating
    if (!Number.isInteger(Number(rating)) || rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: 'Rating must be an integer between 1 and 5'
      });
    }

    // Validate comment
    if (comment.trim().length < 10 || comment.trim().length > 1000) {
      return res.status(400).json({
        success: false,
        message: 'Comment must be between 10 and 1000 characters'
      });
    }

    // Check if trek exists
    const trekExists = await Trek.findById(trek);
    if (!trekExists) {
      return res.status(404).json({
        success: false,
        message: 'Trek not found'
      });
    }

    // Create review
    const review = await Review.create({
      trek,
      name: name.trim(),
      rating: Number(rating),
      comment: comment.trim()
    });

    res.status(201).json({
      success: true,
      message: 'Review submitted successfully',
      data: review
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', ')
      });
    }
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

// @desc    Delete review (Admin only)
// @route   DELETE /api/reviews/:id
// @access  Private/Admin
export const deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found'
      });
    }

    await review.deleteOne();

    res.json({
      success: true,
      message: 'Review deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

