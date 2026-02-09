import Trek from '../models/Trek.js';
import { uploadToCloudinary } from '../middleware/upload.js';

// @desc    Get all treks
// @route   GET /api/treks
// @access  Public
export const getTreks = async (req, res) => {
  try {
    const {
      search,
      difficulty,
      region,
      category,
      minPrice,
      maxPrice,
      featured,
      sort,
      page = 1,
      limit = 12
    } = req.query;

    // Build query
    const query = {};

    if (search) {
      query.$text = { $search: search };
    }

    if (difficulty) {
      query.difficulty = difficulty;
    }

    if (region) {
      query.region = region;
    }

    if (category) {
      query.category = category;
    }

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    if (featured === 'true') {
      query.featured = true;
    }

    // Build sort
    let sortBy = {};
    if (sort === 'price-low') {
      sortBy = { price: 1 };
    } else if (sort === 'price-high') {
      sortBy = { price: -1 };
    } else if (sort === 'rating') {
      sortBy = { rating: -1 };
    } else if (sort === 'newest') {
      sortBy = { createdAt: -1 };
    } else {
      sortBy = { createdAt: -1 };
    }

    // Pagination
    const skip = (Number(page) - 1) * Number(limit);

    const treks = await Trek.find(query)
      .sort(sortBy)
      .skip(skip)
      .limit(Number(limit));

    const total = await Trek.countDocuments(query);

    res.json({
      success: true,
      count: treks.length,
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
      data: treks
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

// @desc    Get available regions (for navbar dropdown)
// @route   GET /api/treks/regions
// @access  Public
export const getRegions = async (req, res) => {
  try {
    const { category } = req.query;
    const query = category ? { category } : {};
    
    const regions = await Trek.distinct('region', query);
    
    res.json({
      success: true,
      data: regions.filter(r => r) // Remove any null/empty values
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

// @desc    Get single trek
// @route   GET /api/treks/:id
// @access  Public
export const getTrek = async (req, res) => {
  try {
    const trek = await Trek.findById(req.params.id);

    if (!trek) {
      return res.status(404).json({
        success: false,
        message: 'Trek not found'
      });
    }

    res.json({
      success: true,
      data: trek
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(404).json({
        success: false,
        message: 'Trek not found'
      });
    }
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

// @desc    Get featured treks
// @route   GET /api/treks/featured
// @access  Public
export const getFeaturedTreks = async (req, res) => {
  try {
    const treks = await Trek.find({ featured: true })
      .sort({ rating: -1 })
      .limit(6);

    res.json({
      success: true,
      count: treks.length,
      data: treks
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

// @desc    Create trek
// @route   POST /api/treks
// @access  Private/Admin
export const createTrek = async (req, res) => {
  try {
    const images = [];

    // Upload images if provided
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const result = await uploadToCloudinary(file.buffer);
        images.push(result);
      }
    } else if (req.body.images) {
      // If images are provided as URLs (for seed data)
      const imageUrls = Array.isArray(req.body.images) ? req.body.images : [req.body.images];
      images.push(...imageUrls.map(url => ({ url, publicId: '' })));
    }

    // Parse JSON fields from FormData
    let itinerary = [];
    let inclusions = [];
    let exclusions = [];
    let thingsToCarry = [];

    try {
      if (req.body.itinerary) itinerary = JSON.parse(req.body.itinerary);
      if (req.body.inclusions) inclusions = JSON.parse(req.body.inclusions);
      if (req.body.exclusions) exclusions = JSON.parse(req.body.exclusions);
      if (req.body.thingsToCarry) thingsToCarry = JSON.parse(req.body.thingsToCarry);
    } catch (e) {
      console.error('Error parsing JSON fields:', e);
    }

    // Handle nested duration object and booleans from FormData
    const trekData = {
      ...req.body,
      images: images.length > 0 ? images : [],
      duration: {
        days: Number(req.body['duration[days]'] || req.body.duration?.days || 0),
        nights: Number(req.body['duration[nights]'] || req.body.duration?.nights || 0)
      },
      featured: req.body.featured === 'true' || req.body.featured === true,
      available: req.body.available === 'true' || req.body.available === true,
      price: Number(req.body.price),
      maxAltitude: Number(req.body.maxAltitude),
      itinerary,
      inclusions,
      exclusions,
      thingsToCarry
    };

    const trek = await Trek.create(trekData);

    res.status(201).json({
      success: true,
      message: 'Trek created successfully',
      data: trek
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

// @desc    Update trek
// @route   PUT /api/treks/:id
// @access  Private/Admin
export const updateTrek = async (req, res) => {
  try {
    let trek = await Trek.findById(req.params.id);

    if (!trek) {
      return res.status(404).json({
        success: false,
        message: 'Trek not found'
      });
    }

    // Handle existing images (passed as JSON string from frontend)
    let existingImages = [];
    if (req.body.existingImages) {
      try {
        existingImages = JSON.parse(req.body.existingImages);
      } catch (e) {
        existingImages = [];
      }
    }

    // Handle new image uploads
    const newImages = [];
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const result = await uploadToCloudinary(file.buffer);
        newImages.push(result);
      }
    }

    // Parse JSON fields from FormData
    let itinerary, inclusions, exclusions, thingsToCarry;
    try {
      if (req.body.itinerary) itinerary = JSON.parse(req.body.itinerary);
      if (req.body.inclusions) inclusions = JSON.parse(req.body.inclusions);
      if (req.body.exclusions) exclusions = JSON.parse(req.body.exclusions);
      if (req.body.thingsToCarry) thingsToCarry = JSON.parse(req.body.thingsToCarry);
    } catch (e) {
      console.error('Error parsing JSON fields:', e);
    }

    // Correctly parse nested objects and booleans from FormData
    const updateData = {
      ...req.body,
      images: [...existingImages, ...newImages]
    };

    if (req.body['duration[days]'] !== undefined) {
      updateData.duration = {
        days: Number(req.body['duration[days]']),
        nights: Number(req.body['duration[nights]'] || 0)
      };
    }

    if (req.body.featured !== undefined) {
      updateData.featured = req.body.featured === 'true' || req.body.featured === true;
    }
    if (req.body.available !== undefined) {
      updateData.available = req.body.available === 'true' || req.body.available === true;
    }
    if (req.body.price !== undefined) updateData.price = Number(req.body.price);
    if (req.body.maxAltitude !== undefined) updateData.maxAltitude = Number(req.body.maxAltitude);

    // Add parsed JSON fields
    if (itinerary !== undefined) updateData.itinerary = itinerary;
    if (inclusions !== undefined) updateData.inclusions = inclusions;
    if (exclusions !== undefined) updateData.exclusions = exclusions;
    if (thingsToCarry !== undefined) updateData.thingsToCarry = thingsToCarry;

    trek = await Trek.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true
    });

    res.json({
      success: true,
      message: 'Trek updated successfully',
      data: trek
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

// @desc    Delete trek
// @route   DELETE /api/treks/:id
// @access  Private/Admin
export const deleteTrek = async (req, res) => {
  try {
    const trek = await Trek.findById(req.params.id);

    if (!trek) {
      return res.status(404).json({
        success: false,
        message: 'Trek not found'
      });
    }

    await trek.deleteOne();

    res.json({
      success: true,
      message: 'Trek deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

