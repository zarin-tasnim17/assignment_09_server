const Booking = require('../models/Booking');
const Tutor = require('../models/Tutor');

exports.bookSession = async (req, res) => {
  try {
    const { tutorId, studentName, studentEmail, phone, tutorName } = req.body;
    
    const tutor = await Tutor.findById(tutorId);
    if (!tutor) {
      return res.status(404).json({ message: 'Tutor not found' });
    }

    if (tutor.totalSlot <= 0) {
      return res.status(400).json({ message: 'No available slots left.' });
    }

    const currentDate = new Date();
    const sessionDate = new Date(tutor.sessionStartDate);
    if (currentDate.getTime() < sessionDate.getTime()) {
      return res.status(400).json({ message: 'Booking is not available yet for this tutor' });
    }

    const booking = await Booking.create({
      tutorId,
      studentName,
      studentEmail,
      phone,
      tutorName
    });

    tutor.totalSlot -= 1;
    await tutor.save();

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMyBookings = async (req, res) => {
  try {
    const email = req.params.email;
    const bookings = await Booking.find({ studentEmail: email }).populate('tutorId').sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.status === 'Cancelled') {
      return res.status(400).json({ message: 'Booking is already cancelled' });
    }

    const tutor = await Tutor.findById(booking.tutorId);
    if (tutor) {
      tutor.totalSlot += 1;
      await tutor.save();
    }

    booking.status = 'Cancelled';
    await booking.save();
    res.json({ message: 'Booking cancelled successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
