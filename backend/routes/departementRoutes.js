const express = require('express');
const router = express.Router();
const { getAllDepartements, createDepartement, updateDepartement, deleteDepartement } = require('../controllers/departementController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

router.get('/', protect, adminOnly, getAllDepartements);
router.post('/', protect, adminOnly, createDepartement);
router.put('/:id', protect, adminOnly, updateDepartement);
router.delete('/:id', protect, adminOnly, deleteDepartement);

module.exports = router;
