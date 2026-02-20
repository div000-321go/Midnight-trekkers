import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FiSave, FiImage, FiType, FiFileText, FiVideo, FiUpload } from 'react-icons/fi';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import { useAdminAuth, useSiteSettings } from '../../context/AdminAuthContext';

const AdminSettings = () => {
  const { admin } = useAdminAuth();
  const { settings: globalSettings, fetchSettings: refreshGlobalSettings } = useSiteSettings();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingVideo, setUploadingVideo] = useState(false);
  const videoInputRef = useRef(null);
  const [settings, setSettings] = useState(globalSettings);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const res = await api.get(`/settings?cb=${Date.now()}`);
      if (res.data.data) {
        setSettings({
          ...globalSettings,
          ...res.data.data
        });
      }
    } catch (error) {
      toast.error('Failed to load settings');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put('/settings', settings);
      if (refreshGlobalSettings) {
        await refreshGlobalSettings();
      }
      toast.success('Settings saved successfully!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (field, value) => {
    setSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleVideoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('video/')) {
      toast.error('Please select a video file');
      return;
    }

    // Validate file size (100MB limit)
    if (file.size > 100 * 1024 * 1024) {
      toast.error('Video file must be less than 100MB');
      return;
    }

    setUploadingVideo(true);
    const formData = new FormData();
    formData.append('video', file);

    try {
      const res = await api.post('/settings/upload-video', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      setSettings(prev => ({
        ...prev,
        heroVideoUrl: res.data.data.videoUrl,
        heroUseVideo: true
      }));
      if (refreshGlobalSettings) {
        await refreshGlobalSettings();
      }
      toast.success('Video uploaded successfully!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to upload video');
    } finally {
      setUploadingVideo(false);
      if (videoInputRef.current) {
        videoInputRef.current.value = '';
      }
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="max-w-5xl mx-auto py-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-display font-bold text-gray-900 mb-2">Homepage Configuration</h1>
          <p className="text-gray-500">Customize your homepage banner, text, and call-to-action section</p>
        </motion.div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Hero Section Settings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl p-8 shadow-sm border border-gray-200"
          >
            <div className="flex items-center space-x-3 mb-6 border-b border-gray-100 pb-4">
              <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center text-primary">
                <FiImage size={20} />
              </div>
              <h2 className="text-xl font-bold text-gray-800">Hero Section</h2>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {/* Banner Image URL */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">
                  Banner Image URL
                </label>
                <input
                  type="url"
                  value={settings.heroBannerImage}
                  onChange={(e) => handleChange('heroBannerImage', e.target.value)}
                  placeholder="https://example.com/image.jpg"
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                />
                {settings.heroBannerImage && (
                  <div className="mt-3 rounded-lg overflow-hidden h-48 border border-gray-200 shadow-sm">
                    <img
                      src={settings.heroBannerImage}
                      alt="Banner Preview"
                      className="w-full h-full object-cover"
                      onError={(e) => e.target.style.display = 'none'}
                    />
                  </div>
                )}
              </div>

              {/* Video Upload Section */}
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <label className="block text-sm font-semibold mb-4 text-gray-700 flex items-center">
                  <FiVideo className="mr-2 text-primary" />
                  Background Video
                </label>

                <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 mb-4">
                  <input
                    ref={videoInputRef}
                    type="file"
                    accept="video/*"
                    onChange={handleVideoUpload}
                    className="hidden"
                    id="video-upload"
                  />
                  <label
                    htmlFor="video-upload"
                    className={`flex items-center justify-center space-x-2 px-4 py-2 rounded-lg cursor-pointer transition-all shadow-sm ${uploadingVideo
                      ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                      : 'bg-white text-primary border border-primary hover:bg-green-50'
                      }`}
                  >
                    {uploadingVideo ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-gray-500"></div>
                        <span>Uploading...</span>
                      </>
                    ) : (
                      <>
                        <FiUpload />
                        <span>Upload Custom Video</span>
                      </>
                    )}
                  </label>
                  <span className="text-xs text-gray-500">Max size: 100MB. Recommended format: MP4</span>
                </div>

                {/* Video Preview */}
                {settings.heroVideoUrl && (
                  <div className="mt-3 rounded-lg overflow-hidden border border-gray-200 shadow-sm bg-black">
                    <video
                      src={settings.heroVideoUrl}
                      controls
                      className="w-full h-48 object-contain"
                    >
                      Your browser does not support the video tag.
                    </video>
                    <div className="bg-white p-2 text-xs text-gray-500 truncate border-t border-gray-200">
                      URL: {settings.heroVideoUrl}
                    </div>
                  </div>
                )}

                {/* Use Video Toggle */}
                <div className="mt-4 flex items-center justify-between bg-white p-3 rounded-lg border border-gray-200 shadow-sm">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-gray-900">Enable Video Background</span>
                    <span className="text-xs text-gray-500">Toggle to switch between video and static image</span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.heroUseVideo || false}
                      onChange={(e) => handleChange('heroUseVideo', e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>
              </div>

              {/* Title & Subtitle */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">
                    Hero Title
                  </label>
                  <input
                    type="text"
                    value={settings.heroTitle}
                    onChange={(e) => handleChange('heroTitle', e.target.value)}
                    placeholder="Conquer Heights."
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">
                    Hero Subtitle
                  </label>
                  <input
                    type="text"
                    value={settings.heroSubtitle}
                    onChange={(e) => handleChange('heroSubtitle', e.target.value)}
                    placeholder="Discover Yourself."
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  />
                </div>
              </div>

              {/* Hero Description */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">
                  Hero Description
                </label>
                <textarea
                  value={settings.heroDescription}
                  onChange={(e) => handleChange('heroDescription', e.target.value)}
                  placeholder="Embark on epic mountain adventures..."
                  rows={3}
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                />
              </div>
            </div>
          </motion.div>

          {/* CTA Section Settings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl p-8 shadow-sm border border-gray-200"
          >
            <div className="flex items-center space-x-3 mb-6 border-b border-gray-100 pb-4">
              <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center text-green-600">
                <FiFileText size={20} />
              </div>
              <h2 className="text-xl font-bold text-gray-800">Call-to-Action Configuration</h2>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">
                  CTA Title
                </label>
                <input
                  type="text"
                  value={settings.ctaTitle}
                  onChange={(e) => handleChange('ctaTitle', e.target.value)}
                  placeholder="Ready for Your Next Adventure?"
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">
                  CTA Description
                </label>
                <textarea
                  value={settings.ctaDescription}
                  onChange={(e) => handleChange('ctaDescription', e.target.value)}
                  placeholder="Join thousands of adventurers..."
                  rows={2}
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">
                  Button Text
                </label>
                <input
                  type="text"
                  value={settings.ctaButtonText}
                  onChange={(e) => handleChange('ctaButtonText', e.target.value)}
                  placeholder="Start Your Journey"
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all"
                />
              </div>
            </div>
          </motion.div>

          {/* Contact & Social Settings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-xl p-8 shadow-sm border border-gray-200"
          >
            <div className="flex items-center space-x-3 mb-6 border-b border-gray-100 pb-4">
              <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                <FiType size={20} />
              </div>
              <h2 className="text-xl font-bold text-gray-800">Contact & Social Media</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold mb-2 text-gray-700">
                  Site Name
                </label>
                <input
                  type="text"
                  value={settings.siteName || ''}
                  onChange={(e) => handleChange('siteName', e.target.value)}
                  placeholder="Midnight Trekkers"
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">
                  Phone
                </label>
                <input
                  type="text"
                  value={settings.contactPhone || ''}
                  onChange={(e) => handleChange('contactPhone', e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  value={settings.contactEmail || ''}
                  onChange={(e) => handleChange('contactEmail', e.target.value)}
                  placeholder="info@trekking.com"
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold mb-2 text-gray-700">
                  Address
                </label>
                <textarea
                  value={settings.contactAddress || ''}
                  onChange={(e) => handleChange('contactAddress', e.target.value)}
                  placeholder="123 Adventure Plaza..."
                  rows={2}
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">
                  Instagram URL
                </label>
                <input
                  type="url"
                  value={settings.socialInstagram || ''}
                  onChange={(e) => handleChange('socialInstagram', e.target.value)}
                  placeholder="https://instagram.com/..."
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">
                  Facebook URL
                </label>
                <input
                  type="url"
                  value={settings.socialFacebook || ''}
                  onChange={(e) => handleChange('socialFacebook', e.target.value)}
                  placeholder="https://facebook.com/..."
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">
                  Twitter URL
                </label>
                <input
                  type="url"
                  value={settings.socialTwitter || ''}
                  onChange={(e) => handleChange('socialTwitter', e.target.value)}
                  placeholder="https://twitter.com/..."
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
              </div>
            </div>
          </motion.div>

          {/* Save Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex justify-end sticky bottom-6 z-10"
          >
            <button
              type="submit"
              disabled={saving}
              className="px-8 py-3 bg-primary hover:bg-green-700 text-white rounded-lg font-bold shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 disabled:opacity-70 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              {saving ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-white"></div>
                  <span>Saving Changes...</span>
                </>
              ) : (
                <>
                  <FiSave size={20} />
                  <span>Save All Settings</span>
                </>
              )}
            </button>
          </motion.div>
        </form>
      </div>
    </div>
  );
};

export default AdminSettings;
