const express = require('express');
const router = express.Router();
const { getAllFichesPaie, createFichePaie, updateFichePaie, deleteFichePaie } = require('../controllers/fichePaieController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

router.get('/', protect, getAllFichesPaie);
router.post('/', protect, adminOnly, createFichePaie);
router.put('/:id', protect, adminOnly, updateFichePaie);
router.delete('/:id', protect, adminOnly, deleteFichePaie);

module.exports = router;
