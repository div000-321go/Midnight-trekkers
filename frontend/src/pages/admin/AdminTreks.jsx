import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiPlus, FiEdit, FiTrash2, FiEye, FiImage, FiX, FiUpload, FiFilter, FiSearch, FiMap } from 'react-icons/fi';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import { useSiteSettings } from '../../context/AdminAuthContext';

const AdminTreks = () => {
  const { fetchSettings: triggerGlobalRefresh } = useSiteSettings();
  const [treks, setTreks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingTrek, setEditingTrek] = useState(null);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    region: '',
    description: '',
    shortDescription: '',
    price: '',
    difficulty: 'Moderate',
    category: 'Weekend',
    maxAltitude: '',
    duration: { days: '', nights: '' },
    featured: false,
    available: true,
    images: [],
    itinerary: [],
    inclusions: [],
    exclusions: [],
    thingsToCarry: []
  });
  const [selectedFiles, setSelectedFiles] = useState([]);

  // For text list inputs
  const [newInclusion, setNewInclusion] = useState('');
  const [newExclusion, setNewExclusion] = useState('');
  const [newThingToCarry, setNewThingToCarry] = useState('');

  useEffect(() => {
    fetchTreks();
  }, []);

  const fetchTreks = async () => {
    try {
      const res = await api.get('/treks?limit=100');
      setTreks(res.data.data || []);
    } catch (error) {
      toast.error('Failed to load treks');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this trek? This action cannot be undone.')) return;

    try {
      await api.delete(`/treks/${id}`);
      toast.success('Trek deleted successfully');
      if (triggerGlobalRefresh) await triggerGlobalRefresh();
      fetchTreks();
    } catch (error) {
      toast.error('Failed to delete trek');
    }
  };

  const handleEdit = (trek) => {
    setEditingTrek(trek);
    setFormData({
      title: trek.title,
      location: trek.location,
      region: trek.region,
      description: trek.description,
      shortDescription: trek.shortDescription,
      price: trek.price,
      difficulty: trek.difficulty,
      category: trek.category || 'Weekend',
      maxAltitude: trek.maxAltitude,
      duration: trek.duration,
      featured: trek.featured,
      available: trek.available,
      images: trek.images || [],
      itinerary: trek.itinerary || [],
      inclusions: trek.inclusions || [],
      exclusions: trek.exclusions || [],
      thingsToCarry: trek.thingsToCarry || []
    });
    setSelectedFiles([]);
    setShowForm(true);
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    const validFiles = files.filter(file => {
      if (!file.type.startsWith('image/')) {
        toast.error(`${file.name} is not an image`);
        return false;
      }
      if (file.size > 5 * 1024 * 1024) {
        toast.error(`${file.name} is too large (max 5MB)`);
        return false;
      }
      return true;
    });

    // Create preview URLs
    const newPreviews = validFiles.map(file => ({
      file,
      preview: URL.createObjectURL(file),
      name: file.name
    }));

    setSelectedFiles(prev => [...prev, ...newPreviews]);
  };

  const handleRemoveSelectedFile = (index) => {
    setSelectedFiles(prev => {
      const updated = [...prev];
      URL.revokeObjectURL(updated[index].preview);
      updated.splice(index, 1);
      return updated;
    });
  };

  const handleRemoveExistingImage = (index) => {
    setFormData({
      ...formData,
      images: formData.images.filter((_, i) => i !== index)
    });
  };

  // Itinerary handlers
  const addItineraryDay = () => {
    const newDay = {
      day: formData.itinerary.length + 1,
      title: '',
      description: '',
      altitude: '',
      distance: '',
      duration: ''
    };
    setFormData({ ...formData, itinerary: [...formData.itinerary, newDay] });
  };

  const updateItineraryDay = (index, field, value) => {
    const updated = [...formData.itinerary];
    updated[index][field] = value;
    setFormData({ ...formData, itinerary: updated });
  };

  const removeItineraryDay = (index) => {
    const updated = formData.itinerary.filter((_, i) => i !== index);
    // Renumber days
    updated.forEach((day, i) => day.day = i + 1);
    setFormData({ ...formData, itinerary: updated });
  };

  // List item handlers
  const addListItem = (listName, value, setterFn) => {
    if (value.trim()) {
      setFormData({ ...formData, [listName]: [...formData[listName], value.trim()] });
      setterFn('');
    }
  };

  const removeListItem = (listName, index) => {
    setFormData({
      ...formData,
      [listName]: formData[listName].filter((_, i) => i !== index)
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUploading(true);

    try {
      // Create FormData for file uploads
      const submitData = new FormData();

      // Add text fields
      submitData.append('title', formData.title);
      submitData.append('location', formData.location);
      submitData.append('region', formData.region);
      submitData.append('description', formData.description);
      submitData.append('shortDescription', formData.shortDescription);
      submitData.append('price', formData.price);
      submitData.append('difficulty', formData.difficulty);
      submitData.append('category', formData.category);
      submitData.append('maxAltitude', formData.maxAltitude);
      submitData.append('duration[days]', formData.duration.days);
      submitData.append('duration[nights]', formData.duration.nights);
      submitData.append('featured', formData.featured);
      submitData.append('available', formData.available);

      // Add itinerary as JSON
      if (formData.itinerary.length > 0) {
        submitData.append('itinerary', JSON.stringify(formData.itinerary));
      }

      // Add lists as JSON
      if (formData.inclusions.length > 0) {
        submitData.append('inclusions', JSON.stringify(formData.inclusions));
      }
      if (formData.exclusions.length > 0) {
        submitData.append('exclusions', JSON.stringify(formData.exclusions));
      }
      if (formData.thingsToCarry.length > 0) {
        submitData.append('thingsToCarry', JSON.stringify(formData.thingsToCarry));
      }

      // Add existing images (as JSON)
      if (formData.images && formData.images.length > 0) {
        submitData.append('existingImages', JSON.stringify(formData.images));
      }

      // Add new files
      selectedFiles.forEach(item => {
        submitData.append('images', item.file);
      });

      const config = {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      };

      if (editingTrek) {
        await api.put(`/treks/${editingTrek._id}`, submitData, config);
        toast.success('Trek updated successfully!');
      } else {
        await api.post('/treks', submitData, config);
        toast.success('Trek created successfully!');
      }

      resetForm();
      if (triggerGlobalRefresh) await triggerGlobalRefresh();
      fetchTreks();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save trek');
    } finally {
      setUploading(false);
    }
  };

  const resetForm = () => {
    // Clean up preview URLs
    selectedFiles.forEach(item => URL.revokeObjectURL(item.preview));

    setShowForm(false);
    setEditingTrek(null);
    setSelectedFiles([]);
    setNewInclusion('');
    setNewExclusion('');
    setNewThingToCarry('');
    setFormData({
      title: '',
      location: '',
      region: '',
      description: '',
      shortDescription: '',
      price: '',
      difficulty: 'Moderate',
      category: 'Weekend',
      maxAltitude: '',
      duration: { days: '', nights: '' },
      featured: false,
      available: true,
      images: [],
      itinerary: [],
      inclusions: [],
      exclusions: [],
      thingsToCarry: []
    });
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold text-gray-900 mb-2">Manage Treks</h1>
            <p className="text-gray-500">Create, edit, and manage your complete trek catalog</p>
          </div>
          <button
            onClick={() => {
              resetForm();
              setShowForm(true);
            }}
            className="flex items-center space-x-2 px-6 py-3 bg-primary hover:bg-green-700 text-white rounded-lg font-bold shadow-md hover:shadow-lg transition-all transform hover:-translate-y-1"
          >
            <FiPlus />
            <span>Add New Trek</span>
          </button>
        </div>

        {/* Filters and Search Bar */}
        <div className="mb-6 flex gap-4 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search treks..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-700">
            <FiFilter className="text-gray-500" />
            <span>Filter</span>
          </button>
        </div>

        {/* Form Modal */}
        <AnimatePresence>
          {showForm && (
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl my-8 relative flex flex-col max-h-[90vh]"
              >
                {/* Modal Header */}
                <div className="flex justify-between items-center p-6 border-b border-gray-100">
                  <h2 className="text-2xl font-bold text-gray-800">
                    {editingTrek ? 'Edit Trek Details' : 'Create New Trek'}
                  </h2>
                  <button
                    onClick={resetForm}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500"
                  >
                    <FiX size={24} />
                  </button>
                </div>

                {/* Modal Body */}
                <div className="p-8 overflow-y-auto custom-scrollbar flex-1">
                  <form id="trekForm" onSubmit={handleSubmit} className="space-y-6">
                    {/* Basic Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-bold mb-2 text-gray-700">Trek Title</label>
                        <input
                          type="text"
                          value={formData.title}
                          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                          required
                          placeholder="e.g. Kedarkantha Trek"
                          className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold mb-2 text-gray-700">Location</label>
                        <input
                          type="text"
                          value={formData.location}
                          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                          required
                          placeholder="e.g. Uttarakhand, India"
                          className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <label className="block text-sm font-bold mb-2 text-gray-700">Region</label>
                        <input
                          type="text"
                          value={formData.region}
                          onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                          required
                          placeholder="e.g. Himalayas"
                          className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold mb-2 text-gray-700">Category</label>
                        <select
                          value={formData.category}
                          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                          className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none"
                        >
                          <option value="Weekend">Weekend Trek</option>
                          <option value="Corporate">Corporate Trek</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-bold mb-2 text-gray-700">Price (₹)</label>
                        <input
                          type="number"
                          value={formData.price}
                          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                          required
                          className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                        />
                      </div>
                    </div>

                    {/* Descriptions */}
                    <div>
                      <label className="block text-sm font-bold mb-2 text-gray-700">Short Description</label>
                      <textarea
                        value={formData.shortDescription}
                        onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                        required
                        rows={2}
                        placeholder="Brief summary for cards..."
                        className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-2 text-gray-700">Full Description</label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        required
                        rows={4}
                        placeholder="Detailed information about the trek..."
                        className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                      />
                    </div>

                    {/* Details Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-gray-50 p-6 rounded-xl border border-gray-200">
                      <div>
                        <label className="block text-sm font-bold mb-2 text-gray-700">Difficulty</label>
                        <select
                          value={formData.difficulty}
                          onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                          className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-primary text-sm"
                        >
                          <option value="Easy">Easy</option>
                          <option value="Moderate">Moderate</option>
                          <option value="Challenging">Challenging</option>
                          <option value="Extreme">Extreme</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-bold mb-2 text-gray-700">Max Altitude (ft)</label>
                        <input
                          type="number"
                          value={formData.maxAltitude}
                          onChange={(e) => setFormData({ ...formData, maxAltitude: e.target.value })}
                          required
                          className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-primary text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold mb-2 text-gray-700">Duration (Days)</label>
                        <input
                          type="number"
                          value={formData.duration.days}
                          onChange={(e) => setFormData({ ...formData, duration: { ...formData.duration, days: e.target.value } })}
                          required
                          className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-primary text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold mb-2 text-gray-700">Duration (Nights)</label>
                        <input
                          type="number"
                          value={formData.duration.nights}
                          onChange={(e) => setFormData({ ...formData, duration: { ...formData.duration, nights: e.target.value } })}
                          required
                          className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-primary text-sm"
                        />
                      </div>
                    </div>

                    {/* Checkboxes */}
                    <div className="flex space-x-8 p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <label className="flex items-center space-x-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.featured}
                          onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                          className="w-5 h-5 rounded text-primary focus:ring-primary border-gray-300"
                        />
                        <span className="font-bold text-gray-700">Mark as Featured</span>
                      </label>
                      <label className="flex items-center space-x-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.available}
                          onChange={(e) => setFormData({ ...formData, available: e.target.checked })}
                          className="w-5 h-5 rounded text-primary focus:ring-primary border-gray-300"
                        />
                        <span className="font-bold text-gray-700">Available for Booking</span>
                      </label>
                    </div>

                    {/* Itinerary Section */}
                    <div className="border border-gray-200 rounded-xl p-6 bg-gray-50">
                      <div className="flex items-center justify-between mb-4">
                        <label className="text-sm font-bold text-gray-700">Day-wise Itinerary</label>
                        <button
                          type="button"
                          onClick={addItineraryDay}
                          className="flex items-center space-x-1 px-3 py-1.5 bg-primary text-white text-sm rounded-lg hover:bg-green-700 transition-colors"
                        >
                          <FiPlus size={14} />
                          <span>Add Day</span>
                        </button>
                      </div>

                      {formData.itinerary.length === 0 ? (
                        <p className="text-gray-500 text-sm text-center py-4">No itinerary added yet. Click "Add Day" to start.</p>
                      ) : (
                        <div className="space-y-4">
                          {formData.itinerary.map((day, index) => (
                            <div key={index} className="bg-white p-4 rounded-lg border border-gray-200">
                              <div className="flex items-center justify-between mb-3">
                                <span className="text-sm font-bold text-primary">Day {day.day}</span>
                                <button
                                  type="button"
                                  onClick={() => removeItineraryDay(index)}
                                  className="text-red-500 hover:text-red-700 p-1"
                                >
                                  <FiX size={16} />
                                </button>
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                                <input
                                  type="text"
                                  placeholder="Day Title (e.g. Arrival at Base Camp)"
                                  value={day.title}
                                  onChange={(e) => updateItineraryDay(index, 'title', e.target.value)}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary text-sm"
                                />
                                <div className="grid grid-cols-3 gap-2">
                                  <input
                                    type="text"
                                    placeholder="Altitude"
                                    value={day.altitude}
                                    onChange={(e) => updateItineraryDay(index, 'altitude', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary text-sm"
                                  />
                                  <input
                                    type="text"
                                    placeholder="Distance"
                                    value={day.distance}
                                    onChange={(e) => updateItineraryDay(index, 'distance', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary text-sm"
                                  />
                                  <input
                                    type="text"
                                    placeholder="Duration"
                                    value={day.duration}
                                    onChange={(e) => updateItineraryDay(index, 'duration', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary text-sm"
                                  />
                                </div>
                              </div>
                              <textarea
                                placeholder="Day description..."
                                value={day.description}
                                onChange={(e) => updateItineraryDay(index, 'description', e.target.value)}
                                rows={2}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary text-sm resize-none"
                              />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Inclusions, Exclusions, Things to Carry */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {/* Inclusions */}
                      <div className="border border-gray-200 rounded-xl p-4 bg-gray-50">
                        <label className="block text-sm font-bold mb-3 text-gray-700">Inclusions</label>
                        <div className="flex gap-2 mb-3">
                          <input
                            type="text"
                            placeholder="Add inclusion..."
                            value={newInclusion}
                            onChange={(e) => setNewInclusion(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addListItem('inclusions', newInclusion, setNewInclusion))}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary text-sm"
                          />
                          <button
                            type="button"
                            onClick={() => addListItem('inclusions', newInclusion, setNewInclusion)}
                            className="px-3 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
                          >
                            <FiPlus size={16} />
                          </button>
                        </div>
                        <div className="space-y-2 max-h-32 overflow-y-auto">
                          {formData.inclusions.map((item, index) => (
                            <div key={index} className="flex items-center justify-between bg-white px-3 py-2 rounded-lg text-sm">
                              <span className="text-green-600">✓ {item}</span>
                              <button type="button" onClick={() => removeListItem('inclusions', index)} className="text-red-500 hover:text-red-700">
                                <FiX size={14} />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Exclusions */}
                      <div className="border border-gray-200 rounded-xl p-4 bg-gray-50">
                        <label className="block text-sm font-bold mb-3 text-gray-700">Exclusions</label>
                        <div className="flex gap-2 mb-3">
                          <input
                            type="text"
                            placeholder="Add exclusion..."
                            value={newExclusion}
                            onChange={(e) => setNewExclusion(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addListItem('exclusions', newExclusion, setNewExclusion))}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary text-sm"
                          />
                          <button
                            type="button"
                            onClick={() => addListItem('exclusions', newExclusion, setNewExclusion)}
                            className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                          >
                            <FiPlus size={16} />
                          </button>
                        </div>
                        <div className="space-y-2 max-h-32 overflow-y-auto">
                          {formData.exclusions.map((item, index) => (
                            <div key={index} className="flex items-center justify-between bg-white px-3 py-2 rounded-lg text-sm">
                              <span className="text-red-600">✗ {item}</span>
                              <button type="button" onClick={() => removeListItem('exclusions', index)} className="text-red-500 hover:text-red-700">
                                <FiX size={14} />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Things to Carry */}
                      <div className="border border-gray-200 rounded-xl p-4 bg-gray-50">
                        <label className="block text-sm font-bold mb-3 text-gray-700">Things to Carry</label>
                        <div className="flex gap-2 mb-3">
                          <input
                            type="text"
                            placeholder="Add item..."
                            value={newThingToCarry}
                            onChange={(e) => setNewThingToCarry(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addListItem('thingsToCarry', newThingToCarry, setNewThingToCarry))}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary text-sm"
                          />
                          <button
                            type="button"
                            onClick={() => addListItem('thingsToCarry', newThingToCarry, setNewThingToCarry)}
                            className="px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                          >
                            <FiPlus size={16} />
                          </button>
                        </div>
                        <div className="space-y-2 max-h-32 overflow-y-auto">
                          {formData.thingsToCarry.map((item, index) => (
                            <div key={index} className="flex items-center justify-between bg-white px-3 py-2 rounded-lg text-sm">
                              <span className="text-blue-600">• {item}</span>
                              <button type="button" onClick={() => removeListItem('thingsToCarry', index)} className="text-red-500 hover:text-red-700">
                                <FiX size={14} />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Image Upload Section */}
                    <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 bg-gray-50 hover:bg-white hover:border-primary transition-colors">
                      <label className="flex items-center space-x-2 text-sm font-bold mb-4 text-gray-700">
                        <FiImage className="text-primary" />
                        <span>Gallery Images</span>
                      </label>

                      {/* Existing Images */}
                      {formData.images && formData.images.length > 0 && (
                        <div className="mb-4">
                          <p className="text-xs font-bold text-gray-500 mb-2 uppercase tracking-wide">Current Images</p>
                          <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
                            {formData.images.map((img, index) => (
                              <div key={index} className="relative group aspect-square">
                                <img
                                  src={img.url || img}
                                  alt={`Trek ${index + 1}`}
                                  className="w-full h-full object-cover rounded-lg shadow-sm"
                                  onError={(e) => {
                                    e.target.src = 'https://via.placeholder.com/150?text=Error';
                                  }}
                                />
                                <button
                                  type="button"
                                  onClick={() => handleRemoveExistingImage(index)}
                                  className="absolute -top-2 -right-2 p-1 bg-white text-red-500 border border-gray-200 shadow-md rounded-full opacity-0 group-hover:opacity-100 transition-all transform hover:scale-110"
                                >
                                  <FiX size={14} />
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* New Images */}
                      {selectedFiles.length > 0 && (
                        <div className="mb-4">
                          <p className="text-xs font-bold text-gray-500 mb-2 uppercase tracking-wide">New Uploads</p>
                          <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
                            {selectedFiles.map((item, index) => (
                              <div key={index} className="relative group aspect-square">
                                <img
                                  src={item.preview}
                                  alt={item.name}
                                  className="w-full h-full object-cover rounded-lg shadow-sm border-2 border-primary"
                                />
                                <button
                                  type="button"
                                  onClick={() => handleRemoveSelectedFile(index)}
                                  className="absolute -top-2 -right-2 p-1 bg-white text-red-500 border border-gray-200 shadow-md rounded-full opacity-0 group-hover:opacity-100 transition-all transform hover:scale-110"
                                >
                                  <FiX size={14} />
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* File Input */}
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleFileSelect}
                        className="hidden"
                      />
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full flex flex-col items-center justify-center py-8 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:text-primary hover:border-primary transition-colors bg-white"
                      >
                        <FiUpload size={32} className="mb-2" />
                        <span className="font-medium">Click to upload trek photos</span>
                        <span className="text-xs mt-1 text-gray-400">JPG, PNG up to 5MB</span>
                      </button>
                    </div>
                  </form>
                </div>

                {/* Modal Footer */}
                <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end space-x-4 rounded-b-2xl">
                  <button
                    type="button"
                    onClick={resetForm}
                    disabled={uploading}
                    className="px-6 py-3 bg-white border border-gray-300 text-gray-700 hover:bg-gray-100 rounded-lg font-bold transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    form="trekForm"
                    type="submit"
                    disabled={uploading}
                    className="px-8 py-3 bg-primary hover:bg-green-700 text-white rounded-lg font-bold shadow-md hover:shadow-lg transition-all transform hover:-translate-y-1 disabled:opacity-70 flex items-center space-x-2"
                  >
                    {uploading ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-white"></div>
                        <span>Processing...</span>
                      </>
                    ) : (
                      <span>{editingTrek ? 'Update Trek' : 'Create Trek'}</span>
                    )}
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Treks Table */}
        {loading ? (
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-20 bg-gray-100 rounded-lg animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Image</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Trek Details</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Location</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Availability</th>
                    <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {treks.map((trek) => (
                    <tr key={trek._id} className="hover:bg-gray-50 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="relative w-20 h-16 rounded-lg overflow-hidden border border-gray-200 shadow-sm group-hover:shadow-md transition-shadow">
                          {trek.images && trek.images.length > 0 ? (
                            <img
                              src={trek.images[0]?.url || trek.images[0]}
                              alt={trek.title}
                              className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                              onError={(e) => {
                                e.target.src = 'https://via.placeholder.com/64x48?text=No+Image';
                              }}
                            />
                          ) : (
                            <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                              <FiImage className="text-gray-400" />
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-bold text-gray-900 text-lg mb-1">{trek.title}</div>
                        <div className="flex flex-wrap gap-2">
                          <span className={`px-2 py-0.5 rounded text-xs font-medium border ${trek.category === 'Corporate'
                            ? 'bg-blue-50 text-blue-600 border-blue-100'
                            : 'bg-purple-50 text-purple-600 border-purple-100'
                            }`}>
                            {trek.category || 'Weekend'}
                          </span>
                          <span className="px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-600 border border-gray-200">
                            {trek.difficulty}
                          </span>
                          {trek.featured && (
                            <span className="px-2 py-0.5 rounded text-xs font-bold bg-amber-50 text-amber-600 border border-amber-100 flex items-center">
                              <FiEye className="mr-1" size={10} /> Featured
                            </span>
                          )}
                        </div>
                        <div className="text-sm font-semibold text-primary mt-1">₹{trek.price.toLocaleString()}</div>
                      </td>
                      <td className="px-6 py-4 text-gray-600 text-sm">{trek.location}</td>
                      <td className="px-6 py-4">
                        {trek.available ? (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            Active
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                            Unavailable
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Link
                            to={`/treks/${trek._id}`}
                            className="p-2 bg-white border border-gray-200 hover:border-primary hover:text-primary rounded-lg transition-all shadow-sm"
                            title="View Public Page"
                            target="_blank"
                          >
                            <FiEye size={16} />
                          </Link>
                          <button
                            onClick={() => handleEdit(trek)}
                            className="p-2 bg-white border border-gray-200 hover:border-blue-500 hover:text-blue-500 rounded-lg transition-all shadow-sm"
                            title="Edit Trek"
                          >
                            <FiEdit size={16} />
                          </button>
                          <button
                            onClick={() => handleDelete(trek._id)}
                            className="p-2 bg-white border border-gray-200 hover:border-red-500 hover:text-red-500 rounded-lg transition-all shadow-sm"
                            title="Delete Trek"
                          >
                            <FiTrash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {treks.length === 0 && (
              <div className="text-center py-16 bg-white">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4 text-gray-400">
                  <FiMap size={32} />
                </div>
                <h3 className="text-lg font-medium text-gray-900">No treks found</h3>
                <p className="mt-1 text-sm text-gray-500">Get started by creating your first trek.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminTreks;
