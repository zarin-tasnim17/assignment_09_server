const express = require('express');
const router = express.Router();
const { bookSession, getMyBookings, cancelBooking } = require('../controllers/bookingController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, bookSession);
router.get('/my-bookings/:email', protect, getMyBookings);
router.patch('/:id', protect, cancelBooking);

module.exports = router;
