import express from 'express';
import {
  getStats
} from '../controllers/adminController.js';
import { protectAdmin } from '../middleware/auth.js';

const router = express.Router();

// All routes require admin authentication
router.use(protectAdmin);

router.get('/stats', getStats);

export default router;

