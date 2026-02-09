import Booking from '../models/Booking.js';
import Trek from '../models/Trek.js';
import ExcelJS from 'exceljs';

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Public
export const createBooking = async (req, res) => {
  try {
    const { trekId, name, email, phone, numberOfPeople, preferredDate, message } = req.body;

    // Validate trek exists
    const trek = await Trek.findById(trekId);
    if (!trek) {
      return res.status(404).json({ success: false, message: 'Trek not found' });
    }

    const booking = await Booking.create({
      trek: trekId,
      trekTitle: trek.title,
      name,
      email,
      phone,
      numberOfPeople,
      preferredDate,
      message
    });

    res.status(201).json({
      success: true,
      message: 'Booking submitted successfully! We will contact you soon.',
      data: booking
    });
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Get all bookings (admin)
// @route   GET /api/admin/bookings
// @access  Admin
export const getBookings = async (req, res) => {
  try {
    const { trekId, status, days = 7, page = 1, limit = 20 } = req.query;
    
    const query = {};
    
    // Filter by trek
    if (trekId) {
      query.trek = trekId;
    }
    
    // Filter by status
    if (status) {
      query.status = status;
    }
    
    // Filter by date range (last N days)
    if (days) {
      const dateFrom = new Date();
      dateFrom.setDate(dateFrom.getDate() - parseInt(days));
      query.createdAt = { $gte: dateFrom };
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const bookings = await Booking.find(query)
      .populate('trek', 'title location')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Booking.countDocuments(query);

    res.json({
      success: true,
      data: bookings,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get bookings for specific trek (admin)
// @route   GET /api/admin/bookings/trek/:trekId
// @access  Admin
export const getBookingsByTrek = async (req, res) => {
  try {
    const { trekId } = req.params;
    const { days = 7 } = req.query;

    const dateFrom = new Date();
    dateFrom.setDate(dateFrom.getDate() - parseInt(days));

    const bookings = await Booking.find({
      trek: trekId,
      createdAt: { $gte: dateFrom }
    })
      .sort({ createdAt: -1 });

    res.json({ success: true, data: bookings });
  } catch (error) {
    console.error('Get trek bookings error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update booking status (admin)
// @route   PUT /api/admin/bookings/:id/status
// @access  Admin
export const updateBookingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const booking = await Booking.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    res.json({ success: true, data: booking });
  } catch (error) {
    console.error('Update booking status error:', error);
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Export bookings to Excel (admin)
// @route   GET /api/admin/bookings/export
// @access  Admin
export const exportBookingsExcel = async (req, res) => {
  try {
    const { trekId, days = 7 } = req.query;

    const query = {};
    
    if (trekId) {
      query.trek = trekId;
    }

    const dateFrom = new Date();
    dateFrom.setDate(dateFrom.getDate() - parseInt(days));
    query.createdAt = { $gte: dateFrom };

    const bookings = await Booking.find(query)
      .populate('trek', 'title location price')
      .sort({ createdAt: -1 });

    // Create workbook
    const workbook = new ExcelJS.Workbook();
    workbook.creator = 'Midnight Trekkers Admin';
    workbook.created = new Date();

    const worksheet = workbook.addWorksheet('Bookings');

    // Add header row
    worksheet.columns = [
      { header: 'Booking ID', key: 'id', width: 26 },
      { header: 'Customer Name', key: 'name', width: 25 },
      { header: 'Email', key: 'email', width: 30 },
      { header: 'Phone', key: 'phone', width: 15 },
      { header: 'Trek', key: 'trek', width: 30 },
      { header: 'Location', key: 'location', width: 20 },
      { header: 'People', key: 'people', width: 10 },
      { header: 'Preferred Date', key: 'preferredDate', width: 15 },
      { header: 'Status', key: 'status', width: 12 },
      { header: 'Message', key: 'message', width: 40 },
      { header: 'Booked On', key: 'createdAt', width: 20 },
    ];

    // Style header row
    worksheet.getRow(1).font = { bold: true };
    worksheet.getRow(1).fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FF4A7C2A' }
    };
    worksheet.getRow(1).font = { bold: true, color: { argb: 'FFFFFFFF' } };

    // Add data rows
    bookings.forEach(booking => {
      worksheet.addRow({
        id: booking._id.toString(),
        name: booking.name,
        email: booking.email,
        phone: booking.phone,
        trek: booking.trek?.title || booking.trekTitle,
        location: booking.trek?.location || 'N/A',
        people: booking.numberOfPeople,
        preferredDate: new Date(booking.preferredDate).toLocaleDateString(),
        status: booking.status.charAt(0).toUpperCase() + booking.status.slice(1),
        message: booking.message || '',
        createdAt: new Date(booking.createdAt).toLocaleString()
      });
    });

    // Set response headers
    res.setHeader(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    );
    res.setHeader(
      'Content-Disposition',
      `attachment; filename=bookings-${new Date().toISOString().split('T')[0]}.xlsx`
    );

    // Write to response
    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    console.error('Export bookings error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get booking stats for dashboard
// @route   GET /api/admin/bookings/stats
// @access  Admin
export const getBookingStats = async (req, res) => {
  try {
    const today = new Date();
    const lastWeek = new Date(today);
    lastWeek.setDate(lastWeek.getDate() - 7);

    const [totalBookings, weeklyBookings, statusCounts] = await Promise.all([
      Booking.countDocuments(),
      Booking.countDocuments({ createdAt: { $gte: lastWeek } }),
      Booking.aggregate([
        { $group: { _id: '$status', count: { $sum: 1 } } }
      ])
    ]);

    res.json({
      success: true,
      data: {
        totalBookings,
        weeklyBookings,
        statusCounts: statusCounts.reduce((acc, curr) => {
          acc[curr._id] = curr.count;
          return acc;
        }, {})
      }
    });
  } catch (error) {
    console.error('Get booking stats error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};
