const express = require('express');
const router = express.Router();
const { addTutor, getTutors, getTutorById, getMyTutors, updateTutor, deleteTutor, getHomeTutors } = require('../controllers/tutorController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, addTutor);
router.get('/', getTutors);
router.get('/home', getHomeTutors);
router.get('/my-tutors/:email', protect, getMyTutors);
router.get('/:id', protect, getTutorById); 
router.put('/:id', protect, updateTutor);
router.delete('/:id', protect, deleteTutor);

module.exports = router;
