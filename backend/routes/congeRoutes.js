const express = require('express');
const router = express.Router();
const { getAllConges, createConge, updateConge, updateStatut, deleteConge } = require('../controllers/congeController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

router.get('/', protect, getAllConges);
router.post('/', protect, createConge);
router.put('/:id', protect, updateConge);
router.put('/:id/statut', protect, adminOnly, updateStatut);
router.delete('/:id', protect, deleteConge);

module.exports = router;
