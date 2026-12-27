const express = require('express');
const router = express.Router();
const { getAllMissions, createMission, updateMission, deleteMission } = require('../controllers/missionController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

router.get('/', protect, getAllMissions);
router.post('/', protect, adminOnly, createMission);
router.put('/:id', protect, adminOnly, updateMission);
router.delete('/:id', protect, adminOnly, deleteMission);

module.exports = router;
