import { useState, useEffect, useRef } from 'react';
import api from '../../utils/api';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiGrid, FiList, FiSearch, FiEdit2, FiTrash2, FiFileText, FiImage, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { useAdminAuth, useSiteSettings } from '../../context/AdminAuthContext';
import RichTextEditor from '../../components/admin/RichTextEditor';

const stripHtml = (html) => {
  if (!html) return '';
  const tmp = document.createElement("DIV");
  tmp.innerHTML = html;
  let text = tmp.textContent || tmp.innerText || "";

  // If the text still contains encoded-then-decoded tags like <h1>, strip them too
  if (text.includes('<') && text.includes('>')) {
    tmp.innerHTML = text;
    text = tmp.textContent || tmp.innerText || "";
  }
  return text;
};

const AdminBlogs = () => {
  const { fetchSettings: triggerGlobalRefresh } = useSiteSettings();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('list');
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const res = await api.get('/blogs');
      setBlogs(res.data.data);
    } catch (error) {
      toast.error('Failed to fetch blogs');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this blog?')) {
      try {
        await api.delete(`/blogs/${id}`);
        setBlogs(blogs.filter(blog => blog._id !== id));
        if (triggerGlobalRefresh) await triggerGlobalRefresh();
        toast.success('Blog deleted successfully');
      } catch (error) {
        toast.error('Failed to delete blog');
      }
    }
  };

  const filteredBlogs = blogs.filter(blog =>
    blog.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div className="text-center py-20">Loading...</div>;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Blog Management</h1>
          <p className="text-sm text-gray-500">{blogs.length} posts published</p>
        </div>
        <button
          onClick={() => { setEditingBlog(null); setShowModal(true); }}
          className="mt-4 md:mt-0 px-6 py-2 bg-primary text-white rounded-lg hover:bg-green-700 transition flex items-center shadow-md shadow-green-100"
        >
          <FiPlus className="mr-2" /> Add New Post
        </button>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="relative w-full sm:w-96">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search blogs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <div className="flex bg-white rounded-lg p-1 border border-gray-200">
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded ${viewMode === 'list' ? 'bg-gray-100 text-primary' : 'text-gray-400'}`}
          >
            <FiList />
          </button>
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded ${viewMode === 'grid' ? 'bg-gray-100 text-primary' : 'text-gray-400'}`}
          >
            <FiGrid />
          </button>
        </div>
      </div>

      {/* Blog List */}
      {filteredBlogs.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-gray-100">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
            <FiFileText size={24} />
          </div>
          <p className="text-gray-500 text-lg">No blogs found matching your search.</p>
        </div>
      ) : (
        <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
          {filteredBlogs.map(blog => (
            <BlogCard
              key={blog._id}
              blog={blog}
              viewMode={viewMode}
              onEdit={() => { setEditingBlog(blog); setShowModal(true); }}
              onDelete={() => handleDelete(blog._id)}
            />
          ))}
        </div>
      )}

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <BlogModal
            onClose={() => setShowModal(false)}
            onSave={() => { fetchBlogs(); if (triggerGlobalRefresh) triggerGlobalRefresh(); setShowModal(false); }}
            blog={editingBlog}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

const BlogCard = ({ blog, viewMode, onEdit, onDelete }) => (
  <motion.div
    layout
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className={`bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow duration-300 ${viewMode === 'list' ? 'flex flex-col sm:flex-row items-center p-4 gap-6' : 'flex flex-col'
      }`}
  >
    <div className={`relative bg-gray-100 ${viewMode === 'list' ? 'w-full sm:w-48 h-32 rounded-lg' : 'w-full h-48'}`}>
      {blog.image?.url ? (
        <img src={blog.image.url} alt={blog.title} className="w-full h-full object-cover" />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-gray-300">
          <FiImage size={32} />
        </div>
      )}
    </div>

    <div className={`flex-1 ${viewMode === 'grid' ? 'p-6' : ''}`}>
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-bold text-gray-800 text-lg line-clamp-1">{blog.title}</h3>
        {viewMode === 'grid' && (
          <span className="text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded">
            {new Date(blog.createdAt).toLocaleDateString()}
          </span>
        )}
      </div>

      <p className="text-sm text-gray-500 mb-4 line-clamp-2">
        {stripHtml(blog.excerpt || blog.content)}
      </p>

      <div className="flex justify-between items-center">
        {viewMode === 'list' && (
          <span className="text-xs text-gray-400">
            Published: {new Date(blog.createdAt).toLocaleDateString()}
          </span>
        )}
        <div className="flex space-x-2 ml-auto">
          <button onClick={onEdit} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition">
            <FiEdit2 size={18} />
          </button>
          <button onClick={onDelete} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition">
            <FiTrash2 size={18} />
          </button>
        </div>
      </div>
    </div>
  </motion.div>
);

const BlogModal = ({ onClose, onSave, blog }) => {
  const [formData, setFormData] = useState({
    title: blog?.title || '',
    content: blog?.content || '',
    author: blog?.author || 'Admin'
  });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(blog?.image?.url || '');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    const data = new FormData();
    data.append('title', formData.title);
    data.append('content', formData.content);
    data.append('author', formData.author);
    if (image) data.append('image', image);

    try {
      if (blog) {
        await api.put(`/blogs/${blog._id}`, data);
        toast.success('Blog updated');
      } else {
        await api.post('/blogs', data);
        toast.success('Blog created');
      }
      onSave();
    } catch (error) {
      toast.error('Operation failed');
    } finally {
      setSaving(false);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-800">{blog ? 'Edit Blog' : 'New Blog Post'}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <FiX size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={e => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Author</label>
            <input
              type="text"
              value={formData.author}
              onChange={e => setFormData({ ...formData, author: e.target.value })}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
            <RichTextEditor
              value={formData.content}
              onChange={(value) => setFormData({ ...formData, content: value })}
              placeholder="Write your blog content here..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Cover Image</label>
            <div className="flex items-center space-x-4">
              <div className="w-24 h-16 bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
                {preview ? (
                  <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    <FiImage />
                  </div>
                )}
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20"
              />
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 text-gray-600 hover:bg-gray-100 rounded-lg mr-3 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-green-700 transition shadow-lg shadow-green-100 disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save Post'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default AdminBlogs;
