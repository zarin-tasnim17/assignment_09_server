const mongoose = require('mongoose');

const tutorSchema = new mongoose.Schema({
  tutorName: { type: String, required: true },
  photoUrl: { type: String, required: true },
  subject: { type: String, required: true },
  availableDays: { type: String, required: true },
  availableTimeSlot: { type: String, required: true },
  hourlyFee: { type: Number, required: true },
  totalSlot: { type: Number, required: true },
  sessionStartDate: { type: Date, required: true },
  institution: { type: String, required: true },
  experience: { type: String, required: true },
  location: { type: String, required: true },
  teachingMode: { type: String, enum: ['Online', 'Offline', 'Both'], required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  createdByEmail: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Tutor', tutorSchema);
