import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiCalendar, FiUser, FiArrowRight } from 'react-icons/fi';
import api from '../utils/api';
import { useSiteSettings } from '../context/AdminAuthContext';

// Helper function to strip HTML tags for excerpt
const stripHtml = (html) => {
  if (!html) return '';
  const tmp = document.createElement("DIV");
  tmp.innerHTML = html;
  let text = tmp.textContent || tmp.innerText || "";

  if (text.includes('<') && text.includes('>')) {
    tmp.innerHTML = text;
    text = tmp.textContent || tmp.innerText || "";
  }
  return text;
};

const BlogsPage = () => {
  const { lastSync } = useSiteSettings();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlogs();
  }, [lastSync]);

  const fetchBlogs = async () => {
    try {
      const res = await api.get('/blogs');
      setBlogs(res.data.data);
    } catch (error) {
      console.error('Error fetching blogs:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
          Adventure <span className="gradient-text">Stories</span>
        </h1>
        <p className="text-gray-500 text-lg max-w-2xl mx-auto">
          Tales from the trails, tips for trekkers, and the latest news from the mountains.
        </p>
      </motion.div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-gray-100 rounded-2xl h-96 animate-pulse" />
          ))}
        </div>
      ) : blogs.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
          <p className="text-gray-500 text-xl">No stories published yet. Check back soon!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <BlogCard key={blog._id} blog={blog} index={index} />
          ))}
        </div>
      )}
    </div>
  );
};

const BlogCard = ({ blog, index }) => (
  <motion.article
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1 }}
    className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group flex flex-col h-full"
  >
    <div className="relative h-56 overflow-hidden">
      {blog.image?.url ? (
        <img
          src={blog.image.url}
          alt={blog.title}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
        />
      ) : (
        <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400">
          No Image
        </div>
      )}
      <div className="absolute top-4 left-4 inline-block px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-bold text-primary uppercase tracking-wider">
        Blog
      </div>
    </div>

    <div className="p-6 flex-1 flex flex-col">
      <div className="flex items-center space-x-4 text-xs text-gray-500 mb-3">
        <span className="flex items-center">
          <FiCalendar className="mr-1" />
          {new Date(blog.createdAt).toLocaleDateString()}
        </span>
        <span className="flex items-center">
          <FiUser className="mr-1" />
          {blog.author}
        </span>
      </div>

      <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-primary transition-colors">
        {blog.title}
      </h2>

      <p className="text-gray-600 text-sm mb-4 line-clamp-3">
        {stripHtml(blog.excerpt || blog.content)}
      </p>

      <div className="mt-auto">
        <Link
          to={`/blog/${blog._id}`}
          className="inline-flex items-center text-primary font-bold text-sm hover:underline"
        >
          Read Full Story <FiArrowRight className="ml-1" />
        </Link>
      </div>
    </div>
  </motion.article>
);

export default BlogsPage;
