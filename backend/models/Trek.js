import mongoose from 'mongoose';

const trekSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a trek title'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  slug: {
    type: String,
    unique: true,
    lowercase: true
  },
  location: {
    type: String,
    required: [true, 'Please provide a location'],
    trim: true
  },
  region: {
    type: String,
    required: [true, 'Please provide a region'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please provide a description'],
    trim: true
  },
  shortDescription: {
    type: String,
    required: [true, 'Please provide a short description'],
    maxlength: [200, 'Short description cannot exceed 200 characters']
  },
  images: [{
    url: String,
    publicId: String
  }],
  price: {
    type: Number,
    required: [true, 'Please provide a price'],
    min: [0, 'Price cannot be negative']
  },
  duration: {
    days: {
      type: Number,
      required: true,
      min: [1, 'Duration must be at least 1 day']
    },
    nights: {
      type: Number,
      required: true,
      min: [0, 'Nights cannot be negative']
    }
  },
  difficulty: {
    type: String,
    enum: ['Easy', 'Moderate', 'Challenging', 'Extreme'],
    required: [true, 'Please provide difficulty level']
  },
  maxAltitude: {
    type: Number,
    required: [true, 'Please provide maximum altitude']
  },
  bestSeason: [{
    type: String,
    enum: ['Spring', 'Summer', 'Monsoon', 'Autumn', 'Winter']
  }],
  itinerary: [{
    day: {
      type: Number,
      required: true
    },
    title: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    altitude: Number,
    distance: Number,
    duration: String
  }],
  inclusions: [{
    type: String
  }],
  exclusions: [{
    type: String
  }],
  thingsToCarry: [{
    type: String
  }],
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  numReviews: {
    type: Number,
    default: 0
  },
  featured: {
    type: Boolean,
    default: false
  },
  category: {
    type: String,
    enum: ['Corporate', 'Weekend'],
    default: 'Weekend'
  },
  available: {
    type: Boolean,
    default: true
  },
  maxGroupSize: {
    type: Number,
    default: 15,
    min: 1
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Generate slug before saving
trekSchema.pre('save', function(next) {
  if (this.isModified('title')) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }
  next();
});

// Index for search
trekSchema.index({ title: 'text', description: 'text', location: 'text' });
trekSchema.index({ difficulty: 1 });
trekSchema.index({ featured: 1 });
trekSchema.index({ rating: -1 });

const Trek = mongoose.model('Trek', trekSchema);

export default Trek;

