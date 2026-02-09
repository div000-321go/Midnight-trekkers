import express from 'express';
import rateLimit from 'express-rate-limit';
import {
  getTrekReviews,
  getTopReviews,
  createReview,
  deleteReview
} from '../controllers/reviewController.js';
import { protectAdmin } from '../middleware/auth.js';

const router = express.Router();

// Rate limiting for review submission (5 reviews per 15 minutes per IP)
const reviewLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // limit each IP to 5 review requests per windowMs
  message: 'Too many review submissions, please try again later.'
});

router.get('/top', getTopReviews);
router.get('/trek/:trekId', getTrekReviews);
router.post('/', reviewLimiter, createReview); // Public with rate limiting
router.delete('/:id', protectAdmin, deleteReview); // Admin only

export default router;

