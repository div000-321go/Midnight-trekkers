import express from 'express';
import {
  getBlogs,
  getBlog,
  createBlog,
  updateBlog,
  deleteBlog
} from '../controllers/blogController.js';
import { protectAdmin } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

router.route('/')
  .get(getBlogs)
  .post(protectAdmin, upload.single('image'), createBlog);

router.route('/:id')
  .get(getBlog)
  .put(protectAdmin, upload.single('image'), updateBlog)
  .delete(protectAdmin, deleteBlog);

export default router;
