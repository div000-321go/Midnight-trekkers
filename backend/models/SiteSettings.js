import mongoose from 'mongoose';

const siteSettingsSchema = new mongoose.Schema({
  // Hero Section
  heroBannerImage: {
    type: String,
    default: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80'
  },
  heroTitle: {
    type: String,
    default: 'Conquer Heights.'
  },
  heroSubtitle: {
    type: String,
    default: 'Discover Yourself.'
  },
  heroDescription: {
    type: String,
    default: 'Embark on extraordinary local treks that push your limits and redefine adventure. Explore the mountains with trusted guides and unforgettable experiences.'
  },
  heroVideoUrl: {
    type: String,
    default: ''
  },
  heroVideoPublicId: {
    type: String,
    default: ''
  },
  heroUseVideo: {
    type: Boolean,
    default: false
  },
  
  // CTA Section
  ctaTitle: {
    type: String,
    default: 'Ready for Your Next Adventure?'
  },
  ctaDescription: {
    type: String,
    default: 'Join thousands of adventurers who have discovered the magic of trekking with us.'
  },
  ctaButtonText: {
    type: String,
    default: 'Start Your Journey'
  },
  
  // Contact & Social
  siteName: {
    type: String,
    default: 'Midnight Trekkers'
  },
  contactAddress: {
    type: String,
    default: 'Mumbai, Maharashtra'
  },
  contactPhone: {
    type: String,
    default: '+91 98765 43210'
  },
  contactEmail: {
    type: String,
    default: 'info@midnighttrekkers.com'
  },
  socialFacebook: String,
  socialTwitter: String,
  socialInstagram: String,

  // Meta
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Ensure only one settings document exists and has all fields
siteSettingsSchema.statics.getSettings = async function() {
  let settings = await this.findOne();
  if (!settings) {
    settings = await this.create({});
  } else {
    // Ensure new fields with defaults are populated
    let modified = false;
    const paths = this.schema.paths;
    
    for (const path in paths) {
      if (path !== '_id' && path !== '__v' && settings[path] === undefined && paths[path].defaultValue !== undefined) {
        settings[path] = typeof paths[path].defaultValue === 'function' 
          ? paths[path].defaultValue() 
          : paths[path].defaultValue;
        modified = true;
      }
    }
    
    if (modified) {
      await settings.save();
    }
  }
  return settings;
};

export default mongoose.model('SiteSettings', siteSettingsSchema);
