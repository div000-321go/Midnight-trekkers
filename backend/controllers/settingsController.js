import SiteSettings from '../models/SiteSettings.js';
import { uploadVideoToCloudinary, deleteFromCloudinary } from '../middleware/upload.js';

// @desc    Get site settings
// @route   GET /api/settings
// @access  Public
export const getSettings = async (req, res) => {
  try {
    const settings = await SiteSettings.getSettings();
    res.json({
      success: true,
      data: settings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

// @desc    Update site settings
// @route   PUT /api/settings
// @access  Private/Admin
export const updateSettings = async (req, res) => {
  try {
    const {
      heroBannerImage,
      heroVideoUrl,
      heroUseVideo,
      heroTitle,
      heroSubtitle,
      heroDescription,
      ctaTitle,
      ctaDescription,
      ctaButtonText
    } = req.body;

    let settings = await SiteSettings.getSettings();

    // Update fields if provided
    if (heroBannerImage !== undefined) settings.heroBannerImage = heroBannerImage;
    if (heroVideoUrl !== undefined) settings.heroVideoUrl = heroVideoUrl;
    if (heroUseVideo !== undefined) settings.heroUseVideo = heroUseVideo;
    if (heroTitle !== undefined) settings.heroTitle = heroTitle;
    if (heroSubtitle !== undefined) settings.heroSubtitle = heroSubtitle;
    if (heroDescription !== undefined) settings.heroDescription = heroDescription;
    if (ctaTitle !== undefined) settings.ctaTitle = ctaTitle;
    if (ctaDescription !== undefined) settings.ctaDescription = ctaDescription;
    if (ctaButtonText !== undefined) settings.ctaButtonText = ctaButtonText;
    
    // Contact & Social
    if (req.body.siteName !== undefined) settings.siteName = req.body.siteName;
    if (req.body.contactAddress !== undefined) settings.contactAddress = req.body.contactAddress;
    if (req.body.contactPhone !== undefined) settings.contactPhone = req.body.contactPhone;
    if (req.body.contactEmail !== undefined) settings.contactEmail = req.body.contactEmail;
    if (req.body.socialFacebook !== undefined) settings.socialFacebook = req.body.socialFacebook;
    if (req.body.socialTwitter !== undefined) settings.socialTwitter = req.body.socialTwitter;
    if (req.body.socialInstagram !== undefined) settings.socialInstagram = req.body.socialInstagram;
    
    settings.updatedAt = Date.now();
    await settings.save();

    res.json({
      success: true,
      message: 'Settings updated successfully',
      data: settings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

// @desc    Upload hero video
// @route   POST /api/settings/upload-video
// @access  Private/Admin
export const uploadHeroVideo = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload a video file'
      });
    }

    // Upload to Cloudinary
    const result = await uploadVideoToCloudinary(req.file.buffer);
    
    // Update settings with new video URL
    let settings = await SiteSettings.getSettings();
    
    // Delete old video if exists
    if (settings.heroVideoPublicId) {
      await deleteFromCloudinary(settings.heroVideoPublicId, 'video');
    }
    
    settings.heroVideoUrl = result.url;
    settings.heroVideoPublicId = result.publicId;
    settings.heroUseVideo = true;
    settings.updatedAt = Date.now();
    await settings.save();

    res.json({
      success: true,
      message: 'Video uploaded successfully',
      data: {
        videoUrl: result.url,
        publicId: result.publicId
      }
    });
  } catch (error) {
    console.error('Video upload error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Video upload failed'
    });
  }
};
