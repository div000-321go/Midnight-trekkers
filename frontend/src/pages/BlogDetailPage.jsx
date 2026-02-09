import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCalendar, FiUser, FiArrowLeft, FiClock, FiShare2 } from 'react-icons/fi';
import api from '../utils/api';

const BlogDetailPage = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlog();
  }, [id]);

  const fetchBlog = async () => {
    try {
      const res = await api.get(`/blogs/${id}`);
      setBlog(res.data.data);
    } catch (error) {
      console.error('Error fetching blog:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <div className="pt-24 pb-20 text-center text-gray-500 text-lg">Loading...</div>
  );

  if (!blog) return (
    <div className="pt-24 pb-20 text-center text-gray-500 text-lg">
      <h1 className="text-4xl font-bold mb-4">Blog Post Not Found</h1>
      <Link to="/blog" className="text-primary hover:underline">Return to Blogs</Link>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pb-20"
    >
      {/* Hero Section */}
      <div className="relative h-[60vh] md:h-[70vh] w-full mt-[64px]">
        {blog.image?.url && (
          <img
            src={blog.image.url}
            alt={blog.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16 text-white max-w-5xl mx-auto">
          <Link
            to="/blog"
            className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors text-sm uppercase tracking-wide font-bold"
          >
            <FiArrowLeft className="mr-2" />
            Back to All Stories
          </Link>

          <div className="flex flex-wrap items-center space-x-6 text-sm md:text-base text-white/90 mb-4 font-medium">
            <span className="flex items-center bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
              <FiCalendar className="mr-2" />
              {new Date(blog.createdAt).toLocaleDateString()}
            </span>
            <span className="flex items-center bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
              <FiUser className="mr-2" />
              {blog.author}
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-display font-bold leading-tight drop-shadow-lg">
            {blog.title}
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-10">
        <div className="bg-white rounded-t-3xl shadow-xl p-8 md:p-12 min-h-[400px]">
          <div
            className="prose prose-lg md:prose-xl max-w-none text-gray-800 leading-relaxed font-serif"
            dangerouslySetInnerHTML={{ __html: blog.content.replace(/\n/g, '<br/>') }}
          />

          {/* Share / Tags */}
          <div className="mt-12 pt-8 border-t border-gray-100 flex justify-between items-center">
            <div className="text-sm text-gray-500 font-medium">
              Share this adventure
            </div>
            <div className="flex space-x-4">
              <button
                onClick={() => {
                  navigator.share({
                    title: blog.title,
                    url: window.location.href
                  }).catch(() => { });
                }}
                className="p-3 bg-gray-50 hover:bg-gray-100 rounded-full text-gray-600 transition-colors"
              >
                <FiShare2 />
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default BlogDetailPage;
