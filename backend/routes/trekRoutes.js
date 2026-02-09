import express from 'express';
import {
  getTreks,
  getTrek,
  getFeaturedTreks,
  getRegions,
  createTrek,
  updateTrek,
  deleteTrek
} from '../controllers/trekController.js';
import { protectAdmin } from '../middleware/auth.js';
import { uploadMultiple } from '../middleware/upload.js';

const router = express.Router();

// Public routes
router.get('/featured', getFeaturedTreks);
router.get('/regions', getRegions);
router.get('/', getTreks);
router.get('/:id', getTrek);

// Admin routes
router.post('/', protectAdmin, uploadMultiple, createTrek);
router.put('/:id', protectAdmin, uploadMultiple, updateTrek);
router.delete('/:id', protectAdmin, deleteTrek);

export default router;

