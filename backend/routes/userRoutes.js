const express = require('express');
const router = express.Router();
const { updatePassword } = require('../controllers/authController');
const { getUserProfile, getAllUsers, createUser, updateUser, deleteUser } = require('../controllers/userController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

router.get('/profile', protect, getUserProfile);
router.put('/update-password', protect, updatePassword);
router.get('/', protect, adminOnly, getAllUsers);
router.post('/', protect, adminOnly, createUser);
router.put('/:id', protect, adminOnly, updateUser);
router.delete('/:id', protect, adminOnly, deleteUser);

module.exports = router;
