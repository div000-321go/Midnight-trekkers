import express from 'express';
import { getSettings, updateSettings, uploadHeroVideo } from '../controllers/settingsController.js';
import { protectAdmin } from '../middleware/auth.js';
import { uploadVideoSingle } from '../middleware/upload.js';

const router = express.Router();

// Public route - get settings
router.get('/', getSettings);

// Admin protected routes
router.put('/', protectAdmin, updateSettings);
router.post('/upload-video', protectAdmin, uploadVideoSingle, uploadHeroVideo);

export default router;
