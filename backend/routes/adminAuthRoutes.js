import express from 'express';
import { adminLogin, getAdmin } from '../controllers/adminAuthController.js';
import { protectAdmin } from '../middleware/auth.js';

const router = express.Router();

router.post('/login', adminLogin);
router.get('/me', protectAdmin, getAdmin);

export default router;

