import Blog from '../models/Blog.js';
import { uploadToCloudinary, deleteFromCloudinary } from '../middleware/upload.js';

// @desc    Get all blogs
// @route   GET /api/blogs
// @access  Public
export const getBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      count: blogs.length,
      data: blogs
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

// @desc    Get single blog
// @route   GET /api/blogs/:id
// @access  Public
export const getBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog not found'
      });
    }
    res.json({
      success: true,
      data: blog
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

// @desc    Create blog
// @route   POST /api/blogs
// @access  Private/Admin
export const createBlog = async (req, res) => {
  try {
    let image = { url: '', publicId: '' };

    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer);
      image = {
        url: result.url,
        publicId: result.publicId
      };
    }

    // Generate excerpt from content
    const content = req.body.content || '';
    const excerpt = content.replace(/<[^>]*>?/gm, '').substring(0, 150) + '...';

    const blog = await Blog.create({
      ...req.body,
      excerpt,
      image
    });

    res.status(201).json({
      success: true,
      message: 'Blog created successfully',
      data: blog
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

// @desc    Update blog
// @route   PUT /api/blogs/:id
// @access  Private/Admin
export const updateBlog = async (req, res) => {
  try {
    let blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog not found'
      });
    }

    let image = blog.image;
    if (req.file) {
      // Delete old image
      if (blog.image && blog.image.publicId) {
        await deleteFromCloudinary(blog.image.publicId);
      }
      const result = await uploadToCloudinary(req.file.buffer);
      image = {
        url: result.url,
        publicId: result.publicId
      };
    }

    // Update excerpt if content is changed
    let updateData = { ...req.body, image };
    if (req.body.content) {
      updateData.excerpt = req.body.content.replace(/<[^>]*>?/gm, '').substring(0, 150) + '...';
    }

    blog = await Blog.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true
    });

    res.json({
      success: true,
      message: 'Blog updated successfully',
      data: blog
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

// @desc    Delete blog
// @route   DELETE /api/blogs/:id
// @access  Private/Admin
export const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog not found'
      });
    }

    if (blog.image && blog.image.publicId) {
      await deleteFromCloudinary(blog.image.publicId);
    }

    await blog.deleteOne();

    res.json({
      success: true,
      message: 'Blog deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};
