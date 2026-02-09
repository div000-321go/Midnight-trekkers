import express from 'express';
import {
  createBooking,
  getBookings,
  getBookingsByTrek,
  updateBookingStatus,
  exportBookingsExcel,
  getBookingStats
} from '../controllers/bookingController.js';
import { protectAdmin } from '../middleware/auth.js';

const router = express.Router();

// Public route - create booking
router.post('/', createBooking);

// Admin routes
router.get('/admin', protectAdmin, getBookings);
router.get('/admin/stats', protectAdmin, getBookingStats);
router.get('/admin/export', protectAdmin, exportBookingsExcel);
router.get('/admin/trek/:trekId', protectAdmin, getBookingsByTrek);
router.put('/admin/:id/status', protectAdmin, updateBookingStatus);

export default router;
