const Tutor = require('../models/Tutor');

exports.addTutor = async (req, res) => {
  try {
    const tutor = await Tutor.create({ ...req.body, userId: req.user._id });
    res.status(201).json(tutor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getTutors = async (req, res) => {
  try {
    const { search, startDate, endDate } = req.query;
    let query = {};

    if (search) {
      query.tutorName = { $regex: search, $options: 'i' };
    }

    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) query.createdAt.$gte = new Date(startDate);
      if (endDate) query.createdAt.$lte = new Date(endDate);
    }

    const tutors = await Tutor.find(query).sort({ createdAt: -1 });
    res.json(tutors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getHomeTutors = async (req, res) => {
  try {
    const tutors = await Tutor.find().sort({ createdAt: -1 }).limit(6);
    res.json(tutors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMyTutors = async (req, res) => {
  try {
    const email = req.params.email;
    const tutors = await Tutor.find({ createdByEmail: email }).sort({ createdAt: -1 });
    res.json(tutors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getTutorById = async (req, res) => {
  try {
    const tutor = await Tutor.findById(req.params.id);
    if (!tutor) return res.status(404).json({ message: 'Tutor not found' });
    res.json(tutor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateTutor = async (req, res) => {
  try {
    const tutor = await Tutor.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(tutor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteTutor = async (req, res) => {
  try {
    await Tutor.findByIdAndDelete(req.params.id);
    res.json({ message: 'Tutor removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
