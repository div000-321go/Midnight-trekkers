import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  trek: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Trek',
    required: [true, 'Review must belong to a trek']
  },
  name: {
    type: String,
    required: [true, 'Please provide your name'],
    trim: true,
    maxlength: [50, 'Name cannot exceed 50 characters']
  },
  rating: {
    type: Number,
    required: [true, 'Please provide a rating'],
    min: [1, 'Rating must be at least 1'],
    max: [5, 'Rating cannot exceed 5']
  },
  comment: {
    type: String,
    required: [true, 'Please provide a comment'],
    trim: true,
    minlength: [10, 'Comment must be at least 10 characters'],
    maxlength: [1000, 'Comment cannot exceed 1000 characters']
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Calculate average rating after saving review
reviewSchema.statics.calculateAverageRating = async function(trekId) {
  const stats = await this.aggregate([
    {
      $match: { trek: trekId }
    },
    {
      $group: {
        _id: '$trek',
        numReviews: { $sum: 1 },
        avgRating: { $avg: '$rating' }
      }
    }
  ]);

  try {
    const Trek = mongoose.model('Trek');
    await Trek.findByIdAndUpdate(trekId, {
      rating: stats.length > 0 ? Math.round(stats[0].avgRating * 10) / 10 : 0,
      numReviews: stats.length > 0 ? stats[0].numReviews : 0
    });
  } catch (error) {
    console.error('Error calculating average rating:', error);
  }
};

// Update trek rating after save
reviewSchema.post('save', function() {
  this.constructor.calculateAverageRating(this.trek);
});

// Update trek rating after remove
reviewSchema.post('findOneAndDelete', function(doc) {
  if (doc) {
    doc.constructor.calculateAverageRating(doc.trek);
  }
});

const Review = mongoose.model('Review', reviewSchema);

export default Review;

